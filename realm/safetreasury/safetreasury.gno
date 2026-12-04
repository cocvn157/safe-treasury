package safetreasury

import (
	"chain"
	"chain/banker"
	"chain/runtime"
	"chain/runtime/unsafe"
	"crypto/sha256"
	"encoding/hex"
	"strconv"
	"strings"

	"gno.land/p/nt/avl/v0"
	"gno.land/p/nt/seqid/v0"
	"gno.land/p/nt/ufmt/v0"
)

const (
	DenomUgnot        = "ugnot"
	MinSigners        = 2
	MaxSigners        = 11
	MinEpochBlocks    = int64(10)
	MinTimelockBlocks = int64(5)
	MaxTitleLen       = 96
	MaxLabelLen       = 40
	MaxMemoLen        = 160
	MaxInt64    int64 = 1<<63 - 1
	genesisDigest     = "0000000000000000000000000000000000000000000000000000000000000000"
)

type Signer struct {
	Address address
	Label   string
}

type TransferProposal struct {
	ID                  uint64
	VaultID             uint64
	Proposer            address
	Recipient           address
	AmountUgnot         int64
	Memo                string
	CreatedHeight       int64
	Approvals           []address
	QuorumReachedHeight int64
	UnlockHeight        int64
	Status              string // PENDING | EXECUTED | CANCELLED
	ExecutedHeight      int64
	ExecutedMode        string // "" | FAST_TRACK | TIMELOCKED
	CancelledBy         address
	CancelledHeight     int64
	ReceiptDigest       string
}

type SignerChangeProposal struct {
	ID                  uint64
	VaultID             uint64
	Proposer            address
	NewSigners          []Signer
	NewThreshold        int
	Memo                string
	CreatedHeight       int64
	Approvals           []address
	QuorumReachedHeight int64
	UnlockHeight        int64
	Status              string // PENDING | EXECUTED
	ExecutedHeight      int64
}

type AuditEntry struct {
	Seq         uint64
	Height      int64
	Action      string
	VaultID     uint64
	ProposalID  uint64
	Actor       address
	AmountUgnot int64
	Note        string
	PrevDigest  string
	Digest      string
}

type TreasuryVault struct {
	ID                  uint64
	Title               string
	Creator             address
	Signers             []Signer
	Threshold           int
	SignerVersion       uint64
	Guardian            address
	Paused              bool
	PauseReason         string
	PausedAtHeight      int64
	UnpauseApprovals    []address
	EpochBlocks         int64
	EpochCapUgnot       int64
	EpochIndex          int64
	EpochStartHeight    int64
	EpochSpentUgnot     int64
	TimelockBlocks      int64
	CreatedHeight       int64
	VaultBalanceUgnot   int64
	TotalDepositedUgnot int64
	TotalClaimableUgnot int64
	TotalClaimedUgnot   int64
	FastTrackCount      int
	TimelockedCount     int
	DepositCount        int
	LatestReceiptDigest string
	Beneficiaries       []address
	Transfers           []*TransferProposal
	SignerChanges       []*SignerChangeProposal
}

type TreasuryStats struct {
	ChainID             string
	BlockHeight         int64
	VaultCount          int
	TransferCount       int
	SignerChangeCount   int
	AuditCount          int
	TotalDepositedUgnot int64
	TotalBalanceUgnot   int64
	TotalClaimableUgnot int64
	TotalClaimedUgnot   int64
	LatestAuditDigest   string
}

var (
	vaultsByID             *avl.Tree // padUint64Key(vaultID) -> *TreasuryVault
	claimableByKey         *avl.Tree // ledgerKey(vaultID, addr) -> int64
	claimedByKey           *avl.Tree // ledgerKey(vaultID, addr) -> int64
	auditsBySeq            *avl.Tree // padUint64Key(seq) -> *AuditEntry
	nextVaultSeq           seqid.ID
	nextProposalSeq        seqid.ID
	nextSignerChangeSeq    seqid.ID
	nextAuditSeq           seqid.ID
	latestAuditDigest      string
	totalDepositedUgnot    int64
	totalVaultBalanceUgnot int64
	totalClaimableUgnot    int64
	totalClaimedUgnot      int64
	totalTransferCount     int
	totalSignerChangeCount int
)

func init() {
	vaultsByID = avl.NewTree()
	claimableByKey = avl.NewTree()
	claimedByKey = avl.NewTree()
	auditsBySeq = avl.NewTree()
	latestAuditDigest = genesisDigest
}

// CreateTreasury deploys a new M-of-N threshold multi-sig treasury with a rolling block-epoch
// spend cap, tiered fast-track vs timelock execution queue, guardian freeze, and pull-claim ledger.
//
// signersSpec accepts comma-separated "g1..." or "g1...:Label" entries (2..11 unique valid addresses).
// Any ugnot attached via -send is credited as the treasury's initial deposit.
func CreateTreasury(
	cur realm,
	title string,
	signersSpec string,
	threshold int,
	guardianStr string,
	epochBlocks int64,
	epochCapUgnot int64,
	timelockBlocks int64,
) uint64 {
	require(cur.Previous().IsUserCall(), "CreateTreasury must be called directly by an EOA")
	creator := cur.Previous().Address()
	require(creator.IsValid(), "invalid creator address")

	cleanTitle := strings.TrimSpace(title)
	require(len(cleanTitle) >= 3 && len(cleanTitle) <= MaxTitleLen, "title must be 3..96 chars")

	signers := parseSigners(signersSpec)
	require(threshold >= 1 && threshold <= len(signers), "threshold must be between 1 and signer count")

	guardian := address(strings.TrimSpace(guardianStr))
	require(guardian.IsValid(), "valid guardian address is required")

	require(epochBlocks >= MinEpochBlocks, "epochBlocks must be at least 10")
	require(epochCapUgnot > 0, "epochCapUgnot must be positive")
	require(timelockBlocks >= MinTimelockBlocks, "timelockBlocks must be at least 5")

	initialDeposit := unsafe.OriginSend().AmountOf(DenomUgnot)
	require(initialDeposit >= 0, "initial deposit cannot be negative")

	curHeight := runtime.ChainHeight()
	vaultID := uint64(nextVaultSeq.Next())

	v := &TreasuryVault{
		ID:                  vaultID,
		Title:               cleanTitle,
		Creator:             creator,
		Signers:             signers,
		Threshold:           threshold,
		SignerVersion:       1,
		Guardian:            guardian,
		Paused:              false,
		EpochBlocks:         epochBlocks,
		EpochCapUgnot:       epochCapUgnot,
		EpochIndex:          0,
		EpochStartHeight:    curHeight,
		EpochSpentUgnot:     0,
		TimelockBlocks:      timelockBlocks,
		CreatedHeight:       curHeight,
		VaultBalanceUgnot:   initialDeposit,
		TotalDepositedUgnot: initialDeposit,
		TotalClaimableUgnot: 0,
		TotalClaimedUgnot:   0,
		LatestReceiptDigest: genesisDigest,
		Beneficiaries:       make([]address, 0),
		Transfers:           make([]*TransferProposal, 0),
		SignerChanges:       make([]*SignerChangeProposal, 0),
	}

	if initialDeposit > 0 {
		v.DepositCount = 1
		totalDepositedUgnot = safeAddInt64(totalDepositedUgnot, initialDeposit)
		totalVaultBalanceUgnot = safeAddInt64(totalVaultBalanceUgnot, initialDeposit)
		v.LatestReceiptDigest = computeReceiptDigest(
			v.LatestReceiptDigest,
			"DEPOSIT",
			vaultID,
			0,
			curHeight,
			creator,
			initialDeposit,
			"Initial treasury funding",
		)
	}

	vaultsByID.Set(padUint64Key(vaultID), v)
	assertVaultConservation(v)
	assertGlobalConservation()

	appendAudit(
		"TREASURY_CREATED",
		vaultID,
		0,
		creator,
		initialDeposit,
		ufmt.Sprintf("%d-of-%d cap=%d/%dblk timelock=%dblk guardian=%s", threshold, len(signers), epochCapUgnot, epochBlocks, timelockBlocks, shortAddr(guardian)),
	)

	chain.Emit(
		"TreasuryCreated",
		"vault_id", strconv.FormatUint(vaultID, 10),
		"creator", creator.String(),
		"threshold", strconv.Itoa(threshold),
		"signer_count", strconv.Itoa(len(signers)),
		"guardian", guardian.String(),
		"epoch_blocks", strconv.FormatInt(epochBlocks, 10),
		"epoch_cap_ugnot", strconv.FormatInt(epochCapUgnot, 10),
		"timelock_blocks", strconv.FormatInt(timelockBlocks, 10),
		"initial_ugnot", strconv.FormatInt(initialDeposit, 10),
	)
	return vaultID
}

// Deposit credits attached ugnot into the treasury balance and records a SHA-256 hash-chained receipt.
func Deposit(cur realm, vaultID uint64, memo string) string {
	require(cur.Previous().IsUserCall(), "Deposit must be called directly by an EOA")
	depositor := cur.Previous().Address()
	require(depositor.IsValid(), "invalid depositor address")

	amount := unsafe.OriginSend().AmountOf(DenomUgnot)
	require(amount > 0, "must attach positive ugnot to Deposit")

	cleanMemo := strings.TrimSpace(memo)
	require(len(cleanMemo) <= MaxMemoLen, "memo exceeds 160 chars")
	if cleanMemo == "" {
		cleanMemo = "Treasury deposit"
	}

	v := mustGetVault(vaultID)
	curHeight := runtime.ChainHeight()

	v.VaultBalanceUgnot = safeAddInt64(v.VaultBalanceUgnot, amount)
	v.TotalDepositedUgnot = safeAddInt64(v.TotalDepositedUgnot, amount)
	v.DepositCount++

	totalDepositedUgnot = safeAddInt64(totalDepositedUgnot, amount)
	totalVaultBalanceUgnot = safeAddInt64(totalVaultBalanceUgnot, amount)

	assertVaultConservation(v)
	assertGlobalConservation()

	digest := computeReceiptDigest(
		v.LatestReceiptDigest,
		"DEPOSIT",
		vaultID,
		uint64(v.DepositCount),
		curHeight,
		depositor,
		amount,
		cleanMemo,
	)
	v.LatestReceiptDigest = digest

	appendAudit("TREASURY_DEPOSITED", vaultID, 0, depositor, amount, cleanMemo)
	chain.Emit(
		"TreasuryDeposited",
		"vault_id", strconv.FormatUint(vaultID, 10),
		"depositor", depositor.String(),
		"amount_ugnot", strconv.FormatInt(amount, 10),
		"receipt_digest", digest,
	)
	return digest
}

// ProposeTransfer opens a new disbursement proposal and records the proposer's first approval.
func ProposeTransfer(
	cur realm,
	vaultID uint64,
	recipientStr string,
	amountUgnot int64,
	memo string,
) uint64 {
	require(cur.Previous().IsUserCall(), "ProposeTransfer must be called directly by an EOA")
	caller := cur.Previous().Address()
	require(unsafe.OriginSend().AmountOf(DenomUgnot) == 0, "ProposeTransfer does not accept attached ugnot")

	v := mustGetVault(vaultID)
	require(isSigner(v, caller), "only active signer can propose transfer")

	recipient := address(strings.TrimSpace(recipientStr))
	require(recipient.IsValid(), "valid recipient address is required")
	require(amountUgnot > 0, "transfer amount must be positive")

	cleanMemo := strings.TrimSpace(memo)
	require(len(cleanMemo) >= 2 && len(cleanMemo) <= MaxMemoLen, "memo must be 2..160 chars")

	curHeight := runtime.ChainHeight()
	proposalID := uint64(nextProposalSeq.Next())

	p := &TransferProposal{
		ID:            proposalID,
		VaultID:       vaultID,
		Proposer:      caller,
		Recipient:     recipient,
		AmountUgnot:   amountUgnot,
		Memo:          cleanMemo,
		CreatedHeight: curHeight,
		Approvals:     []address{caller},
		Status:        "PENDING",
	}

	if activeAddrCount(v, p.Approvals) >= v.Threshold {
		p.QuorumReachedHeight = curHeight
		p.UnlockHeight = safeAddInt64(curHeight, v.TimelockBlocks)
	}

	v.Transfers = append(v.Transfers, p)
	totalTransferCount++

	appendAudit(
		"TRANSFER_PROPOSED",
		vaultID,
		proposalID,
		caller,
		amountUgnot,
		ufmt.Sprintf("to=%s %s", shortAddr(recipient), cleanMemo),
	)

	chain.Emit(
		"TransferProposed",
		"vault_id", strconv.FormatUint(vaultID, 10),
		"proposal_id", strconv.FormatUint(proposalID, 10),
		"proposer", caller.String(),
		"recipient", recipient.String(),
		"amount_ugnot", strconv.FormatInt(amountUgnot, 10),
	)
	return proposalID
}

// ApproveTransfer records an active signer's approval on a pending transfer proposal.
func ApproveTransfer(cur realm, vaultID uint64, proposalID uint64) int {
	require(cur.Previous().IsUserCall(), "ApproveTransfer must be called directly by an EOA")
	caller := cur.Previous().Address()
	require(unsafe.OriginSend().AmountOf(DenomUgnot) == 0, "ApproveTransfer does not accept attached ugnot")

	v := mustGetVault(vaultID)
	require(isSigner(v, caller), "only active signer can approve transfer")

	p := mustGetTransfer(v, proposalID)
	require(p.Status == "PENDING", "transfer proposal is not pending")
	require(!containsAddr(p.Approvals, caller), "signer already approved this proposal")

	curHeight := runtime.ChainHeight()
	p.Approvals = append(p.Approvals, caller)
	count := activeAddrCount(v, p.Approvals)

	if count >= v.Threshold && p.QuorumReachedHeight == 0 {
		p.QuorumReachedHeight = curHeight
		p.UnlockHeight = safeAddInt64(curHeight, v.TimelockBlocks)
	}

	appendAudit(
		"TRANSFER_APPROVED",
		vaultID,
		proposalID,
		caller,
		p.AmountUgnot,
		ufmt.Sprintf("approvals=%d/%d unlock=#%d", count, v.Threshold, p.UnlockHeight),
	)

	chain.Emit(
		"TransferApproved",
		"vault_id", strconv.FormatUint(vaultID, 10),
		"proposal_id", strconv.FormatUint(proposalID, 10),
		"signer", caller.String(),
		"approvals", strconv.Itoa(count),
		"threshold", strconv.Itoa(v.Threshold),
	)
	return count
}

// RevokeApproval removes a signer's prior approval on a pending transfer proposal.
// If revoking drops active approvals below threshold, the timelock anchor resets to 0.
func RevokeApproval(cur realm, vaultID uint64, proposalID uint64) int {
	require(cur.Previous().IsUserCall(), "RevokeApproval must be called directly by an EOA")
	caller := cur.Previous().Address()
	require(unsafe.OriginSend().AmountOf(DenomUgnot) == 0, "RevokeApproval does not accept attached ugnot")

	v := mustGetVault(vaultID)
	require(isSigner(v, caller), "only active signer can revoke approval")

	p := mustGetTransfer(v, proposalID)
	require(p.Status == "PENDING", "transfer proposal is not pending")
	require(containsAddr(p.Approvals, caller), "signer has not approved this proposal")

	p.Approvals = removeAddr(p.Approvals, caller)
	count := activeAddrCount(v, p.Approvals)
	if count < v.Threshold {
		p.QuorumReachedHeight = 0
		p.UnlockHeight = 0
	}

	appendAudit(
		"APPROVAL_REVOKED",
		vaultID,
		proposalID,
		caller,
		p.AmountUgnot,
		ufmt.Sprintf("approvals=%d/%d", count, v.Threshold),
	)

	chain.Emit(
		"ApprovalRevoked",
		"vault_id", strconv.FormatUint(vaultID, 10),
		"proposal_id", strconv.FormatUint(proposalID, 10),
		"signer", caller.String(),
		"approvals", strconv.Itoa(count),
	)
	return count
}

// ExecuteTransfer settles a quorum-approved transfer into the recipient's pull-claim ledger.
//   - Fast-track tier: if amount <= rolling epoch remaining allowance, executes immediately.
//   - Timelock tier: if amount > rolling epoch remaining allowance, enforces timelockBlocks
//     elapsed since QuorumReachedHeight before executing.
//
// Blocked while treasury is paused by Guardian.
func ExecuteTransfer(cur realm, vaultID uint64, proposalID uint64) string {
	require(cur.Previous().IsUserCall(), "ExecuteTransfer must be called directly by an EOA")
	caller := cur.Previous().Address()
	require(unsafe.OriginSend().AmountOf(DenomUgnot) == 0, "ExecuteTransfer does not accept attached ugnot")

	v := mustGetVault(vaultID)
	require(isSigner(v, caller), "only active signer can execute transfer")
	require(!v.Paused, "treasury is paused by guardian")

	p := mustGetTransfer(v, proposalID)
	require(p.Status == "PENDING", "transfer proposal is not pending")
	require(activeAddrCount(v, p.Approvals) >= v.Threshold, "quorum threshold not met")
	require(v.VaultBalanceUgnot >= p.AmountUgnot, "insufficient treasury balance")

	curHeight := runtime.ChainHeight()
	syncEpoch(v, curHeight)
	remainingCap := safeSubInt64(v.EpochCapUgnot, v.EpochSpentUgnot)

	var execMode string
	if p.AmountUgnot <= remainingCap {
		execMode = "FAST_TRACK"
		v.EpochSpentUgnot = safeAddInt64(v.EpochSpentUgnot, p.AmountUgnot)
		v.FastTrackCount++
	} else {
		require(p.QuorumReachedHeight > 0, "quorum timestamp missing")
		unlockAt := safeAddInt64(p.QuorumReachedHeight, v.TimelockBlocks)
		require(curHeight >= unlockAt, "timelock delay not elapsed for over-cap transfer")
		execMode = "TIMELOCKED"
		v.EpochSpentUgnot = v.EpochCapUgnot
		v.TimelockedCount++
	}

	// State updates before emitting events (funds move to pull-claim ledger)
	p.Status = "EXECUTED"
	p.ExecutedHeight = curHeight
	p.ExecutedMode = execMode

	v.VaultBalanceUgnot = safeSubInt64(v.VaultBalanceUgnot, p.AmountUgnot)
	totalVaultBalanceUgnot = safeSubInt64(totalVaultBalanceUgnot, p.AmountUgnot)
	addClaimable(v, p.Recipient, p.AmountUgnot)

	assertVaultConservation(v)
	assertGlobalConservation()

	digest := computeReceiptDigest(
		v.LatestReceiptDigest,
		"EXECUTE_"+execMode,
		vaultID,
		proposalID,
		curHeight,
		p.Recipient,
		p.AmountUgnot,
		p.Memo,
	)
	p.ReceiptDigest = digest
	v.LatestReceiptDigest = digest

	appendAudit(
		"TRANSFER_EXECUTED",
		vaultID,
		proposalID,
		caller,
		p.AmountUgnot,
		ufmt.Sprintf("mode=%s to=%s receipt=%s", execMode, shortAddr(p.Recipient), shortDigest(digest)),
	)

	chain.Emit(
		"TransferExecuted",
		"vault_id", strconv.FormatUint(vaultID, 10),
		"proposal_id", strconv.FormatUint(proposalID, 10),
		"executor", caller.String(),
		"recipient", p.Recipient.String(),
		"amount_ugnot", strconv.FormatInt(p.AmountUgnot, 10),
		"mode", execMode,
		"receipt_digest", digest,
	)
	return digest
}

// CancelTransfer cancels a pending transfer proposal. Callable by the original proposer
// (while still an active signer) or by the treasury Guardian during incident response.
func CancelTransfer(cur realm, vaultID uint64, proposalID uint64) {
	require(cur.Previous().IsUserCall(), "CancelTransfer must be called directly by an EOA")
	caller := cur.Previous().Address()
	require(unsafe.OriginSend().AmountOf(DenomUgnot) == 0, "CancelTransfer does not accept attached ugnot")

	v := mustGetVault(vaultID)
	p := mustGetTransfer(v, proposalID)
	require(p.Status == "PENDING", "transfer proposal is not pending")

	isProposer := caller == p.Proposer && isSigner(v, caller)
	isGuardian := caller == v.Guardian
	require(isProposer || isGuardian, "only proposer or guardian can cancel pending transfer")

	curHeight := runtime.ChainHeight()
	p.Status = "CANCELLED"
	p.CancelledBy = caller
	p.CancelledHeight = curHeight

	appendAudit(
		"TRANSFER_CANCELLED",
		vaultID,
		proposalID,
		caller,
		p.AmountUgnot,
		ufmt.Sprintf("to=%s", shortAddr(p.Recipient)),
	)

	chain.Emit(
		"TransferCancelled",
		"vault_id", strconv.FormatUint(vaultID, 10),
		"proposal_id", strconv.FormatUint(proposalID, 10),
		"cancelled_by", caller.String(),
	)
}

// ProposeSignerChange proposes replacing the active signer set and/or quorum threshold.
// Always requires M-of-N approval from the current signer set plus a full timelock delay.
func ProposeSignerChange(
	cur realm,
	vaultID uint64,
	newSignersSpec string,
	newThreshold int,
	memo string,
) uint64 {
	require(cur.Previous().IsUserCall(), "ProposeSignerChange must be called directly by an EOA")
	caller := cur.Previous().Address()
	require(unsafe.OriginSend().AmountOf(DenomUgnot) == 0, "ProposeSignerChange does not accept attached ugnot")

	v := mustGetVault(vaultID)
	require(isSigner(v, caller), "only active signer can propose signer rotation")

	newSigners := parseSigners(newSignersSpec)
	require(newThreshold >= 1 && newThreshold <= len(newSigners), "newThreshold must be between 1 and new signer count")

	cleanMemo := strings.TrimSpace(memo)
	require(len(cleanMemo) >= 2 && len(cleanMemo) <= MaxMemoLen, "memo must be 2..160 chars")

	curHeight := runtime.ChainHeight()
	changeID := uint64(nextSignerChangeSeq.Next())

	sc := &SignerChangeProposal{
		ID:            changeID,
		VaultID:       vaultID,
		Proposer:      caller,
		NewSigners:    newSigners,
		NewThreshold:  newThreshold,
		Memo:          cleanMemo,
		CreatedHeight: curHeight,
		Approvals:     []address{caller},
		Status:        "PENDING",
	}

	if activeAddrCount(v, sc.Approvals) >= v.Threshold {
		sc.QuorumReachedHeight = curHeight
		sc.UnlockHeight = safeAddInt64(curHeight, v.TimelockBlocks)
	}

	v.SignerChanges = append(v.SignerChanges, sc)
	totalSignerChangeCount++

	appendAudit(
		"SIGNER_CHANGE_PROPOSED",
		vaultID,
		changeID,
		caller,
		0,
		ufmt.Sprintf("new=%d-of-%d %s", newThreshold, len(newSigners), cleanMemo),
	)

	chain.Emit(
		"SignerChangeProposed",
		"vault_id", strconv.FormatUint(vaultID, 10),
		"change_id", strconv.FormatUint(changeID, 10),
		"proposer", caller.String(),
		"new_threshold", strconv.Itoa(newThreshold),
		"new_signer_count", strconv.Itoa(len(newSigners)),
	)
	return changeID
}

// ApproveSignerChange records an active signer's approval on a pending signer rotation proposal.
func ApproveSignerChange(cur realm, vaultID uint64, changeID uint64) int {
	require(cur.Previous().IsUserCall(), "ApproveSignerChange must be called directly by an EOA")
	caller := cur.Previous().Address()
	require(unsafe.OriginSend().AmountOf(DenomUgnot) == 0, "ApproveSignerChange does not accept attached ugnot")

	v := mustGetVault(vaultID)
	require(isSigner(v, caller), "only active signer can approve signer rotation")

	sc := mustGetSignerChange(v, changeID)
	require(sc.Status == "PENDING", "signer change proposal is not pending")
	require(!containsAddr(sc.Approvals, caller), "signer already approved this rotation")

	curHeight := runtime.ChainHeight()
	sc.Approvals = append(sc.Approvals, caller)
	count := activeAddrCount(v, sc.Approvals)

	if count >= v.Threshold && sc.QuorumReachedHeight == 0 {
		sc.QuorumReachedHeight = curHeight
		sc.UnlockHeight = safeAddInt64(curHeight, v.TimelockBlocks)
	}

	appendAudit(
		"SIGNER_CHANGE_APPROVED",
		vaultID,
		changeID,
		caller,
		0,
		ufmt.Sprintf("approvals=%d/%d unlock=#%d", count, v.Threshold, sc.UnlockHeight),
	)

	chain.Emit(
		"SignerChangeApproved",
		"vault_id", strconv.FormatUint(vaultID, 10),
		"change_id", strconv.FormatUint(changeID, 10),
		"signer", caller.String(),
		"approvals", strconv.Itoa(count),
	)
	return count
}

// ExecuteSignerChange applies a quorum-approved, timelock-matured signer rotation.
// Invalidates stale approvals from removed signers on all still-pending transfer proposals.
func ExecuteSignerChange(cur realm, vaultID uint64, changeID uint64) uint64 {
	require(cur.Previous().IsUserCall(), "ExecuteSignerChange must be called directly by an EOA")
	caller := cur.Previous().Address()
	require(unsafe.OriginSend().AmountOf(DenomUgnot) == 0, "ExecuteSignerChange does not accept attached ugnot")

	v := mustGetVault(vaultID)
	require(isSigner(v, caller), "only active signer can execute signer rotation")
	require(!v.Paused, "treasury is paused by guardian")

	sc := mustGetSignerChange(v, changeID)
	require(sc.Status == "PENDING", "signer change proposal is not pending")
	require(activeAddrCount(v, sc.Approvals) >= v.Threshold, "signer rotation quorum not met")

	curHeight := runtime.ChainHeight()
	require(sc.QuorumReachedHeight > 0 && curHeight >= sc.UnlockHeight, "signer rotation timelock not elapsed")

	v.Signers = sc.NewSigners
	v.Threshold = sc.NewThreshold
	v.SignerVersion++
	v.UnpauseApprovals = nil
	sc.Status = "EXECUTED"
	sc.ExecutedHeight = curHeight

	// Re-anchor pending transfer proposals against the rotated signer set & threshold
	for i := 0; i < len(v.Transfers); i++ {
		p := v.Transfers[i]
		if p.Status != "PENDING" {
			continue
		}
		cnt := activeAddrCount(v, p.Approvals)
		if cnt < v.Threshold {
			p.QuorumReachedHeight = 0
			p.UnlockHeight = 0
		} else if p.QuorumReachedHeight == 0 {
			p.QuorumReachedHeight = curHeight
			p.UnlockHeight = safeAddInt64(curHeight, v.TimelockBlocks)
		}
	}

	appendAudit(
		"SIGNER_SET_ROTATED",
		vaultID,
		changeID,
		caller,
		0,
		ufmt.Sprintf("v%d %d-of-%d", v.SignerVersion, v.Threshold, len(v.Signers)),
	)

	chain.Emit(
		"SignerSetRotated",
		"vault_id", strconv.FormatUint(vaultID, 10),
		"change_id", strconv.FormatUint(changeID, 10),
		"signer_version", strconv.FormatUint(v.SignerVersion, 10),
		"threshold", strconv.Itoa(v.Threshold),
		"signer_count", strconv.Itoa(len(v.Signers)),
	)
	return v.SignerVersion
}

// GuardianPause activates the emergency circuit breaker. Immediately blocks ExecuteTransfer
// and ExecuteSignerChange while keeping Claim operational so settled disbursements cannot be trapped.
func GuardianPause(cur realm, vaultID uint64, reason string) {
	require(cur.Previous().IsUserCall(), "GuardianPause must be called directly by an EOA")
	caller := cur.Previous().Address()
	require(unsafe.OriginSend().AmountOf(DenomUgnot) == 0, "GuardianPause does not accept attached ugnot")

	v := mustGetVault(vaultID)
	require(caller == v.Guardian, "only designated guardian can pause treasury")
	require(!v.Paused, "treasury is already paused")

	cleanReason := strings.TrimSpace(reason)
	require(len(cleanReason) >= 3 && len(cleanReason) <= MaxMemoLen, "pause reason must be 3..160 chars")

	curHeight := runtime.ChainHeight()
	v.Paused = true
	v.PauseReason = cleanReason
	v.PausedAtHeight = curHeight
	v.UnpauseApprovals = nil

	appendAudit("GUARDIAN_PAUSED", vaultID, 0, caller, 0, cleanReason)

	chain.Emit(
		"TreasuryPaused",
		"vault_id", strconv.FormatUint(vaultID, 10),
		"guardian", caller.String(),
		"reason", cleanReason,
	)
}

// QuorumUnpause records an active signer's approval to lift a guardian pause.
// Unfreezing requires M-of-N signer quorum (guardian cannot unilaterally unfreeze).
func QuorumUnpause(cur realm, vaultID uint64) bool {
	require(cur.Previous().IsUserCall(), "QuorumUnpause must be called directly by an EOA")
	caller := cur.Previous().Address()
	require(unsafe.OriginSend().AmountOf(DenomUgnot) == 0, "QuorumUnpause does not accept attached ugnot")

	v := mustGetVault(vaultID)
	require(isSigner(v, caller), "only active signer can vote to unpause treasury")
	require(v.Paused, "treasury is not paused")
	require(!containsAddr(v.UnpauseApprovals, caller), "signer already approved unpause")

	v.UnpauseApprovals = append(v.UnpauseApprovals, caller)
	count := activeAddrCount(v, v.UnpauseApprovals)

	if count >= v.Threshold {
		v.Paused = false
		v.PauseReason = ""
		v.PausedAtHeight = 0
		v.UnpauseApprovals = nil

		appendAudit("QUORUM_UNPAUSED", vaultID, 0, caller, 0, ufmt.Sprintf("quorum=%d/%d", count, v.Threshold))
		chain.Emit(
			"TreasuryUnpaused",
			"vault_id", strconv.FormatUint(vaultID, 10),
			"final_signer", caller.String(),
			"approvals", strconv.Itoa(count),
		)
		return true
	}

	appendAudit("UNPAUSE_APPROVED", vaultID, 0, caller, 0, ufmt.Sprintf("approvals=%d/%d", count, v.Threshold))
	chain.Emit(
		"UnpauseApproved",
		"vault_id", strconv.FormatUint(vaultID, 10),
		"signer", caller.String(),
		"approvals", strconv.Itoa(count),
		"threshold", strconv.Itoa(v.Threshold),
	)
	return false
}

// Claim withdraws the caller's settled pull-claim disbursement using strict
// Checks-Effects-Interactions. Explicitly allowed even when the treasury is paused.
func Claim(cur realm, vaultID uint64) int64 {
	require(cur.Previous().IsUserCall(), "Claim must be called directly by an EOA")
	caller := cur.Previous().Address()
	require(caller.IsValid(), "invalid caller address")
	require(unsafe.OriginSend().AmountOf(DenomUgnot) == 0, "Claim does not accept attached ugnot")

	v := mustGetVault(vaultID)
	key := ledgerKey(vaultID, caller)
	val := claimableByKey.Get(key)
	amount, ok := val.(int64)
	require(ok && amount > 0, "no claimable disbursement available for caller")

	// Checks-Effects-Interactions: update ledger before external coin transfer
	claimableByKey.Set(key, int64(0))
	var prevClaimed int64
	if cVal := claimedByKey.Get(key); cVal != nil {
		prevClaimed = cVal.(int64)
	}
	claimedByKey.Set(key, safeAddInt64(prevClaimed, amount))

	v.TotalClaimableUgnot = safeSubInt64(v.TotalClaimableUgnot, amount)
	v.TotalClaimedUgnot = safeAddInt64(v.TotalClaimedUgnot, amount)
	totalClaimableUgnot = safeSubInt64(totalClaimableUgnot, amount)
	totalClaimedUgnot = safeAddInt64(totalClaimedUgnot, amount)

	assertVaultConservation(v)
	assertGlobalConservation()

	appendAudit("DISBURSEMENT_CLAIMED", vaultID, 0, caller, amount, v.Title)

	realmAddr := cur.Address()
	banker_ := banker.NewBanker(banker.BankerTypeRealmSend, cur)
	require(banker_.GetCoin(realmAddr, DenomUgnot) >= amount, "realm treasury coin deficit")
	banker_.SendCoins(realmAddr, caller, chain.NewCoins(chain.NewCoin(DenomUgnot, amount)))

	chain.Emit(
		"DisbursementClaimed",
		"vault_id", strconv.FormatUint(vaultID, 10),
		"recipient", caller.String(),
		"amount_ugnot", strconv.FormatInt(amount, 10),
	)
	return amount
}

// GetClaimable returns a beneficiary's unclaimed disbursement balance for a treasury.
func GetClaimable(vaultID uint64, addrStr string) int64 {
	addr := address(strings.TrimSpace(addrStr))
	if !addr.IsValid() {
		return 0
	}
	val := claimableByKey.Get(ledgerKey(vaultID, addr))
	amt, ok := val.(int64)
	if !ok {
		return 0
	}
	return amt
}

// GetClaimed returns a beneficiary's cumulative claimed balance for a treasury.
func GetClaimed(vaultID uint64, addrStr string) int64 {
	addr := address(strings.TrimSpace(addrStr))
	if !addr.IsValid() {
		return 0
	}
	val := claimedByKey.Get(ledgerKey(vaultID, addr))
	amt, ok := val.(int64)
	if !ok {
		return 0
	}
	return amt
}

// GetEpochRemaining computes the effective remaining fast-track spend cap at the current block height.
func GetEpochRemaining(vaultID uint64) int64 {
	v := mustGetVault(vaultID)
	_, _, spent := previewEpoch(v, runtime.ChainHeight())
	return safeSubInt64(v.EpochCapUgnot, spent)
}

// GetStats returns a snapshot of global SafeTreasury accounting metrics.
func GetStats() TreasuryStats {
	return TreasuryStats{
		ChainID:             runtime.ChainID(),
		BlockHeight:         runtime.ChainHeight(),
		VaultCount:          vaultsByID.Size(),
		TransferCount:       totalTransferCount,
		SignerChangeCount:   totalSignerChangeCount,
		AuditCount:          auditsBySeq.Size(),
		TotalDepositedUgnot: totalDepositedUgnot,
		TotalBalanceUgnot:   totalVaultBalanceUgnot,
		TotalClaimableUgnot: totalClaimableUgnot,
		TotalClaimedUgnot:   totalClaimedUgnot,
		LatestAuditDigest:   latestAuditDigest,
	}
}

// GetStatsJSON returns deterministic JSON for global SafeTreasury telemetry.
func GetStatsJSON() string {
	s := GetStats()
	conserved := safeAddInt64(safeAddInt64(s.TotalBalanceUgnot, s.TotalClaimableUgnot), s.TotalClaimedUgnot) == s.TotalDepositedUgnot
	var sb strings.Builder
	sb.WriteString("{")
	sb.WriteString(`"chainId":"` + jsonEscape(s.ChainID) + `",`)
	sb.WriteString(`"blockHeight":` + strconv.FormatInt(s.BlockHeight, 10) + ",")
	sb.WriteString(`"vaultCount":` + strconv.Itoa(s.VaultCount) + ",")
	sb.WriteString(`"transferCount":` + strconv.Itoa(s.TransferCount) + ",")
	sb.WriteString(`"signerChangeCount":` + strconv.Itoa(s.SignerChangeCount) + ",")
	sb.WriteString(`"auditCount":` + strconv.Itoa(s.AuditCount) + ",")
	sb.WriteString(`"totalDepositedUgnot":` + strconv.FormatInt(s.TotalDepositedUgnot, 10) + ",")
	sb.WriteString(`"totalBalanceUgnot":` + strconv.FormatInt(s.TotalBalanceUgnot, 10) + ",")
	sb.WriteString(`"totalClaimableUgnot":` + strconv.FormatInt(s.TotalClaimableUgnot, 10) + ",")
	sb.WriteString(`"totalClaimedUgnot":` + strconv.FormatInt(s.TotalClaimedUgnot, 10) + ",")
	sb.WriteString(`"conserved":` + strconv.FormatBool(conserved) + ",")
	sb.WriteString(`"latestAuditDigest":"` + s.LatestAuditDigest + `"`)
	sb.WriteString("}")
	return sb.String()
}

// GetVaultJSON returns deterministic JSON for a single treasury vault including rolling epoch state.
func GetVaultJSON(vaultID uint64) string {
	v := mustGetVault(vaultID)
	curHeight := runtime.ChainHeight()
	epochIdx, epochStart, epochSpent := previewEpoch(v, curHeight)
	epochRemaining := safeSubInt64(v.EpochCapUgnot, epochSpent)
	conserved := safeAddInt64(safeAddInt64(v.VaultBalanceUgnot, v.TotalClaimableUgnot), v.TotalClaimedUgnot) == v.TotalDepositedUgnot

	var sb strings.Builder
	sb.WriteString("{")
	sb.WriteString(`"id":` + strconv.FormatUint(v.ID, 10) + ",")
	sb.WriteString(`"title":"` + jsonEscape(v.Title) + `",`)
	sb.WriteString(`"threshold":` + strconv.Itoa(v.Threshold) + ",")
	sb.WriteString(`"signerCount":` + strconv.Itoa(len(v.Signers)) + ",")
	sb.WriteString(`"signerVersion":` + strconv.FormatUint(v.SignerVersion, 10) + ",")
	sb.WriteString(`"guardian":"` + v.Guardian.String() + `",`)
	sb.WriteString(`"paused":` + strconv.FormatBool(v.Paused) + ",")
	sb.WriteString(`"epochIndex":` + strconv.FormatInt(epochIdx, 10) + ",")
	sb.WriteString(`"epochStartHeight":` + strconv.FormatInt(epochStart, 10) + ",")
	sb.WriteString(`"epochBlocks":` + strconv.FormatInt(v.EpochBlocks, 10) + ",")
	sb.WriteString(`"epochCapUgnot":` + strconv.FormatInt(v.EpochCapUgnot, 10) + ",")
	sb.WriteString(`"epochSpentUgnot":` + strconv.FormatInt(epochSpent, 10) + ",")
	sb.WriteString(`"epochRemainingUgnot":` + strconv.FormatInt(epochRemaining, 10) + ",")
	sb.WriteString(`"timelockBlocks":` + strconv.FormatInt(v.TimelockBlocks, 10) + ",")
	sb.WriteString(`"vaultBalanceUgnot":` + strconv.FormatInt(v.VaultBalanceUgnot, 10) + ",")
	sb.WriteString(`"totalDepositedUgnot":` + strconv.FormatInt(v.TotalDepositedUgnot, 10) + ",")
	sb.WriteString(`"totalClaimableUgnot":` + strconv.FormatInt(v.TotalClaimableUgnot, 10) + ",")
	sb.WriteString(`"totalClaimedUgnot":` + strconv.FormatInt(v.TotalClaimedUgnot, 10) + ",")
	sb.WriteString(`"fastTrackCount":` + strconv.Itoa(v.FastTrackCount) + ",")
	sb.WriteString(`"timelockedCount":` + strconv.Itoa(v.TimelockedCount) + ",")
	sb.WriteString(`"conserved":` + strconv.FormatBool(conserved) + ",")
	sb.WriteString(`"latestReceiptDigest":"` + v.LatestReceiptDigest + `"`)
	sb.WriteString("}")
	return sb.String()
}

// Render serves deterministic gnoweb markdown views for:
//   - "" or "/"    : SafeTreasury overview dashboard & conservation ledger
//   - "vault/<id>" : Vault detail, rolling epoch cap, transfer queue, signer rotation & pull-claims
//   - "audit"      : SHA-256 hash-chained protocol audit trail
//   - "safety"     : Formal safety invariants & threat mitigations
func Render(path string) string {
	clean := strings.Trim(strings.TrimSpace(path), "/")
	if clean == "" {
		return renderHome()
	}

	parts := strings.Split(clean, "/")
	switch {
	case len(parts) == 2 && parts[0] == "vault":
		id, err := strconv.ParseUint(parts[1], 10, 64)
		if err != nil || id == 0 {
			return "# 404 — Invalid Treasury ID\n\nExpected `/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/safetreasury:vault/<id>`."
		}
		return renderVault(id)
	case len(parts) == 1 && parts[0] == "audit":
		return renderAudit()
	case len(parts) == 1 && parts[0] == "safety":
		return renderSafety()
	default:
		return "# 404 — Route Not Found\n\nAvailable routes: `/`, `vault/<id>`, `audit`, `safety`."
	}
}

func renderHome() string {
	curHeight := runtime.ChainHeight()
	var sb strings.Builder
	sb.WriteString("# SafeTreasury — M-of-N Threshold Multi-Sig Treasury & Rolling Epoch Timelock Realm\n\n")
	sb.WriteString("Deterministic multi-signature custody on Gno.land combining M-of-N quorum approvals, rolling block-epoch fast-track spend caps, mandatory timelock queues for over-cap transfers, asymmetric Guardian emergency freeze with quorum unpause, timelocked signer rotation, and CEI pull-claim disbursements.\n\n")

	sb.WriteString("| Treasury Metric | Value |\n")
	sb.WriteString("|---|---|\n")
	sb.WriteString(ufmt.Sprintf("| Chain / Block Height | `%s` @ `#%d` |\n", runtime.ChainID(), curHeight))
	sb.WriteString(ufmt.Sprintf("| Active Treasuries / Transfers / Audits | `%d` vaults · `%d` proposals · `%d` audit entries |\n", vaultsByID.Size(), totalTransferCount, auditsBySeq.Size()))
	sb.WriteString(ufmt.Sprintf("| Total Deposited | `%d ugnot` |\n", totalDepositedUgnot))
	sb.WriteString(ufmt.Sprintf("| Vault Custody Balance | `%d ugnot` |\n", totalVaultBalanceUgnot))
	sb.WriteString(ufmt.Sprintf("| Settled Pull-Claim Pending | `%d ugnot` |\n", totalClaimableUgnot))
	sb.WriteString(ufmt.Sprintf("| Claimed Disbursements | `%d ugnot` |\n", totalClaimedUgnot))
	sb.WriteString(ufmt.Sprintf("| Conservation (`Balance + Claimable + Claimed == Deposited`) | `%d + %d + %d == %d ugnot` |\n", totalVaultBalanceUgnot, totalClaimableUgnot, totalClaimedUgnot, totalDepositedUgnot))
	sb.WriteString(ufmt.Sprintf("| Audit Chain Head | `%s` |\n\n", shortDigest(latestAuditDigest)))

	sb.WriteString("## Navigation\n\n")
	sb.WriteString("- [Hash-Chained Audit Ledger (:audit)](/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/safetreasury:audit)\n")
	sb.WriteString("- [Security Invariants & Controls (:safety)](/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/safetreasury:safety)\n\n")

	sb.WriteString("## Registered Treasuries\n\n")
	if vaultsByID.Size() == 0 {
		sb.WriteString("_No treasuries registered yet. Call `CreateTreasury` to initialize an M-of-N vault._\n\n")
	} else {
		sb.WriteString("| Vault | Title | Quorum | Status | Epoch Cap Remaining | Custody Balance | Claimable | Detail |\n")
		sb.WriteString("|---|---|---|---|---|---|---|---|\n")
		vaultsByID.ReverseIterate("", "", func(_ string, val any) bool {
			v := val.(*TreasuryVault)
			_, _, spent := previewEpoch(v, curHeight)
			rem := safeSubInt64(v.EpochCapUgnot, spent)
			status := "ACTIVE"
			if v.Paused {
				status = "PAUSED"
			}
			sb.WriteString(ufmt.Sprintf(
				"| #%d | %s | `%d-of-%d` (v%d) | `%s` | %d / %d ugnot | %d ugnot | %d ugnot | [Inspect](:vault/%d) |\n",
				v.ID,
				v.Title,
				v.Threshold,
				len(v.Signers),
				v.SignerVersion,
				status,
				rem,
				v.EpochCapUgnot,
				v.VaultBalanceUgnot,
				v.TotalClaimableUgnot,
				v.ID,
			))
			return false
		})
		sb.WriteString("\n")
	}

	sb.WriteString("## Recent Audit Events\n\n")
	sb.WriteString(renderAuditTable(6))
	return sb.String()
}

func renderVault(id uint64) string {
	val := vaultsByID.Get(padUint64Key(id))
	v, ok := val.(*TreasuryVault)
	if !ok || v == nil {
		return ufmt.Sprintf("# 404 — Treasury #%d Not Found\n\n[Back to SafeTreasury](:)", id)
	}

	curHeight := runtime.ChainHeight()
	epochIdx, epochStart, epochSpent := previewEpoch(v, curHeight)
	epochRem := safeSubInt64(v.EpochCapUgnot, epochSpent)
	nextRollover := safeAddInt64(epochStart, v.EpochBlocks)
	statusText := "ACTIVE"
	if v.Paused {
		statusText = ufmt.Sprintf("PAUSED (%s · unpause votes %d/%d)", v.PauseReason, activeAddrCount(v, v.UnpauseApprovals), v.Threshold)
	}

	var sb strings.Builder
	sb.WriteString(ufmt.Sprintf("# Treasury #%d — %s\n\n", v.ID, v.Title))
	sb.WriteString("| Policy Parameter | Value |\n")
	sb.WriteString("|---|---|\n")
	sb.WriteString(ufmt.Sprintf("| Operational State | `%s` |\n", statusText))
	sb.WriteString(ufmt.Sprintf("| Quorum / Signer Epoch | `%d-of-%d` · Signer Set `v%d` |\n", v.Threshold, len(v.Signers), v.SignerVersion))
	sb.WriteString(ufmt.Sprintf("| Security Guardian | `%s` |\n", v.Guardian.String()))
	sb.WriteString(ufmt.Sprintf("| Rolling Epoch Allowance | Epoch `#%d` · `%d / %d ugnot` remaining (resets at `#%d`, window `%d` blocks) |\n", epochIdx, epochRem, v.EpochCapUgnot, nextRollover, v.EpochBlocks))
	sb.WriteString(ufmt.Sprintf("| Over-Cap Timelock Delay | `%d` blocks after quorum approval |\n", v.TimelockBlocks))
	sb.WriteString(ufmt.Sprintf("| Conservation (`Balance + Claimable + Claimed == Deposited`) | `%d + %d + %d == %d ugnot` |\n", v.VaultBalanceUgnot, v.TotalClaimableUgnot, v.TotalClaimedUgnot, v.TotalDepositedUgnot))
	sb.WriteString(ufmt.Sprintf("| Executions (Fast-Track / Timelocked) | `%d` fast-track · `%d` timelocked |\n", v.FastTrackCount, v.TimelockedCount))
	sb.WriteString(ufmt.Sprintf("| Latest Receipt Digest | `%s` |\n\n", shortDigest(v.LatestReceiptDigest)))

	sb.WriteString("## Active Signer Set\n\n")
	sb.WriteString("| Seat | Label | Address |\n")
	sb.WriteString("|---|---|---|\n")
	for i := 0; i < len(v.Signers); i++ {
		s := v.Signers[i]
		sb.WriteString(ufmt.Sprintf("| #%d | %s | `%s` |\n", i+1, s.Label, s.Address.String()))
	}
	sb.WriteString("\n")

	sb.WriteString("## Transfer Queue & Execution Receipts\n\n")
	if len(v.Transfers) == 0 {
		sb.WriteString("_No transfer proposals submitted yet._\n\n")
	} else {
		sb.WriteString("| Proposal | Recipient | Amount | Approvals | Tier / Status | Unlock / Receipt |\n")
		sb.WriteString("|---|---|---|---|---|---|\n")
		for i := len(v.Transfers) - 1; i >= 0; i-- {
			p := v.Transfers[i]
			cnt := activeAddrCount(v, p.Approvals)
			tierCol := p.Status
			metaCol := "-"
			if p.Status == "PENDING" {
				if p.AmountUgnot <= epochRem {
					tierCol = "PENDING · FAST_TRACK"
				} else {
					tierCol = "PENDING · TIMELOCKED"
				}
				if p.UnlockHeight > 0 {
					metaCol = ufmt.Sprintf("unlock `#%d`", p.UnlockHeight)
				} else {
					metaCol = "awaiting quorum"
				}
			} else if p.Status == "EXECUTED" {
				tierCol = "EXECUTED · " + p.ExecutedMode
				metaCol = "`" + shortDigest(p.ReceiptDigest) + "`"
			}
			sb.WriteString(ufmt.Sprintf(
				"| #%d | `%s` | `%d ugnot` | `%d/%d` | `%s` | %s |\n",
				p.ID,
				shortAddr(p.Recipient),
				p.AmountUgnot,
				cnt,
				v.Threshold,
				tierCol,
				metaCol,
			))
		}
		sb.WriteString("\n")
	}

	sb.WriteString("## Pull-Claim Disbursement Ledger\n\n")
	if len(v.Beneficiaries) == 0 {
		sb.WriteString("_No settled disbursements yet._\n\n")
	} else {
		sb.WriteString("| Beneficiary | Claimable | Claimed |\n")
		sb.WriteString("|---|---|---|\n")
		for i := 0; i < len(v.Beneficiaries); i++ {
			b := v.Beneficiaries[i]
			sb.WriteString(ufmt.Sprintf(
				"| `%s` | `%d ugnot` | `%d ugnot` |\n",
				b.String(),
				GetClaimable(v.ID, b.String()),
				GetClaimed(v.ID, b.String()),
			))
		}
		sb.WriteString("\n")
	}

	sb.WriteString("[Back to SafeTreasury](:)\n")
	return sb.String()
}

func renderAudit() string {
	var sb strings.Builder
	sb.WriteString("# SafeTreasury — SHA-256 Hash-Chained Audit Ledger\n\n")
	sb.WriteString(ufmt.Sprintf("Chain head digest: `%s` (`%d` total entries)\n\n", latestAuditDigest, auditsBySeq.Size()))
	sb.WriteString(renderAuditTable(30))
	sb.WriteString("\n[Back to SafeTreasury](:)\n")
	return sb.String()
}

func renderAuditTable(limit int) string {
	if auditsBySeq.Size() == 0 {
		return "_No audit entries recorded yet._\n"
	}
	var sb strings.Builder
	sb.WriteString("| Seq | Block | Action | Vault | Actor | Amount | Digest | Note |\n")
	sb.WriteString("|---|---|---|---|---|---|---|---|\n")
	shown := 0
	auditsBySeq.ReverseIterate("", "", func(_ string, val any) bool {
		if shown >= limit {
			return true
		}
		e := val.(*AuditEntry)
		sb.WriteString(ufmt.Sprintf(
			"| #%d | #%d | `%s` | #%d | `%s` | `%d` | `%s` | %s |\n",
			e.Seq,
			e.Height,
			e.Action,
			e.VaultID,
			shortAddr(e.Actor),
			e.AmountUgnot,
			shortDigest(e.Digest),
			e.Note,
		))
		shown++
		return false
	})
	return sb.String()
}

func renderSafety() string {
	var sb strings.Builder
	sb.WriteString("# SafeTreasury — Formal Safety Invariants & Controls\n\n")
	sb.WriteString("1. **Strict Conservation Invariant (`assertVaultConservation` & `assertGlobalConservation`)**: Every deposit, execution, and claim asserts `VaultBalanceUgnot + TotalClaimableUgnot + TotalClaimedUgnot == TotalDepositedUgnot` using overflow-safe integer math (`safeAddInt64`, `safeSubInt64`).\n")
	sb.WriteString("2. **Anti-Split Rolling Epoch Allowance (`syncEpoch`)**: Fast-track spend eligibility is re-evaluated at `ExecuteTransfer` against live remaining epoch allowance. Splitting an over-cap transfer into two concurrent proposals forces the excess proposal into the `TimelockBlocks` queue or the next rolling block epoch.\n")
	sb.WriteString("3. **Asymmetric Guardian Circuit Breaker (`GuardianPause` / `QuorumUnpause`)**: The Guardian can freeze `ExecuteTransfer` and `ExecuteSignerChange` in a single block during key compromise, but unfreezing strictly requires `M-of-N` signer quorum. Already-executed pull-claim balances remain withdrawable via `Claim` even while paused.\n")
	sb.WriteString("4. **Timelocked Signer Rotation (`ExecuteSignerChange`)**: Rotating signers or thresholds always enforces both `M-of-N` approval and `TimelockBlocks` delay, and immediately invalidates approvals from removed signers on all pending proposals.\n")
	sb.WriteString("5. **Checks-Effects-Interactions Pull Claims (`Claim`)**: Enforces `cur.Previous().IsUserCall()` to prevent contract relay spoofing and zeroes claimable state before invoking `banker.SendCoins`.\n\n")
	sb.WriteString("[Back to SafeTreasury](:)\n")
	return sb.String()
}

// --- Internal helpers ---

func parseSigners(spec string) []Signer {
	trimmed := strings.TrimSpace(spec)
	require(trimmed != "", "signersSpec cannot be empty")
	rawParts := strings.Split(trimmed, ",")
	require(len(rawParts) >= MinSigners && len(rawParts) <= MaxSigners, "signer count must be between 2 and 11")

	seen := make([]address, 0, len(rawParts))
	signers := make([]Signer, 0, len(rawParts))
	for i := 0; i < len(rawParts); i++ {
		entry := strings.TrimSpace(rawParts[i])
		require(entry != "", "empty signer entry")
		var addrStr string
		var label string
		colonIdx := strings.Index(entry, ":")
		if colonIdx >= 0 {
			addrStr = strings.TrimSpace(entry[:colonIdx])
			label = strings.TrimSpace(entry[colonIdx+1:])
		} else {
			addrStr = entry
			label = ufmt.Sprintf("Signer %d", i+1)
		}
		if label == "" {
			label = ufmt.Sprintf("Signer %d", i+1)
		}
		require(len(label) <= MaxLabelLen, "signer label exceeds 40 chars")

		addr := address(addrStr)
		require(addr.IsValid(), "invalid Gno signer address: "+addrStr)
		require(!containsAddr(seen, addr), "duplicate signer address: "+addrStr)
		seen = append(seen, addr)
		signers = append(signers, Signer{
			Address: addr,
			Label:   label,
		})
	}
	return signers
}

func previewEpoch(v *TreasuryVault, height int64) (int64, int64, int64) {
	if height <= v.EpochStartHeight {
		return v.EpochIndex, v.EpochStartHeight, v.EpochSpentUgnot
	}
	elapsed := height - v.EpochStartHeight
	if elapsed < v.EpochBlocks {
		return v.EpochIndex, v.EpochStartHeight, v.EpochSpentUgnot
	}
	passed := elapsed / v.EpochBlocks
	nextIdx := safeAddInt64(v.EpochIndex, passed)
	nextStart := safeAddInt64(v.EpochStartHeight, safeMulInt64(passed, v.EpochBlocks))
	return nextIdx, nextStart, 0
}

func syncEpoch(v *TreasuryVault, height int64) {
	nextIdx, nextStart, nextSpent := previewEpoch(v, height)
	v.EpochIndex = nextIdx
	v.EpochStartHeight = nextStart
	v.EpochSpentUgnot = nextSpent
}

func isSigner(v *TreasuryVault, addr address) bool {
	for i := 0; i < len(v.Signers); i++ {
		if v.Signers[i].Address == addr {
			return true
		}
	}
	return false
}

func containsAddr(list []address, target address) bool {
	for i := 0; i < len(list); i++ {
		if list[i] == target {
			return true
		}
	}
	return false
}

func removeAddr(list []address, target address) []address {
	out := make([]address, 0, len(list))
	for i := 0; i < len(list); i++ {
		if list[i] != target {
			out = append(out, list[i])
		}
	}
	return out
}

func activeAddrCount(v *TreasuryVault, list []address) int {
	count := 0
	for i := 0; i < len(list); i++ {
		if isSigner(v, list[i]) {
			count++
		}
	}
	return count
}

func addClaimable(v *TreasuryVault, recipient address, amount int64) {
	key := ledgerKey(v.ID, recipient)
	var prev int64
	if val := claimableByKey.Get(key); val != nil {
		prev = val.(int64)
	}
	claimableByKey.Set(key, safeAddInt64(prev, amount))
	v.TotalClaimableUgnot = safeAddInt64(v.TotalClaimableUgnot, amount)
	totalClaimableUgnot = safeAddInt64(totalClaimableUgnot, amount)
	if !containsAddr(v.Beneficiaries, recipient) {
		v.Beneficiaries = append(v.Beneficiaries, recipient)
	}
}

func mustGetVault(vaultID uint64) *TreasuryVault {
	v, ok := vaultsByID.Get(padUint64Key(vaultID)).(*TreasuryVault)
	require(ok && v != nil, "treasury vault not found")
	return v
}

func mustGetTransfer(v *TreasuryVault, proposalID uint64) *TransferProposal {
	for i := 0; i < len(v.Transfers); i++ {
		if v.Transfers[i].ID == proposalID {
			return v.Transfers[i]
		}
	}
	panic("transfer proposal not found")
}

func mustGetSignerChange(v *TreasuryVault, changeID uint64) *SignerChangeProposal {
	for i := 0; i < len(v.SignerChanges); i++ {
		if v.SignerChanges[i].ID == changeID {
			return v.SignerChanges[i]
		}
	}
	panic("signer change proposal not found")
}

func assertVaultConservation(v *TreasuryVault) {
	lhs := safeAddInt64(safeAddInt64(v.VaultBalanceUgnot, v.TotalClaimableUgnot), v.TotalClaimedUgnot)
	require(lhs == v.TotalDepositedUgnot, "vault conservation invariant violated")
}

func assertGlobalConservation() {
	lhs := safeAddInt64(safeAddInt64(totalVaultBalanceUgnot, totalClaimableUgnot), totalClaimedUgnot)
	require(lhs == totalDepositedUgnot, "global treasury conservation invariant violated")
}

func computeReceiptDigest(
	prev string,
	kind string,
	vaultID uint64,
	refID uint64,
	height int64,
	actor address,
	amount int64,
	memo string,
) string {
	payload := ufmt.Sprintf(
		"safetreasury:receipt:v1|%s|%s|%d|%d|%d|%s|%d|%s",
		prev,
		kind,
		vaultID,
		refID,
		height,
		actor.String(),
		amount,
		memo,
	)
	sum := sha256.Sum256([]byte(payload))
	return hex.EncodeToString(sum[:])
}

func appendAudit(action string, vaultID uint64, proposalID uint64, actor address, amount int64, note string) {
	seq := uint64(nextAuditSeq.Next())
	height := runtime.ChainHeight()
	prev := latestAuditDigest

	payload := ufmt.Sprintf(
		"safetreasury:audit:v1|%s|%d|%d|%s|%d|%d|%s|%d|%s",
		prev,
		seq,
		height,
		action,
		vaultID,
		proposalID,
		actor.String(),
		amount,
		note,
	)
	sum := sha256.Sum256([]byte(payload))
	digest := hex.EncodeToString(sum[:])

	entry := &AuditEntry{
		Seq:         seq,
		Height:      height,
		Action:      action,
		VaultID:     vaultID,
		ProposalID:  proposalID,
		Actor:       actor,
		AmountUgnot: amount,
		Note:        note,
		PrevDigest:  prev,
		Digest:      digest,
	}
	auditsBySeq.Set(padUint64Key(seq), entry)
	latestAuditDigest = digest
}

func padUint64Key(id uint64) string {
	raw := strconv.FormatUint(id, 10)
	if len(raw) >= 20 {
		return raw
	}
	zeros := "00000000000000000000"
	return zeros[:20-len(raw)] + raw
}

func ledgerKey(vaultID uint64, addr address) string {
	return padUint64Key(vaultID) + ":" + addr.String()
}

func shortAddr(addr address) string {
	s := addr.String()
	if len(s) <= 14 {
		return s
	}
	return s[:8] + "..." + s[len(s)-4:]
}

func shortDigest(d string) string {
	if len(d) <= 12 {
		return d
	}
	return d[:12]
}

func safeAddInt64(a, b int64) int64 {
	if a < 0 || b < 0 {
		panic("negative ugnot amount not permitted")
	}
	if a > MaxInt64-b {
		panic("int64 overflow in treasury accounting")
	}
	return a + b
}

func safeSubInt64(a, b int64) int64 {
	if b < 0 || a < b {
		panic("int64 underflow in treasury accounting")
	}
	return a - b
}

func safeMulInt64(a, b int64) int64 {
	if a < 0 || b < 0 {
		panic("negative integer multiplication not permitted")
	}
	if a == 0 || b == 0 {
		return 0
	}
	if a > MaxInt64/b {
		panic("int64 overflow in multiplication")
	}
	return a * b
}

func jsonEscape(s string) string {
	var sb strings.Builder
	for i := 0; i < len(s); i++ {
		c := s[i]
		switch c {
		case '"':
			sb.WriteString(`\"`)
		case '\\':
			sb.WriteString(`\\`)
		case '\n':
			sb.WriteString(`\n`)
		case '\r':
			sb.WriteString(`\r`)
		case '\t':
			sb.WriteString(`\t`)
		default:
			if c < 0x20 {
				sb.WriteString(" ")
			} else {
				sb.WriteByte(c)
			}
		}
	}
	return sb.String()
}

func require(cond bool, msg string) {
	if !cond {
		panic(msg)
	}
}
