package safetreasury

import (
	"chain"
	"chain/banker"
	"chain/runtime"
	"strings"
	"testing"

	"gno.land/p/nt/avl/v0"
	"gno.land/p/nt/seqid/v0"
)

const (
	signer1Addr   = address("g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5")
	signer2Addr   = address("g1ecely4gjy0yl6s9kt409ll330q9hk2lj9ls3ec")
	signer3Addr   = address("g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4")
	signer4Addr   = address("g1wymu47drhr0kuq2098m792lytgtj2nyx77yrsm")
	guardianAddr  = address("g10p5yt46ypn5wey48zqevauwjlyaghh5vtdz7yg")
	recipientAddr = address("g1us8428u2a5satrlxzagqqa5m6vmuze025anjlj")
	vendorAddr    = address("g19su5v5mqd4ag099p46au340zal7qj93rqnn9he")
	outsiderAddr  = address("g1290xk7y9j206ewwx60swm7s8zssjuw6gnqcu6z")
)

func realmAddr() address {
	return chain.PackageAddress("gno.land/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/safetreasury")
}

func resetForTest() {
	vaultsByID = avl.NewTree()
	claimableByKey = avl.NewTree()
	claimedByKey = avl.NewTree()
	auditsBySeq = avl.NewTree()
	nextVaultSeq = seqid.ID(0)
	nextProposalSeq = seqid.ID(0)
	nextSignerChangeSeq = seqid.ID(0)
	nextAuditSeq = seqid.ID(0)
	latestAuditDigest = genesisDigest
	totalDepositedUgnot = 0
	totalVaultBalanceUgnot = 0
	totalClaimableUgnot = 0
	totalClaimedUgnot = 0
	totalTransferCount = 0
	totalSignerChangeCount = 0
}

func assertPanics(t *testing.T, label string, fn func()) {
	t.Helper()
	if rec := revive(fn); rec == nil {
		t.Fatalf("expected panic for %s, but succeeded", label)
	}
}

func fundSend(addr address, ugnot int64) {
	testing.SetOriginCaller(addr)
	if ugnot > 0 {
		coins := chain.NewCoins(chain.NewCoin("ugnot", ugnot))
		testing.SetOriginSend(coins)
		testing.IssueCoins(realmAddr(), coins)
	} else {
		testing.SetOriginSend(chain.Coins{})
	}
}

func defaultSignersSpec() string {
	return signer1Addr.String() + ":Lead Treasurer," +
		signer2Addr.String() + ":Core Engineer," +
		signer3Addr.String() + ":Operations"
}

func TestFastTrackTimelockEpochRolloverAndPullClaim(cur realm, t *testing.T) {
	resetForTest()

	// Create 2-of-3 treasury funded with 2,000,000 ugnot; cap = 500,000 / 50 blocks; timelock = 20 blocks
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 2000000)
	vaultID := CreateTreasury(
		cross(cur),
		"Gno Ecosystem Operations Treasury",
		defaultSignersSpec(),
		2,
		guardianAddr.String(),
		50,
		500000,
		20,
	)

	// Top up with an additional 500,000 ugnot via Deposit
	testing.SetRealm(testing.NewUserRealm(outsiderAddr))
	fundSend(outsiderAddr, 500000)
	depDigest := Deposit(cross(cur), vaultID, "Q4 Validator Fee Remittance")
	if len(depDigest) != 64 {
		t.Fatalf("expected 64-char deposit digest, got %s", depDigest)
	}

	v := mustGetVault(vaultID)
	if v.VaultBalanceUgnot != 2500000 || v.TotalDepositedUgnot != 2500000 {
		t.Fatalf("unexpected treasury balance after deposit: bal=%d dep=%d", v.VaultBalanceUgnot, v.TotalDepositedUgnot)
	}
	if GetEpochRemaining(vaultID) != 500000 {
		t.Fatalf("expected initial epoch remaining 500000, got %d", GetEpochRemaining(vaultID))
	}

	// Proposal #1: 350,000 ugnot (<= 500,000 cap) -> fast-track eligible after 2-of-3 quorum
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 0)
	p1 := ProposeTransfer(cross(cur), vaultID, recipientAddr.String(), 350000, "Core RPC infrastructure grant")

	// Executing with only 1/2 approvals must panic
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 0)
	assertPanics(t, "execute before quorum", func() {
		ExecuteTransfer(cross(cur), vaultID, p1)
	})

	// Duplicate approval by signer1 must panic
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 0)
	assertPanics(t, "duplicate signer approval", func() {
		ApproveTransfer(cross(cur), vaultID, p1)
	})

	// Non-signer approval must panic
	testing.SetRealm(testing.NewUserRealm(outsiderAddr))
	fundSend(outsiderAddr, 0)
	assertPanics(t, "non-signer ApproveTransfer", func() {
		ApproveTransfer(cross(cur), vaultID, p1)
	})

	// Signer2 approves -> quorum 2/2 reached -> immediate FAST_TRACK execution succeeds
	testing.SetRealm(testing.NewUserRealm(signer2Addr))
	fundSend(signer2Addr, 0)
	cnt1 := ApproveTransfer(cross(cur), vaultID, p1)
	if cnt1 != 2 {
		t.Fatalf("expected 2 approvals on p1, got %d", cnt1)
	}

	testing.SetRealm(testing.NewUserRealm(signer2Addr))
	fundSend(signer2Addr, 0)
	execDigest1 := ExecuteTransfer(cross(cur), vaultID, p1)
	if len(execDigest1) != 64 {
		t.Fatalf("expected 64-char execution receipt digest, got %s", execDigest1)
	}
	if v.Transfers[0].ExecutedMode != "FAST_TRACK" || v.FastTrackCount != 1 {
		t.Fatalf("expected FAST_TRACK execution, got mode=%s count=%d", v.Transfers[0].ExecutedMode, v.FastTrackCount)
	}
	if GetEpochRemaining(vaultID) != 150000 {
		t.Fatalf("expected epoch remaining 150000 after 350k spend, got %d", GetEpochRemaining(vaultID))
	}
	if GetClaimable(vaultID, recipientAddr.String()) != 350000 {
		t.Fatalf("expected recipient claimable 350000, got %d", GetClaimable(vaultID, recipientAddr.String()))
	}

	// Proposal #2: 250,000 ugnot (exceeds 150,000 remaining cap in current epoch) -> MUST timelock!
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 0)
	p2 := ProposeTransfer(cross(cur), vaultID, vendorAddr.String(), 250000, "Security audit milestone tranche")

	testing.SetRealm(testing.NewUserRealm(signer3Addr))
	fundSend(signer3Addr, 0)
	ApproveTransfer(cross(cur), vaultID, p2)

	// Immediate execution must panic because 250,000 > remaining 150,000 and timelock (20 blocks) has not elapsed
	testing.SetRealm(testing.NewUserRealm(signer3Addr))
	fundSend(signer3Addr, 0)
	assertPanics(t, "early over-cap execute before timelock", func() {
		ExecuteTransfer(cross(cur), vaultID, p2)
	})

	// Advance 10 blocks -> still locked (10 < 20)
	testing.SkipHeights(10)
	testing.SetRealm(testing.NewUserRealm(signer3Addr))
	fundSend(signer3Addr, 0)
	assertPanics(t, "partial timelock execute", func() {
		ExecuteTransfer(cross(cur), vaultID, p2)
	})

	// Advance 10 more blocks (total 20) -> executes via TIMELOCKED queue!
	testing.SkipHeights(10)
	testing.SetRealm(testing.NewUserRealm(signer3Addr))
	fundSend(signer3Addr, 0)
	ExecuteTransfer(cross(cur), vaultID, p2)

	if v.Transfers[1].ExecutedMode != "TIMELOCKED" || v.TimelockedCount != 1 {
		t.Fatalf("expected TIMELOCKED execution, got mode=%s count=%d", v.Transfers[1].ExecutedMode, v.TimelockedCount)
	}
	if GetEpochRemaining(vaultID) != 0 {
		t.Fatalf("expected epoch remaining 0 after over-cap timelocked spend, got %d", GetEpochRemaining(vaultID))
	}

	// Advance 35 more blocks (total 55 >= 50 epochBlocks) -> rolling epoch resets cleanly to 500,000!
	testing.SkipHeights(35)
	if GetEpochRemaining(vaultID) != 500000 {
		t.Fatalf("expected rolling epoch reset to 500000, got %d", GetEpochRemaining(vaultID))
	}

	// Proposal #3: 400,000 ugnot in new epoch executes FAST_TRACK immediately
	testing.SetRealm(testing.NewUserRealm(signer2Addr))
	fundSend(signer2Addr, 0)
	p3 := ProposeTransfer(cross(cur), vaultID, recipientAddr.String(), 400000, "Epoch 1 contributor stipend")

	testing.SetRealm(testing.NewUserRealm(signer3Addr))
	fundSend(signer3Addr, 0)
	ApproveTransfer(cross(cur), vaultID, p3)

	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 0)
	ExecuteTransfer(cross(cur), vaultID, p3)
	if v.Transfers[2].ExecutedMode != "FAST_TRACK" || v.EpochIndex != 1 || GetEpochRemaining(vaultID) != 100000 {
		t.Fatalf("unexpected epoch 1 fast-track state: mode=%s epoch=%d rem=%d", v.Transfers[2].ExecutedMode, v.EpochIndex, GetEpochRemaining(vaultID))
	}

	// Recipient pulls accumulated 750,000 ugnot via Claim -> verify exact banker balance delta & double-claim panic
	beforeBal := banker.NewReadonlyBanker().GetCoin(recipientAddr, "ugnot")
	testing.SetRealm(testing.NewUserRealm(recipientAddr))
	fundSend(recipientAddr, 0)
	paid := Claim(cross(cur), vaultID)
	if paid != 750000 {
		t.Fatalf("expected Claim 750000, got %d", paid)
	}
	afterBal := banker.NewReadonlyBanker().GetCoin(recipientAddr, "ugnot")
	if afterBal-beforeBal != 750000 {
		t.Fatalf("expected banker balance delta +750000, got %d", afterBal-beforeBal)
	}
	if GetClaimable(vaultID, recipientAddr.String()) != 0 || GetClaimed(vaultID, recipientAddr.String()) != 750000 {
		t.Fatalf("unexpected recipient ledger after Claim")
	}

	testing.SetRealm(testing.NewUserRealm(recipientAddr))
	fundSend(recipientAddr, 0)
	assertPanics(t, "double Claim", func() {
		Claim(cross(cur), vaultID)
	})

	// Conservation invariant holds across vault & global ledger
	// Deposited = 2,500,000; Balance = 1,500,000; Claimable (vendor) = 250,000; Claimed (recipient) = 750,000
	if v.VaultBalanceUgnot != 1500000 || v.TotalClaimableUgnot != 250000 || v.TotalClaimedUgnot != 750000 {
		t.Fatalf("unexpected conservation totals: bal=%d cl=%d wd=%d", v.VaultBalanceUgnot, v.TotalClaimableUgnot, v.TotalClaimedUgnot)
	}
	assertVaultConservation(v)
	assertGlobalConservation()
}

func TestRevokeApprovalCancelAndGuardianPauseAllowsClaim(cur realm, t *testing.T) {
	resetForTest()

	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 1000000)
	vaultID := CreateTreasury(
		cross(cur),
		"Protocol Security Reserve",
		defaultSignersSpec(),
		2,
		guardianAddr.String(),
		40,
		300000,
		15,
	)

	// Settle one 200,000 fast-track disbursement BEFORE pause so recipient has claimable funds
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 0)
	p1 := ProposeTransfer(cross(cur), vaultID, recipientAddr.String(), 200000, "Pre-freeze vendor invoice")

	testing.SetRealm(testing.NewUserRealm(signer2Addr))
	fundSend(signer2Addr, 0)
	ApproveTransfer(cross(cur), vaultID, p1)

	testing.SetRealm(testing.NewUserRealm(signer2Addr))
	fundSend(signer2Addr, 0)
	ExecuteTransfer(cross(cur), vaultID, p1)

	// Open Proposal #2 (400,000 over-cap), reach quorum, then REVOKE approval -> UnlockHeight resets to 0
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 0)
	p2 := ProposeTransfer(cross(cur), vaultID, vendorAddr.String(), 400000, "Large hardware procurement")

	testing.SetRealm(testing.NewUserRealm(signer2Addr))
	fundSend(signer2Addr, 0)
	ApproveTransfer(cross(cur), vaultID, p2)

	v := mustGetVault(vaultID)
	if v.Transfers[1].UnlockHeight == 0 {
		t.Fatalf("expected UnlockHeight set once quorum reached")
	}

	testing.SetRealm(testing.NewUserRealm(signer2Addr))
	fundSend(signer2Addr, 0)
	remCount := RevokeApproval(cross(cur), vaultID, p2)
	if remCount != 1 || v.Transfers[1].UnlockHeight != 0 || v.Transfers[1].QuorumReachedHeight != 0 {
		t.Fatalf("expected RevokeApproval to reset quorum anchor, got count=%d unlock=%d", remCount, v.Transfers[1].UnlockHeight)
	}

	// Re-approve p2 and open p3 (suspicious transfer)
	testing.SetRealm(testing.NewUserRealm(signer3Addr))
	fundSend(signer3Addr, 0)
	ApproveTransfer(cross(cur), vaultID, p2)

	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 0)
	p3 := ProposeTransfer(cross(cur), vaultID, outsiderAddr.String(), 50000, "Suspicious outbound transfer")

	// Non-guardian cannot call GuardianPause
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 0)
	assertPanics(t, "non-guardian GuardianPause", func() {
		GuardianPause(cross(cur), vaultID, "Unauthorized pause attempt")
	})

	// Guardian pauses treasury in 1 block
	testing.SetRealm(testing.NewUserRealm(guardianAddr))
	fundSend(guardianAddr, 0)
	GuardianPause(cross(cur), vaultID, "Anomalous signer RPC activity detected")
	if !v.Paused {
		t.Fatalf("expected vault paused")
	}

	// Guardian cancels suspicious proposal p3 while outsider cannot cancel
	testing.SetRealm(testing.NewUserRealm(outsiderAddr))
	fundSend(outsiderAddr, 0)
	assertPanics(t, "outsider CancelTransfer", func() {
		CancelTransfer(cross(cur), vaultID, p3)
	})
	testing.SetRealm(testing.NewUserRealm(guardianAddr))
	fundSend(guardianAddr, 0)
	CancelTransfer(cross(cur), vaultID, p3)
	if v.Transfers[2].Status != "CANCELLED" {
		t.Fatalf("expected p3 CANCELLED, got %s", v.Transfers[2].Status)
	}

	// Advance past p2 timelock -> ExecuteTransfer MUST STILL PANIC while paused!
	testing.SkipHeights(20)
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 0)
	assertPanics(t, "ExecuteTransfer while paused", func() {
		ExecuteTransfer(cross(cur), vaultID, p2)
	})

	// CRITICAL INVARIANT: Pull-Claim MUST SUCCEED even while treasury is paused!
	testing.SetRealm(testing.NewUserRealm(recipientAddr))
	fundSend(recipientAddr, 0)
	claimedWhilePaused := Claim(cross(cur), vaultID)
	if claimedWhilePaused != 200000 {
		t.Fatalf("expected Claim of 200000 while paused, got %d", claimedWhilePaused)
	}

	// Guardian cannot unilaterally unpause (not a signer)
	testing.SetRealm(testing.NewUserRealm(guardianAddr))
	fundSend(guardianAddr, 0)
	assertPanics(t, "guardian QuorumUnpause", func() {
		QuorumUnpause(cross(cur), vaultID)
	})

	// 1st signer votes unpause -> still paused (returns false); duplicate vote panics
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 0)
	if QuorumUnpause(cross(cur), vaultID) {
		t.Fatalf("expected 1st unpause vote to keep vault paused")
	}
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 0)
	assertPanics(t, "duplicate QuorumUnpause", func() {
		QuorumUnpause(cross(cur), vaultID)
	})

	// 2nd signer reaches quorum -> unfreezes cleanly -> p2 now executes!
	testing.SetRealm(testing.NewUserRealm(signer2Addr))
	fundSend(signer2Addr, 0)
	if !QuorumUnpause(cross(cur), vaultID) {
		t.Fatalf("expected 2nd unpause vote to unfreeze treasury")
	}
	if v.Paused {
		t.Fatalf("expected vault unpaused")
	}

	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 0)
	ExecuteTransfer(cross(cur), vaultID, p2)
	if v.Transfers[1].Status != "EXECUTED" {
		t.Fatalf("expected p2 executed after quorum unpause")
	}
}

func TestSignerRotationTimelockInvalidatesRemovedApprovalsAndRender(cur realm, t *testing.T) {
	resetForTest()

	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 1000000)
	vaultID := CreateTreasury(
		cross(cur),
		"DAO Core Multi-Sig",
		defaultSignersSpec(),
		2,
		guardianAddr.String(),
		100,
		250000,
		15,
	)

	// Pending transfer approved by signer1 + signer3 (quorum 2/2 reached)
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 0)
	pendingID := ProposeTransfer(cross(cur), vaultID, recipientAddr.String(), 100000, "Pre-rotation transfer")

	testing.SetRealm(testing.NewUserRealm(signer3Addr))
	fundSend(signer3Addr, 0)
	ApproveTransfer(cross(cur), vaultID, pendingID)

	// Propose signer rotation: remove signer3, add signer4, keep threshold 2-of-3
	newSpec := signer1Addr.String() + ":Lead Treasurer," +
		signer2Addr.String() + ":Core Engineer," +
		signer4Addr.String() + ":Risk Officer"

	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 0)
	changeID := ProposeSignerChange(cross(cur), vaultID, newSpec, 2, "Rotate ops key to Risk Officer")

	// Signer2 approves rotation -> quorum reached, unlock at +15 blocks
	testing.SetRealm(testing.NewUserRealm(signer2Addr))
	fundSend(signer2Addr, 0)
	ApproveSignerChange(cross(cur), vaultID, changeID)

	// Premature ExecuteSignerChange must panic before timelock
	testing.SetRealm(testing.NewUserRealm(signer2Addr))
	fundSend(signer2Addr, 0)
	assertPanics(t, "premature ExecuteSignerChange", func() {
		ExecuteSignerChange(cross(cur), vaultID, changeID)
	})

	// Advance 15 blocks -> ExecuteSignerChange succeeds
	testing.SkipHeights(15)
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 0)
	ver := ExecuteSignerChange(cross(cur), vaultID, changeID)
	if ver != 2 {
		t.Fatalf("expected SignerVersion 2, got %d", ver)
	}

	// Removed signer3 can no longer execute or approve
	testing.SetRealm(testing.NewUserRealm(signer3Addr))
	fundSend(signer3Addr, 0)
	assertPanics(t, "removed signer ExecuteTransfer", func() {
		ExecuteTransfer(cross(cur), vaultID, pendingID)
	})

	// Because signer3 was removed, pendingID now has only 1 active approval (signer1) -> signer1 cannot execute alone!
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 0)
	assertPanics(t, "execute after removed signer invalidated quorum", func() {
		ExecuteTransfer(cross(cur), vaultID, pendingID)
	})

	// New signer4 approves pendingID -> quorum 2/2 restored -> executes cleanly!
	testing.SetRealm(testing.NewUserRealm(signer4Addr))
	fundSend(signer4Addr, 0)
	ApproveTransfer(cross(cur), vaultID, pendingID)

	testing.SetRealm(testing.NewUserRealm(signer4Addr))
	fundSend(signer4Addr, 0)
	ExecuteTransfer(cross(cur), vaultID, pendingID)

	// Verify Render routes and JSON getters
	homeMd := Render("")
	if !strings.Contains(homeMd, "SafeTreasury") || !strings.Contains(homeMd, "DAO Core Multi-Sig") {
		t.Fatalf("Render('') missing expected overview: %s", homeMd)
	}
	vaultMd := Render("vault/1")
	if !strings.Contains(vaultMd, "Signer Set `v2`") || !strings.Contains(vaultMd, "FAST_TRACK") {
		t.Fatalf("Render('vault/1') missing expected details: %s", vaultMd)
	}
	if !strings.Contains(Render("audit"), "SIGNER_SET_ROTATED") {
		t.Fatalf("Render('audit') missing SIGNER_SET_ROTATED")
	}
	if !strings.Contains(Render("safety"), "assertVaultConservation") {
		t.Fatalf("Render('safety') missing assertVaultConservation")
	}
	if !strings.Contains(Render("vault/999"), "404") {
		t.Fatalf("Render('vault/999') expected 404")
	}
	vJSON := GetVaultJSON(vaultID)
	if !strings.Contains(vJSON, `"conserved":true`) || !strings.Contains(vJSON, `"signerVersion":2`) {
		t.Fatalf("unexpected GetVaultJSON: %s", vJSON)
	}
	sJSON := GetStatsJSON()
	if !strings.Contains(sJSON, `"vaultCount":1`) || !strings.Contains(sJSON, `"conserved":true`) {
		t.Fatalf("unexpected GetStatsJSON: %s", sJSON)
	}
}

func TestValidationGuardsAndInsufficientBalance(cur realm, t *testing.T) {
	resetForTest()

	// Duplicate signer must panic
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 0)
	assertPanics(t, "duplicate signer in CreateTreasury", func() {
		CreateTreasury(cross(cur), "Dup Signers", signer1Addr.String()+","+signer1Addr.String(), 2, guardianAddr.String(), 50, 100000, 10)
	})

	// Threshold > signer count must panic
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 0)
	assertPanics(t, "threshold exceeds signer count", func() {
		CreateTreasury(cross(cur), "Bad Threshold", defaultSignersSpec(), 4, guardianAddr.String(), 50, 100000, 10)
	})

	// EpochBlocks < 10 must panic
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 0)
	assertPanics(t, "epochBlocks too small", func() {
		CreateTreasury(cross(cur), "Short Epoch", defaultSignersSpec(), 2, guardianAddr.String(), 5, 100000, 10)
	})

	// TimelockBlocks < 5 must panic
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 0)
	assertPanics(t, "timelockBlocks too small", func() {
		CreateTreasury(cross(cur), "Short Timelock", defaultSignersSpec(), 2, guardianAddr.String(), 50, 100000, 2)
	})

	// Valid treasury with 100,000 ugnot balance; proposal for 500,000 fails at execution
	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 100000)
	vaultID := CreateTreasury(cross(cur), "Bounded Vault", defaultSignersSpec(), 2, guardianAddr.String(), 50, 600000, 10)

	testing.SetRealm(testing.NewUserRealm(signer1Addr))
	fundSend(signer1Addr, 0)
	bigID := ProposeTransfer(cross(cur), vaultID, recipientAddr.String(), 500000, "Overdraft attempt")

	testing.SetRealm(testing.NewUserRealm(signer2Addr))
	fundSend(signer2Addr, 0)
	ApproveTransfer(cross(cur), vaultID, bigID)

	testing.SetRealm(testing.NewUserRealm(signer2Addr))
	fundSend(signer2Addr, 0)
	assertPanics(t, "insufficient treasury balance", func() {
		ExecuteTransfer(cross(cur), vaultID, bigID)
	})

	// Verify runtime height advances cleanly and stats match
	if runtime.ChainHeight() < 0 {
		t.Fatalf("invalid chain height")
	}
}
