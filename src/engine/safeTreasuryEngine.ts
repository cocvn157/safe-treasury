import { isValidGnoAddress } from './bech32';
import { sha256Hex } from './sha256';

export const DENOM_UGNOT = 'ugnot';
export const MIN_SIGNERS = 2;
export const MAX_SIGNERS = 11;
export const MIN_EPOCH_BLOCKS = 10;
export const MIN_TIMELOCK_BLOCKS = 5;
export const MAX_TITLE_LEN = 96;
export const MAX_LABEL_LEN = 40;
export const MAX_MEMO_LEN = 160;
export const GENESIS_DIGEST = '0000000000000000000000000000000000000000000000000000000000000000';

export const DEMO_ACTORS = {
  signer1: { address: 'g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5', label: 'Lead Treasurer', role: 'Signer #1' },
  signer2: { address: 'g1ecely4gjy0yl6s9kt409ll330q9hk2lj9ls3ec', label: 'Core Engineer', role: 'Signer #2' },
  signer3: { address: 'g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4', label: 'Operations Lead', role: 'Signer #3' },
  signer4: { address: 'g1wymu47drhr0kuq2098m792lytgtj2nyx77yrsm', label: 'Risk Officer', role: 'Signer #4' },
  guardian: { address: 'g10p5yt46ypn5wey48zqevauwjlyaghh5vtdz7yg', label: 'Security Guardian', role: 'Guardian' },
  recipient1: { address: 'g1us8428u2a5satrlxzagqqa5m6vmuze025anjlj', label: 'RPC Node Operator', role: 'Beneficiary' },
  recipient2: { address: 'g19su5v5mqd4ag099p46au340zal7qj93rqnn9he', label: 'Core Audit Guild', role: 'Beneficiary' },
  recipient3: { address: 'g1290xk7y9j206ewwx60swm7s8zssjuw6gnqcu6z', label: 'ZK Grants Pool', role: 'Beneficiary' },
} as const;

export interface Signer {
  address: string;
  label: string;
}

export type TransferStatus = 'PENDING' | 'EXECUTED' | 'CANCELLED';
export type ExecutionMode = '' | 'FAST_TRACK' | 'TIMELOCKED';

export interface TransferProposal {
  id: number;
  vaultId: number;
  proposer: string;
  recipient: string;
  amountUgnot: number;
  memo: string;
  createdHeight: number;
  approvals: string[];
  quorumReachedHeight: number;
  unlockHeight: number;
  status: TransferStatus;
  executedHeight: number;
  executedMode: ExecutionMode;
  cancelledBy: string;
  cancelledHeight: number;
  receiptDigest: string;
}

export interface SignerChangeProposal {
  id: number;
  vaultId: number;
  proposer: string;
  newSigners: Signer[];
  newThreshold: number;
  memo: string;
  createdHeight: number;
  approvals: string[];
  quorumReachedHeight: number;
  unlockHeight: number;
  status: 'PENDING' | 'EXECUTED';
  executedHeight: number;
}

export interface AuditEntry {
  seq: number;
  height: number;
  action: string;
  vaultId: number;
  proposalId: number;
  actor: string;
  amountUgnot: number;
  note: string;
  prevDigest: string;
  digest: string;
}

export interface TreasuryVault {
  id: number;
  title: string;
  creator: string;
  signers: Signer[];
  threshold: number;
  signerVersion: number;
  guardian: string;
  paused: boolean;
  pauseReason: string;
  pausedAtHeight: number;
  unpauseApprovals: string[];
  epochBlocks: number;
  epochCapUgnot: number;
  epochIndex: number;
  epochStartHeight: number;
  epochSpentUgnot: number;
  timelockBlocks: number;
  createdHeight: number;
  vaultBalanceUgnot: number;
  totalDepositedUgnot: number;
  totalClaimableUgnot: number;
  totalClaimedUgnot: number;
  fastTrackCount: number;
  timelockedCount: number;
  depositCount: number;
  latestReceiptDigest: string;
  beneficiaries: string[];
  transfers: TransferProposal[];
  signerChanges: SignerChangeProposal[];
}

export interface EpochSnapshot {
  epochIndex: number;
  epochStartHeight: number;
  epochEndHeight: number;
  epochBlocks: number;
  blocksElapsed: number;
  blocksRemaining: number;
  epochCapUgnot: number;
  epochSpentUgnot: number;
  epochRemainingUgnot: number;
}

export interface TreasuryStats {
  chainId: string;
  blockHeight: number;
  vaultCount: number;
  transferCount: number;
  signerChangeCount: number;
  auditCount: number;
  totalDepositedUgnot: number;
  totalBalanceUgnot: number;
  totalClaimableUgnot: number;
  totalClaimedUgnot: number;
  conserved: boolean;
  latestAuditDigest: string;
}

export interface SafetyVectorResult {
  id: string;
  title: string;
  threat: string;
  expectedDefense: string;
  passed: boolean;
  actualOutcome: string;
  invariantNote: string;
}

function requireCond(cond: boolean, msg: string): void {
  if (!cond) {
    throw new Error(msg);
  }
}

function safeAdd(a: number, b: number): number {
  if (!Number.isSafeInteger(a) || !Number.isSafeInteger(b) || a < 0 || b < 0) {
    throw new Error('negative ugnot amount not permitted');
  }
  const sum = a + b;
  if (!Number.isSafeInteger(sum)) {
    throw new Error('int64 overflow in treasury accounting');
  }
  return sum;
}

function safeSub(a: number, b: number): number {
  if (!Number.isSafeInteger(a) || !Number.isSafeInteger(b) || b < 0 || a < b) {
    throw new Error('int64 underflow in treasury accounting');
  }
  return a - b;
}

function safeMul(a: number, b: number): number {
  if (!Number.isSafeInteger(a) || !Number.isSafeInteger(b) || a < 0 || b < 0) {
    throw new Error('negative integer multiplication not permitted');
  }
  const prod = a * b;
  if (!Number.isSafeInteger(prod)) {
    throw new Error('int64 overflow in multiplication');
  }
  return prod;
}

export function shortAddr(addr: string): string {
  if (addr.length <= 14) return addr;
  return `${addr.slice(0, 8)}...${addr.slice(-4)}`;
}

export function shortDigest(digest: string): string {
  if (digest.length <= 12) return digest;
  return digest.slice(0, 12);
}

export function formatUgnot(ugnot: number): string {
  return `${ugnot.toLocaleString('en-US')} ugnot`;
}

export function formatGnotShort(ugnot: number): string {
  const whole = Math.floor(ugnot / 1_000_000);
  const frac = Math.abs(ugnot % 1_000_000)
    .toString()
    .padStart(6, '0')
    .replace(/0+$/, '');
  return frac ? `${whole.toLocaleString('en-US')}.${frac} GNOT` : `${whole.toLocaleString('en-US')} GNOT`;
}

export function parseSignersSpec(spec: string): Signer[] {
  const trimmed = spec.trim();
  requireCond(trimmed.length > 0, 'signersSpec cannot be empty');
  const rawParts = trimmed.split(',');
  requireCond(
    rawParts.length >= MIN_SIGNERS && rawParts.length <= MAX_SIGNERS,
    'signer count must be between 2 and 11',
  );

  const seen = new Set<string>();
  const signers: Signer[] = [];
  rawParts.forEach((raw, idx) => {
    const entry = raw.trim();
    requireCond(entry.length > 0, 'empty signer entry');
    const colonIdx = entry.indexOf(':');
    let addrStr = entry;
    let label = `Signer ${idx + 1}`;
    if (colonIdx >= 0) {
      addrStr = entry.slice(0, colonIdx).trim();
      const parsedLabel = entry.slice(colonIdx + 1).trim();
      if (parsedLabel) label = parsedLabel;
    }
    requireCond(label.length <= MAX_LABEL_LEN, 'signer label exceeds 40 chars');
    requireCond(isValidGnoAddress(addrStr), `invalid Gno signer address: ${addrStr}`);
    requireCond(!seen.has(addrStr), `duplicate signer address: ${addrStr}`);
    seen.add(addrStr);
    signers.push({ address: addrStr, label });
  });
  return signers;
}

export class SafeTreasuryEngine {
  private chainId: string;
  private blockHeight: number;
  private vaults = new Map<number, TreasuryVault>();
  private claimable = new Map<string, number>();
  private claimed = new Map<string, number>();
  private audits: AuditEntry[] = [];
  private nextVaultSeq = 0;
  private nextProposalSeq = 0;
  private nextSignerChangeSeq = 0;
  private nextAuditSeq = 0;
  private latestAuditDigest = GENESIS_DIGEST;
  private totalDepositedUgnot = 0;
  private totalVaultBalanceUgnot = 0;
  private totalClaimableUgnot = 0;
  private totalClaimedUgnot = 0;
  private totalTransferCount = 0;
  private totalSignerChangeCount = 0;

  constructor(chainId = 'onyx-1', initialHeight = 1200) {
    this.chainId = chainId;
    this.blockHeight = initialHeight;
  }

  public getChainId(): string {
    return this.chainId;
  }

  public getBlockHeight(): number {
    return this.blockHeight;
  }

  public skipHeights(blocks: number): number {
    requireCond(Number.isSafeInteger(blocks) && blocks > 0, 'blocks must be positive integer');
    this.blockHeight = safeAdd(this.blockHeight, blocks);
    return this.blockHeight;
  }

  public listVaults(): TreasuryVault[] {
    return Array.from(this.vaults.values()).sort((a, b) => a.id - b.id);
  }

  public getVault(vaultId: number): TreasuryVault {
    const v = this.vaults.get(vaultId);
    requireCond(Boolean(v), 'treasury vault not found');
    return v!;
  }

  public getAudits(): AuditEntry[] {
    return [...this.audits].reverse();
  }

  public createTreasury(
    caller: string,
    title: string,
    signersSpec: string,
    threshold: number,
    guardianStr: string,
    epochBlocks: number,
    epochCapUgnot: number,
    timelockBlocks: number,
    initialDepositUgnot = 0,
  ): number {
    requireCond(isValidGnoAddress(caller), 'invalid creator address');
    const cleanTitle = title.trim();
    requireCond(cleanTitle.length >= 3 && cleanTitle.length <= MAX_TITLE_LEN, 'title must be 3..96 chars');

    const signers = parseSignersSpec(signersSpec);
    requireCond(
      Number.isSafeInteger(threshold) && threshold >= 1 && threshold <= signers.length,
      'threshold must be between 1 and signer count',
    );

    const guardian = guardianStr.trim();
    requireCond(isValidGnoAddress(guardian), 'valid guardian address is required');

    requireCond(Number.isSafeInteger(epochBlocks) && epochBlocks >= MIN_EPOCH_BLOCKS, 'epochBlocks must be at least 10');
    requireCond(Number.isSafeInteger(epochCapUgnot) && epochCapUgnot > 0, 'epochCapUgnot must be positive');
    requireCond(
      Number.isSafeInteger(timelockBlocks) && timelockBlocks >= MIN_TIMELOCK_BLOCKS,
      'timelockBlocks must be at least 5',
    );
    requireCond(
      Number.isSafeInteger(initialDepositUgnot) && initialDepositUgnot >= 0,
      'initial deposit cannot be negative',
    );

    this.nextVaultSeq += 1;
    const vaultId = this.nextVaultSeq;

    const v: TreasuryVault = {
      id: vaultId,
      title: cleanTitle,
      creator: caller,
      signers,
      threshold,
      signerVersion: 1,
      guardian,
      paused: false,
      pauseReason: '',
      pausedAtHeight: 0,
      unpauseApprovals: [],
      epochBlocks,
      epochCapUgnot,
      epochIndex: 0,
      epochStartHeight: this.blockHeight,
      epochSpentUgnot: 0,
      timelockBlocks,
      createdHeight: this.blockHeight,
      vaultBalanceUgnot: initialDepositUgnot,
      totalDepositedUgnot: initialDepositUgnot,
      totalClaimableUgnot: 0,
      totalClaimedUgnot: 0,
      fastTrackCount: 0,
      timelockedCount: 0,
      depositCount: 0,
      latestReceiptDigest: GENESIS_DIGEST,
      beneficiaries: [],
      transfers: [],
      signerChanges: [],
    };

    if (initialDepositUgnot > 0) {
      v.depositCount = 1;
      this.totalDepositedUgnot = safeAdd(this.totalDepositedUgnot, initialDepositUgnot);
      this.totalVaultBalanceUgnot = safeAdd(this.totalVaultBalanceUgnot, initialDepositUgnot);
      v.latestReceiptDigest = this.computeReceiptDigest(
        v.latestReceiptDigest,
        'DEPOSIT',
        vaultId,
        0,
        this.blockHeight,
        caller,
        initialDepositUgnot,
        'Initial treasury funding',
      );
    }

    this.vaults.set(vaultId, v);
    this.assertVaultConservation(v);
    this.assertGlobalConservation();

    this.appendAudit(
      'TREASURY_CREATED',
      vaultId,
      0,
      caller,
      initialDepositUgnot,
      `${threshold}-of-${signers.length} cap=${epochCapUgnot}/${epochBlocks}blk timelock=${timelockBlocks}blk guardian=${shortAddr(guardian)}`,
    );
    return vaultId;
  }

  public deposit(caller: string, vaultId: number, amountUgnot: number, memo: string): string {
    requireCond(isValidGnoAddress(caller), 'invalid depositor address');
    requireCond(Number.isSafeInteger(amountUgnot) && amountUgnot > 0, 'must attach positive ugnot to Deposit');

    const cleanMemo = memo.trim() || 'Treasury deposit';
    requireCond(cleanMemo.length <= MAX_MEMO_LEN, 'memo exceeds 160 chars');

    const v = this.getVault(vaultId);
    v.vaultBalanceUgnot = safeAdd(v.vaultBalanceUgnot, amountUgnot);
    v.totalDepositedUgnot = safeAdd(v.totalDepositedUgnot, amountUgnot);
    v.depositCount += 1;

    this.totalDepositedUgnot = safeAdd(this.totalDepositedUgnot, amountUgnot);
    this.totalVaultBalanceUgnot = safeAdd(this.totalVaultBalanceUgnot, amountUgnot);

    this.assertVaultConservation(v);
    this.assertGlobalConservation();

    const digest = this.computeReceiptDigest(
      v.latestReceiptDigest,
      'DEPOSIT',
      vaultId,
      v.depositCount,
      this.blockHeight,
      caller,
      amountUgnot,
      cleanMemo,
    );
    v.latestReceiptDigest = digest;

    this.appendAudit('TREASURY_DEPOSITED', vaultId, 0, caller, amountUgnot, cleanMemo);
    return digest;
  }

  public proposeTransfer(
    caller: string,
    vaultId: number,
    recipientStr: string,
    amountUgnot: number,
    memo: string,
  ): number {
    const v = this.getVault(vaultId);
    requireCond(this.isSigner(v, caller), 'only active signer can propose transfer');

    const recipient = recipientStr.trim();
    requireCond(isValidGnoAddress(recipient), 'valid recipient address is required');
    requireCond(Number.isSafeInteger(amountUgnot) && amountUgnot > 0, 'transfer amount must be positive');

    const cleanMemo = memo.trim();
    requireCond(cleanMemo.length >= 2 && cleanMemo.length <= MAX_MEMO_LEN, 'memo must be 2..160 chars');

    this.nextProposalSeq += 1;
    const proposalId = this.nextProposalSeq;

    const p: TransferProposal = {
      id: proposalId,
      vaultId,
      proposer: caller,
      recipient,
      amountUgnot,
      memo: cleanMemo,
      createdHeight: this.blockHeight,
      approvals: [caller],
      quorumReachedHeight: 0,
      unlockHeight: 0,
      status: 'PENDING',
      executedHeight: 0,
      executedMode: '',
      cancelledBy: '',
      cancelledHeight: 0,
      receiptDigest: '',
    };

    if (this.activeAddrCount(v, p.approvals) >= v.threshold) {
      p.quorumReachedHeight = this.blockHeight;
      p.unlockHeight = safeAdd(this.blockHeight, v.timelockBlocks);
    }

    v.transfers.push(p);
    this.totalTransferCount += 1;

    this.appendAudit(
      'TRANSFER_PROPOSED',
      vaultId,
      proposalId,
      caller,
      amountUgnot,
      `to=${shortAddr(recipient)} ${cleanMemo}`,
    );
    return proposalId;
  }

  public approveTransfer(caller: string, vaultId: number, proposalId: number): number {
    const v = this.getVault(vaultId);
    requireCond(this.isSigner(v, caller), 'only active signer can approve transfer');

    const p = this.mustGetTransfer(v, proposalId);
    requireCond(p.status === 'PENDING', 'transfer proposal is not pending');
    requireCond(!p.approvals.includes(caller), 'signer already approved this proposal');

    p.approvals.push(caller);
    const count = this.activeAddrCount(v, p.approvals);
    if (count >= v.threshold && p.quorumReachedHeight === 0) {
      p.quorumReachedHeight = this.blockHeight;
      p.unlockHeight = safeAdd(this.blockHeight, v.timelockBlocks);
    }

    this.appendAudit(
      'TRANSFER_APPROVED',
      vaultId,
      proposalId,
      caller,
      p.amountUgnot,
      `approvals=${count}/${v.threshold} unlock=#${p.unlockHeight}`,
    );
    return count;
  }

  public revokeApproval(caller: string, vaultId: number, proposalId: number): number {
    const v = this.getVault(vaultId);
    requireCond(this.isSigner(v, caller), 'only active signer can revoke approval');

    const p = this.mustGetTransfer(v, proposalId);
    requireCond(p.status === 'PENDING', 'transfer proposal is not pending');
    requireCond(p.approvals.includes(caller), 'signer has not approved this proposal');

    p.approvals = p.approvals.filter((a) => a !== caller);
    const count = this.activeAddrCount(v, p.approvals);
    if (count < v.threshold) {
      p.quorumReachedHeight = 0;
      p.unlockHeight = 0;
    }

    this.appendAudit(
      'APPROVAL_REVOKED',
      vaultId,
      proposalId,
      caller,
      p.amountUgnot,
      `approvals=${count}/${v.threshold}`,
    );
    return count;
  }

  public executeTransfer(caller: string, vaultId: number, proposalId: number): string {
    const v = this.getVault(vaultId);
    requireCond(this.isSigner(v, caller), 'only active signer can execute transfer');
    requireCond(!v.paused, 'treasury is paused by guardian');

    const p = this.mustGetTransfer(v, proposalId);
    requireCond(p.status === 'PENDING', 'transfer proposal is not pending');
    requireCond(this.activeAddrCount(v, p.approvals) >= v.threshold, 'quorum threshold not met');
    requireCond(v.vaultBalanceUgnot >= p.amountUgnot, 'insufficient treasury balance');

    this.syncEpoch(v, this.blockHeight);
    const remainingCap = safeSub(v.epochCapUgnot, v.epochSpentUgnot);

    let execMode: ExecutionMode;
    if (p.amountUgnot <= remainingCap) {
      execMode = 'FAST_TRACK';
      v.epochSpentUgnot = safeAdd(v.epochSpentUgnot, p.amountUgnot);
      v.fastTrackCount += 1;
    } else {
      requireCond(p.quorumReachedHeight > 0, 'quorum timestamp missing');
      const unlockAt = safeAdd(p.quorumReachedHeight, v.timelockBlocks);
      requireCond(this.blockHeight >= unlockAt, 'timelock delay not elapsed for over-cap transfer');
      execMode = 'TIMELOCKED';
      v.epochSpentUgnot = v.epochCapUgnot;
      v.timelockedCount += 1;
    }

    p.status = 'EXECUTED';
    p.executedHeight = this.blockHeight;
    p.executedMode = execMode;

    v.vaultBalanceUgnot = safeSub(v.vaultBalanceUgnot, p.amountUgnot);
    this.totalVaultBalanceUgnot = safeSub(this.totalVaultBalanceUgnot, p.amountUgnot);
    this.addClaimable(v, p.recipient, p.amountUgnot);

    this.assertVaultConservation(v);
    this.assertGlobalConservation();

    const digest = this.computeReceiptDigest(
      v.latestReceiptDigest,
      `EXECUTE_${execMode}`,
      vaultId,
      proposalId,
      this.blockHeight,
      p.recipient,
      p.amountUgnot,
      p.memo,
    );
    p.receiptDigest = digest;
    v.latestReceiptDigest = digest;

    this.appendAudit(
      'TRANSFER_EXECUTED',
      vaultId,
      proposalId,
      caller,
      p.amountUgnot,
      `mode=${execMode} to=${shortAddr(p.recipient)} receipt=${shortDigest(digest)}`,
    );
    return digest;
  }

  public cancelTransfer(caller: string, vaultId: number, proposalId: number): void {
    const v = this.getVault(vaultId);
    const p = this.mustGetTransfer(v, proposalId);
    requireCond(p.status === 'PENDING', 'transfer proposal is not pending');

    const isProposer = caller === p.proposer && this.isSigner(v, caller);
    const isGuardian = caller === v.guardian;
    requireCond(isProposer || isGuardian, 'only proposer or guardian can cancel pending transfer');

    p.status = 'CANCELLED';
    p.cancelledBy = caller;
    p.cancelledHeight = this.blockHeight;

    this.appendAudit('TRANSFER_CANCELLED', vaultId, proposalId, caller, p.amountUgnot, `to=${shortAddr(p.recipient)}`);
  }

  public proposeSignerChange(
    caller: string,
    vaultId: number,
    newSignersSpec: string,
    newThreshold: number,
    memo: string,
  ): number {
    const v = this.getVault(vaultId);
    requireCond(this.isSigner(v, caller), 'only active signer can propose signer rotation');

    const newSigners = parseSignersSpec(newSignersSpec);
    requireCond(
      Number.isSafeInteger(newThreshold) && newThreshold >= 1 && newThreshold <= newSigners.length,
      'newThreshold must be between 1 and new signer count',
    );

    const cleanMemo = memo.trim();
    requireCond(cleanMemo.length >= 2 && cleanMemo.length <= MAX_MEMO_LEN, 'memo must be 2..160 chars');

    this.nextSignerChangeSeq += 1;
    const changeId = this.nextSignerChangeSeq;

    const sc: SignerChangeProposal = {
      id: changeId,
      vaultId,
      proposer: caller,
      newSigners,
      newThreshold,
      memo: cleanMemo,
      createdHeight: this.blockHeight,
      approvals: [caller],
      quorumReachedHeight: 0,
      unlockHeight: 0,
      status: 'PENDING',
      executedHeight: 0,
    };

    if (this.activeAddrCount(v, sc.approvals) >= v.threshold) {
      sc.quorumReachedHeight = this.blockHeight;
      sc.unlockHeight = safeAdd(this.blockHeight, v.timelockBlocks);
    }

    v.signerChanges.push(sc);
    this.totalSignerChangeCount += 1;

    this.appendAudit(
      'SIGNER_CHANGE_PROPOSED',
      vaultId,
      changeId,
      caller,
      0,
      `new=${newThreshold}-of-${newSigners.length} ${cleanMemo}`,
    );
    return changeId;
  }

  public approveSignerChange(caller: string, vaultId: number, changeId: number): number {
    const v = this.getVault(vaultId);
    requireCond(this.isSigner(v, caller), 'only active signer can approve signer rotation');

    const sc = this.mustGetSignerChange(v, changeId);
    requireCond(sc.status === 'PENDING', 'signer change proposal is not pending');
    requireCond(!sc.approvals.includes(caller), 'signer already approved this rotation');

    sc.approvals.push(caller);
    const count = this.activeAddrCount(v, sc.approvals);
    if (count >= v.threshold && sc.quorumReachedHeight === 0) {
      sc.quorumReachedHeight = this.blockHeight;
      sc.unlockHeight = safeAdd(this.blockHeight, v.timelockBlocks);
    }

    this.appendAudit(
      'SIGNER_CHANGE_APPROVED',
      vaultId,
      changeId,
      caller,
      0,
      `approvals=${count}/${v.threshold} unlock=#${sc.unlockHeight}`,
    );
    return count;
  }

  public executeSignerChange(caller: string, vaultId: number, changeId: number): number {
    const v = this.getVault(vaultId);
    requireCond(this.isSigner(v, caller), 'only active signer can execute signer rotation');
    requireCond(!v.paused, 'treasury is paused by guardian');

    const sc = this.mustGetSignerChange(v, changeId);
    requireCond(sc.status === 'PENDING', 'signer change proposal is not pending');
    requireCond(this.activeAddrCount(v, sc.approvals) >= v.threshold, 'signer rotation quorum not met');
    requireCond(
      sc.quorumReachedHeight > 0 && this.blockHeight >= sc.unlockHeight,
      'signer rotation timelock not elapsed',
    );

    v.signers = sc.newSigners.map((s) => ({ ...s }));
    v.threshold = sc.newThreshold;
    v.signerVersion += 1;
    v.unpauseApprovals = [];
    sc.status = 'EXECUTED';
    sc.executedHeight = this.blockHeight;

    for (const p of v.transfers) {
      if (p.status !== 'PENDING') continue;
      const cnt = this.activeAddrCount(v, p.approvals);
      if (cnt < v.threshold) {
        p.quorumReachedHeight = 0;
        p.unlockHeight = 0;
      } else if (p.quorumReachedHeight === 0) {
        p.quorumReachedHeight = this.blockHeight;
        p.unlockHeight = safeAdd(this.blockHeight, v.timelockBlocks);
      }
    }

    this.appendAudit(
      'SIGNER_SET_ROTATED',
      vaultId,
      changeId,
      caller,
      0,
      `v${v.signerVersion} ${v.threshold}-of-${v.signers.length}`,
    );
    return v.signerVersion;
  }

  public guardianPause(caller: string, vaultId: number, reason: string): void {
    const v = this.getVault(vaultId);
    requireCond(caller === v.guardian, 'only designated guardian can pause treasury');
    requireCond(!v.paused, 'treasury is already paused');

    const cleanReason = reason.trim();
    requireCond(cleanReason.length >= 3 && cleanReason.length <= MAX_MEMO_LEN, 'pause reason must be 3..160 chars');

    v.paused = true;
    v.pauseReason = cleanReason;
    v.pausedAtHeight = this.blockHeight;
    v.unpauseApprovals = [];

    this.appendAudit('GUARDIAN_PAUSED', vaultId, 0, caller, 0, cleanReason);
  }

  public quorumUnpause(caller: string, vaultId: number): boolean {
    const v = this.getVault(vaultId);
    requireCond(this.isSigner(v, caller), 'only active signer can vote to unpause treasury');
    requireCond(v.paused, 'treasury is not paused');
    requireCond(!v.unpauseApprovals.includes(caller), 'signer already approved unpause');

    v.unpauseApprovals.push(caller);
    const count = this.activeAddrCount(v, v.unpauseApprovals);
    if (count >= v.threshold) {
      v.paused = false;
      v.pauseReason = '';
      v.pausedAtHeight = 0;
      v.unpauseApprovals = [];
      this.appendAudit('QUORUM_UNPAUSED', vaultId, 0, caller, 0, `quorum=${count}/${v.threshold}`);
      return true;
    }

    this.appendAudit('UNPAUSE_APPROVED', vaultId, 0, caller, 0, `approvals=${count}/${v.threshold}`);
    return false;
  }

  public claim(caller: string, vaultId: number): number {
    requireCond(isValidGnoAddress(caller), 'invalid caller address');
    const v = this.getVault(vaultId);
    const key = this.ledgerKey(vaultId, caller);
    const amount = this.claimable.get(key) ?? 0;
    requireCond(amount > 0, 'no claimable disbursement available for caller');

    this.claimable.set(key, 0);
    const prevClaimed = this.claimed.get(key) ?? 0;
    this.claimed.set(key, safeAdd(prevClaimed, amount));

    v.totalClaimableUgnot = safeSub(v.totalClaimableUgnot, amount);
    v.totalClaimedUgnot = safeAdd(v.totalClaimedUgnot, amount);
    this.totalClaimableUgnot = safeSub(this.totalClaimableUgnot, amount);
    this.totalClaimedUgnot = safeAdd(this.totalClaimedUgnot, amount);

    this.assertVaultConservation(v);
    this.assertGlobalConservation();

    this.appendAudit('DISBURSEMENT_CLAIMED', vaultId, 0, caller, amount, v.title);
    return amount;
  }

  public getClaimable(vaultId: number, addr: string): number {
    const trimmed = addr.trim();
    if (!isValidGnoAddress(trimmed)) return 0;
    return this.claimable.get(this.ledgerKey(vaultId, trimmed)) ?? 0;
  }

  public getClaimed(vaultId: number, addr: string): number {
    const trimmed = addr.trim();
    if (!isValidGnoAddress(trimmed)) return 0;
    return this.claimed.get(this.ledgerKey(vaultId, trimmed)) ?? 0;
  }

  public getEpochSnapshot(vaultId: number): EpochSnapshot {
    const v = this.getVault(vaultId);
    const [epochIndex, epochStartHeight, epochSpentUgnot] = this.previewEpoch(v, this.blockHeight);
    const epochEndHeight = safeAdd(epochStartHeight, v.epochBlocks);
    const blocksElapsed = Math.max(0, this.blockHeight - epochStartHeight);
    const blocksRemaining = Math.max(0, epochEndHeight - this.blockHeight);
    return {
      epochIndex,
      epochStartHeight,
      epochEndHeight,
      epochBlocks: v.epochBlocks,
      blocksElapsed,
      blocksRemaining,
      epochCapUgnot: v.epochCapUgnot,
      epochSpentUgnot,
      epochRemainingUgnot: safeSub(v.epochCapUgnot, epochSpentUgnot),
    };
  }

  public getEpochRemaining(vaultId: number): number {
    return this.getEpochSnapshot(vaultId).epochRemainingUgnot;
  }

  public getActiveApprovalCount(vaultId: number, approvals: string[]): number {
    return this.activeAddrCount(this.getVault(vaultId), approvals);
  }

  public getStats(): TreasuryStats {
    const conserved =
      safeAdd(safeAdd(this.totalVaultBalanceUgnot, this.totalClaimableUgnot), this.totalClaimedUgnot) ===
      this.totalDepositedUgnot;
    return {
      chainId: this.chainId,
      blockHeight: this.blockHeight,
      vaultCount: this.vaults.size,
      transferCount: this.totalTransferCount,
      signerChangeCount: this.totalSignerChangeCount,
      auditCount: this.audits.length,
      totalDepositedUgnot: this.totalDepositedUgnot,
      totalBalanceUgnot: this.totalVaultBalanceUgnot,
      totalClaimableUgnot: this.totalClaimableUgnot,
      totalClaimedUgnot: this.totalClaimedUgnot,
      conserved,
      latestAuditDigest: this.latestAuditDigest,
    };
  }

  public getStatsJSON(): string {
    return JSON.stringify(this.getStats());
  }

  public getVaultJSON(vaultId: number): string {
    const v = this.getVault(vaultId);
    const ep = this.getEpochSnapshot(vaultId);
    const conserved =
      safeAdd(safeAdd(v.vaultBalanceUgnot, v.totalClaimableUgnot), v.totalClaimedUgnot) === v.totalDepositedUgnot;
    return JSON.stringify({
      id: v.id,
      title: v.title,
      threshold: v.threshold,
      signerCount: v.signers.length,
      signerVersion: v.signerVersion,
      guardian: v.guardian,
      paused: v.paused,
      epochIndex: ep.epochIndex,
      epochStartHeight: ep.epochStartHeight,
      epochBlocks: v.epochBlocks,
      epochCapUgnot: v.epochCapUgnot,
      epochSpentUgnot: ep.epochSpentUgnot,
      epochRemainingUgnot: ep.epochRemainingUgnot,
      timelockBlocks: v.timelockBlocks,
      vaultBalanceUgnot: v.vaultBalanceUgnot,
      totalDepositedUgnot: v.totalDepositedUgnot,
      totalClaimableUgnot: v.totalClaimableUgnot,
      totalClaimedUgnot: v.totalClaimedUgnot,
      fastTrackCount: v.fastTrackCount,
      timelockedCount: v.timelockedCount,
      conserved,
      latestReceiptDigest: v.latestReceiptDigest,
    });
  }

  public render(path: string): string {
    const clean = path.trim().replace(/^\/+|\/+$/g, '');
    if (!clean) return this.renderHome();

    const parts = clean.split('/');
    if (parts.length === 2 && parts[0] === 'vault') {
      const id = Number(parts[1]);
      if (!Number.isSafeInteger(id) || id <= 0) {
        return '# 404 — Invalid Treasury ID\n\nExpected `/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/safetreasury:vault/<id>`.';
      }
      return this.renderVault(id);
    }
    if (parts.length === 1 && parts[0] === 'audit') {
      return this.renderAudit();
    }
    if (parts.length === 1 && parts[0] === 'safety') {
      return this.renderSafety();
    }
    return '# 404 — Route Not Found\n\nAvailable routes: `/`, `vault/<id>`, `audit`, `safety`.';
  }

  private renderHome(): string {
    const lines: string[] = [
      '# SafeTreasury — M-of-N Threshold Multi-Sig Treasury & Rolling Epoch Timelock Realm',
      '',
      'Deterministic multi-signature custody on Gno.land combining M-of-N quorum approvals, rolling block-epoch fast-track spend caps, mandatory timelock queues for over-cap transfers, asymmetric Guardian emergency freeze with quorum unpause, timelocked signer rotation, and CEI pull-claim disbursements.',
      '',
      '| Treasury Metric | Value |',
      '|---|---|',
      `| Chain / Block Height | \`${this.chainId}\` @ \`#${this.blockHeight}\` |`,
      `| Active Treasuries / Transfers / Audits | \`${this.vaults.size}\` vaults · \`${this.totalTransferCount}\` proposals · \`${this.audits.length}\` audit entries |`,
      `| Total Deposited | \`${this.totalDepositedUgnot} ugnot\` |`,
      `| Vault Custody Balance | \`${this.totalVaultBalanceUgnot} ugnot\` |`,
      `| Settled Pull-Claim Pending | \`${this.totalClaimableUgnot} ugnot\` |`,
      `| Claimed Disbursements | \`${this.totalClaimedUgnot} ugnot\` |`,
      `| Conservation (\`Balance + Claimable + Claimed == Deposited\`) | \`${this.totalVaultBalanceUgnot} + ${this.totalClaimableUgnot} + ${this.totalClaimedUgnot} == ${this.totalDepositedUgnot} ugnot\` |`,
      `| Audit Chain Head | \`${shortDigest(this.latestAuditDigest)}\` |`,
      '',
      '## Navigation',
      '',
      '- [Hash-Chained Audit Ledger (:audit)](/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/safetreasury:audit)',
      '- [Security Invariants & Controls (:safety)](/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/safetreasury:safety)',
      '',
      '## Registered Treasuries',
      '',
    ];

    const vaults = this.listVaults().reverse();
    if (vaults.length === 0) {
      lines.push('_No treasuries registered yet. Call `CreateTreasury` to initialize an M-of-N vault._', '');
    } else {
      lines.push(
        '| Vault | Title | Quorum | Status | Epoch Cap Remaining | Custody Balance | Claimable | Detail |',
        '|---|---|---|---|---|---|---|---|',
      );
      for (const v of vaults) {
        const ep = this.getEpochSnapshot(v.id);
        const status = v.paused ? 'PAUSED' : 'ACTIVE';
        lines.push(
          `| #${v.id} | ${v.title} | \`${v.threshold}-of-${v.signers.length}\` (v${v.signerVersion}) | \`${status}\` | ${ep.epochRemainingUgnot} / ${v.epochCapUgnot} ugnot | ${v.vaultBalanceUgnot} ugnot | ${v.totalClaimableUgnot} ugnot | [Inspect](:vault/${v.id}) |`,
        );
      }
      lines.push('');
    }

    lines.push('## Recent Audit Events', '', this.renderAuditTable(6));
    return lines.join('\n');
  }

  private renderVault(id: number): string {
    const v = this.vaults.get(id);
    if (!v) {
      return `# 404 — Treasury #${id} Not Found\n\n[Back to SafeTreasury](:)`;
    }

    const ep = this.getEpochSnapshot(v.id);
    const statusText = v.paused
      ? `PAUSED (${v.pauseReason} · unpause votes ${this.activeAddrCount(v, v.unpauseApprovals)}/${v.threshold})`
      : 'ACTIVE';

    const lines: string[] = [
      `# Treasury #${v.id} — ${v.title}`,
      '',
      '| Policy Parameter | Value |',
      '|---|---|',
      `| Operational State | \`${statusText}\` |`,
      `| Quorum / Signer Epoch | \`${v.threshold}-of-${v.signers.length}\` · Signer Set \`v${v.signerVersion}\` |`,
      `| Security Guardian | \`${v.guardian}\` |`,
      `| Rolling Epoch Allowance | Epoch \`#${ep.epochIndex}\` · \`${ep.epochRemainingUgnot} / ${v.epochCapUgnot} ugnot\` remaining (resets at \`#${ep.epochEndHeight}\`, window \`${v.epochBlocks}\` blocks) |`,
      `| Over-Cap Timelock Delay | \`${v.timelockBlocks}\` blocks after quorum approval |`,
      `| Conservation (\`Balance + Claimable + Claimed == Deposited\`) | \`${v.vaultBalanceUgnot} + ${v.totalClaimableUgnot} + ${v.totalClaimedUgnot} == ${v.totalDepositedUgnot} ugnot\` |`,
      `| Executions (Fast-Track / Timelocked) | \`${v.fastTrackCount}\` fast-track · \`${v.timelockedCount}\` timelocked |`,
      `| Latest Receipt Digest | \`${shortDigest(v.latestReceiptDigest)}\` |`,
      '',
      '## Active Signer Set',
      '',
      '| Seat | Label | Address |',
      '|---|---|---|',
      ...v.signers.map((s, idx) => `| #${idx + 1} | ${s.label} | \`${s.address}\` |`),
      '',
      '## Transfer Queue & Execution Receipts',
      '',
    ];

    if (v.transfers.length === 0) {
      lines.push('_No transfer proposals submitted yet._', '');
    } else {
      lines.push(
        '| Proposal | Recipient | Amount | Approvals | Tier / Status | Unlock / Receipt |',
        '|---|---|---|---|---|---|',
      );
      for (let i = v.transfers.length - 1; i >= 0; i -= 1) {
        const p = v.transfers[i];
        const cnt = this.activeAddrCount(v, p.approvals);
        let tierCol: string = p.status;
        let metaCol = '-';
        if (p.status === 'PENDING') {
          tierCol = p.amountUgnot <= ep.epochRemainingUgnot ? 'PENDING · FAST_TRACK' : 'PENDING · TIMELOCKED';
          metaCol = p.unlockHeight > 0 ? `unlock \`#${p.unlockHeight}\`` : 'awaiting quorum';
        } else if (p.status === 'EXECUTED') {
          tierCol = `EXECUTED · ${p.executedMode}`;
          metaCol = `\`${shortDigest(p.receiptDigest)}\``;
        }
        lines.push(
          `| #${p.id} | \`${shortAddr(p.recipient)}\` | \`${p.amountUgnot} ugnot\` | \`${cnt}/${v.threshold}\` | \`${tierCol}\` | ${metaCol} |`,
        );
      }
      lines.push('');
    }

    lines.push('## Pull-Claim Disbursement Ledger', '');
    if (v.beneficiaries.length === 0) {
      lines.push('_No settled disbursements yet._', '');
    } else {
      lines.push('| Beneficiary | Claimable | Claimed |', '|---|---|---|');
      for (const b of v.beneficiaries) {
        lines.push(`| \`${b}\` | \`${this.getClaimable(v.id, b)} ugnot\` | \`${this.getClaimed(v.id, b)} ugnot\` |`);
      }
      lines.push('');
    }

    lines.push('[Back to SafeTreasury](:)');
    return lines.join('\n');
  }

  private renderAudit(): string {
    return [
      '# SafeTreasury — SHA-256 Hash-Chained Audit Ledger',
      '',
      `Chain head digest: \`${this.latestAuditDigest}\` (\`${this.audits.length}\` total entries)`,
      '',
      this.renderAuditTable(30),
      '',
      '[Back to SafeTreasury](:)',
    ].join('\n');
  }

  private renderAuditTable(limit: number): string {
    if (this.audits.length === 0) return '_No audit entries recorded yet._';
    const rows = [
      '| Seq | Block | Action | Vault | Actor | Amount | Digest | Note |',
      '|---|---|---|---|---|---|---|---|',
    ];
    const items = this.getAudits().slice(0, limit);
    for (const e of items) {
      rows.push(
        `| #${e.seq} | #${e.height} | \`${e.action}\` | #${e.vaultId} | \`${shortAddr(e.actor)}\` | \`${e.amountUgnot}\` | \`${shortDigest(e.digest)}\` | ${e.note} |`,
      );
    }
    return rows.join('\n');
  }

  private renderSafety(): string {
    return [
      '# SafeTreasury — Formal Safety Invariants & Controls',
      '',
      '1. **Strict Conservation Invariant (`assertVaultConservation` & `assertGlobalConservation`)**: Every deposit, execution, and claim asserts `VaultBalanceUgnot + TotalClaimableUgnot + TotalClaimedUgnot == TotalDepositedUgnot` using overflow-safe integer math (`safeAddInt64`, `safeSubInt64`).',
      '2. **Anti-Split Rolling Epoch Allowance (`syncEpoch`)**: Fast-track spend eligibility is re-evaluated at `ExecuteTransfer` against live remaining epoch allowance. Splitting an over-cap transfer into two concurrent proposals forces the excess proposal into the `TimelockBlocks` queue or the next rolling block epoch.',
      '3. **Asymmetric Guardian Circuit Breaker (`GuardianPause` / `QuorumUnpause`)**: The Guardian can freeze `ExecuteTransfer` and `ExecuteSignerChange` in a single block during key compromise, but unfreezing strictly requires `M-of-N` signer quorum. Already-executed pull-claim balances remain withdrawable via `Claim` even while paused.',
      '4. **Timelocked Signer Rotation (`ExecuteSignerChange`)**: Rotating signers or thresholds always enforces both `M-of-N` approval and `TimelockBlocks` delay, and immediately invalidates approvals from removed signers on all pending proposals.',
      '5. **Checks-Effects-Interactions Pull Claims (`Claim`)**: Enforces `cur.Previous().IsUserCall()` to prevent contract relay spoofing and zeroes claimable state before invoking `banker.SendCoins`.',
      '',
      '[Back to SafeTreasury](:)',
    ].join('\n');
  }

  private previewEpoch(v: TreasuryVault, height: number): [number, number, number] {
    if (height <= v.epochStartHeight) {
      return [v.epochIndex, v.epochStartHeight, v.epochSpentUgnot];
    }
    const elapsed = height - v.epochStartHeight;
    if (elapsed < v.epochBlocks) {
      return [v.epochIndex, v.epochStartHeight, v.epochSpentUgnot];
    }
    const passed = Math.floor(elapsed / v.epochBlocks);
    return [
      safeAdd(v.epochIndex, passed),
      safeAdd(v.epochStartHeight, safeMul(passed, v.epochBlocks)),
      0,
    ];
  }

  private syncEpoch(v: TreasuryVault, height: number): void {
    const [nextIdx, nextStart, nextSpent] = this.previewEpoch(v, height);
    v.epochIndex = nextIdx;
    v.epochStartHeight = nextStart;
    v.epochSpentUgnot = nextSpent;
  }

  private isSigner(v: TreasuryVault, addr: string): boolean {
    return v.signers.some((s) => s.address === addr);
  }

  private activeAddrCount(v: TreasuryVault, list: string[]): number {
    return list.filter((addr) => this.isSigner(v, addr)).length;
  }

  private mustGetTransfer(v: TreasuryVault, proposalId: number): TransferProposal {
    const p = v.transfers.find((t) => t.id === proposalId);
    requireCond(Boolean(p), 'transfer proposal not found');
    return p!;
  }

  private mustGetSignerChange(v: TreasuryVault, changeId: number): SignerChangeProposal {
    const sc = v.signerChanges.find((c) => c.id === changeId);
    requireCond(Boolean(sc), 'signer change proposal not found');
    return sc!;
  }

  private ledgerKey(vaultId: number, addr: string): string {
    return `${String(vaultId).padStart(20, '0')}:${addr}`;
  }

  private addClaimable(v: TreasuryVault, recipient: string, amount: number): void {
    const key = this.ledgerKey(v.id, recipient);
    const prev = this.claimable.get(key) ?? 0;
    this.claimable.set(key, safeAdd(prev, amount));
    v.totalClaimableUgnot = safeAdd(v.totalClaimableUgnot, amount);
    this.totalClaimableUgnot = safeAdd(this.totalClaimableUgnot, amount);
    if (!v.beneficiaries.includes(recipient)) {
      v.beneficiaries.push(recipient);
    }
  }

  private assertVaultConservation(v: TreasuryVault): void {
    const lhs = safeAdd(safeAdd(v.vaultBalanceUgnot, v.totalClaimableUgnot), v.totalClaimedUgnot);
    requireCond(lhs === v.totalDepositedUgnot, 'vault conservation invariant violated');
  }

  private assertGlobalConservation(): void {
    const lhs = safeAdd(safeAdd(this.totalVaultBalanceUgnot, this.totalClaimableUgnot), this.totalClaimedUgnot);
    requireCond(lhs === this.totalDepositedUgnot, 'global treasury conservation invariant violated');
  }

  private computeReceiptDigest(
    prev: string,
    kind: string,
    vaultId: number,
    refId: number,
    height: number,
    actor: string,
    amount: number,
    memo: string,
  ): string {
    return sha256Hex(
      `safetreasury:receipt:v1|${prev}|${kind}|${vaultId}|${refId}|${height}|${actor}|${amount}|${memo}`,
    );
  }

  private appendAudit(
    action: string,
    vaultId: number,
    proposalId: number,
    actor: string,
    amountUgnot: number,
    note: string,
  ): void {
    this.nextAuditSeq += 1;
    const seq = this.nextAuditSeq;
    const prev = this.latestAuditDigest;
    const digest = sha256Hex(
      `safetreasury:audit:v1|${prev}|${seq}|${this.blockHeight}|${action}|${vaultId}|${proposalId}|${actor}|${amountUgnot}|${note}`,
    );
    this.audits.push({
      seq,
      height: this.blockHeight,
      action,
      vaultId,
      proposalId,
      actor,
      amountUgnot,
      note,
      prevDigest: prev,
      digest,
    });
    this.latestAuditDigest = digest;
  }
}

export function createSeededSafeTreasury(): SafeTreasuryEngine {
  const engine = new SafeTreasuryEngine('onyx-1', 1200);

  const spec1 = [
    `${DEMO_ACTORS.signer1.address}:${DEMO_ACTORS.signer1.label}`,
    `${DEMO_ACTORS.signer2.address}:${DEMO_ACTORS.signer2.label}`,
    `${DEMO_ACTORS.signer3.address}:${DEMO_ACTORS.signer3.label}`,
  ].join(',');

  const v1 = engine.createTreasury(
    DEMO_ACTORS.signer1.address,
    'Gno Ecosystem Operations Treasury',
    spec1,
    2,
    DEMO_ACTORS.guardian.address,
    50,
    500_000,
    20,
    2_500_000,
  );

  // Settled fast-track transfer #1 (leaves 280,000 ugnot in Epoch #0 & 220,000 claimable)
  const p1 = engine.proposeTransfer(
    DEMO_ACTORS.signer1.address,
    v1,
    DEMO_ACTORS.recipient1.address,
    220_000,
    'Validator RPC archive cluster Q4 invoice',
  );
  engine.approveTransfer(DEMO_ACTORS.signer2.address, v1, p1);
  engine.executeTransfer(DEMO_ACTORS.signer2.address, v1, p1);

  engine.skipHeights(4);

  // Proposal #2: Pending Fast-Track (180,000 <= 280,000 remaining, needs 1 more approval)
  engine.proposeTransfer(
    DEMO_ACTORS.signer1.address,
    v1,
    DEMO_ACTORS.recipient2.address,
    180_000,
    'Core audit milestone verification retainer',
  );

  // Proposal #3: Pending Over-Cap Timelocked (650,000 > 280,000 remaining, already 2/2 approved at #1204 -> unlocks at #1224)
  const p3 = engine.proposeTransfer(
    DEMO_ACTORS.signer2.address,
    v1,
    DEMO_ACTORS.recipient3.address,
    650_000,
    'ZK state-proof grant tranche allocation',
  );
  engine.approveTransfer(DEMO_ACTORS.signer3.address, v1, p3);

  engine.skipHeights(8); // Current height #1212: 12 blocks left on p3 timelock, 38 blocks left in Epoch #0

  // Treasury #2: 3-of-4 Validator Insurance Reserve with pending signer rotation
  const spec2 = [
    `${DEMO_ACTORS.signer1.address}:${DEMO_ACTORS.signer1.label}`,
    `${DEMO_ACTORS.signer2.address}:${DEMO_ACTORS.signer2.label}`,
    `${DEMO_ACTORS.signer3.address}:${DEMO_ACTORS.signer3.label}`,
    `${DEMO_ACTORS.signer4.address}:${DEMO_ACTORS.signer4.label}`,
  ].join(',');

  const v2 = engine.createTreasury(
    DEMO_ACTORS.signer1.address,
    'Validator Slashing Insurance Reserve',
    spec2,
    3,
    DEMO_ACTORS.guardian.address,
    100,
    1_000_000,
    30,
    5_000_000,
  );

  const rotatedSpec = [
    `${DEMO_ACTORS.signer1.address}:${DEMO_ACTORS.signer1.label}`,
    `${DEMO_ACTORS.signer2.address}:${DEMO_ACTORS.signer2.label}`,
    `${DEMO_ACTORS.signer4.address}:${DEMO_ACTORS.signer4.label}`,
  ].join(',');
  engine.proposeSignerChange(
    DEMO_ACTORS.signer1.address,
    v2,
    rotatedSpec,
    2,
    'Transition reserve custody to 2-of-3 operations quorum',
  );

  return engine;
}

export function runAllSafetyVectors(): SafetyVectorResult[] {
  const results: SafetyVectorResult[] = [];
  const defaultSpec = [
    `${DEMO_ACTORS.signer1.address}:Lead`,
    `${DEMO_ACTORS.signer2.address}:Eng`,
    `${DEMO_ACTORS.signer3.address}:Ops`,
  ].join(',');

  // Vector 1: Anti-split epoch cap bypass
  {
    const e = new SafeTreasuryEngine('onyx-1', 100);
    const id = e.createTreasury(DEMO_ACTORS.signer1.address, 'Cap Split Test', defaultSpec, 2, DEMO_ACTORS.guardian.address, 50, 500_000, 20, 2_000_000);
    const p1 = e.proposeTransfer(DEMO_ACTORS.signer1.address, id, DEMO_ACTORS.recipient1.address, 350_000, 'Split leg A');
    const p2 = e.proposeTransfer(DEMO_ACTORS.signer1.address, id, DEMO_ACTORS.recipient2.address, 350_000, 'Split leg B');
    e.approveTransfer(DEMO_ACTORS.signer2.address, id, p1);
    e.approveTransfer(DEMO_ACTORS.signer2.address, id, p2);
    e.executeTransfer(DEMO_ACTORS.signer2.address, id, p1);
    let caught = '';
    try {
      e.executeTransfer(DEMO_ACTORS.signer2.address, id, p2);
    } catch (err) {
      caught = (err as Error).message;
    }
    results.push({
      id: 'anti-split-cap',
      title: 'Split-Transfer Epoch Cap Bypass',
      threat: 'Two concurrent 350k proposals each sit under the 500k cap at proposal time; signer attempts to execute both in one block to drain 700k without timelock.',
      expectedDefense: 'ExecuteTransfer re-checks live remaining epoch cap (150k) and forces leg B into the 20-block timelock queue.',
      passed: caught.includes('timelock delay not elapsed'),
      actualOutcome: caught ? `Reverted: "${caught}"` : 'Unexpectedly succeeded',
      invariantNote: `Remaining epoch allowance = ${e.getEpochRemaining(id).toLocaleString('en-US')} ugnot; conservation=${e.getStats().conserved}`,
    });
  }

  // Vector 2: Premature over-cap timelock execution
  {
    const e = new SafeTreasuryEngine('onyx-1', 100);
    const id = e.createTreasury(DEMO_ACTORS.signer1.address, 'Timelock Guard', defaultSpec, 2, DEMO_ACTORS.guardian.address, 50, 200_000, 20, 1_000_000);
    const p1 = e.proposeTransfer(DEMO_ACTORS.signer1.address, id, DEMO_ACTORS.recipient1.address, 500_000, 'Large transfer');
    e.approveTransfer(DEMO_ACTORS.signer2.address, id, p1);
    e.skipHeights(19);
    let caught = '';
    try {
      e.executeTransfer(DEMO_ACTORS.signer2.address, id, p1);
    } catch (err) {
      caught = (err as Error).message;
    }
    results.push({
      id: 'premature-timelock',
      title: 'Off-By-One Timelock Execution (T-1 Block)',
      threat: 'Quorum attempts to settle an over-cap 500k transfer at block QuorumHeight + 19 when TimelockBlocks = 20.',
      expectedDefense: 'Strict curHeight >= QuorumReachedHeight + TimelockBlocks boundary rejects execution at T-1.',
      passed: caught.includes('timelock delay not elapsed'),
      actualOutcome: caught ? `Reverted at #${e.getBlockHeight()}: "${caught}"` : 'Unexpectedly succeeded',
      invariantNote: 'Unlock height strictly enforced at #120 (0 blocks early tolerance)',
    });
  }

  // Vector 3: Guardian pause blocks egress while keeping Pull-Claim open
  {
    const e = new SafeTreasuryEngine('onyx-1', 100);
    const id = e.createTreasury(DEMO_ACTORS.signer1.address, 'Pause Liveness', defaultSpec, 2, DEMO_ACTORS.guardian.address, 50, 300_000, 15, 1_000_000);
    const p1 = e.proposeTransfer(DEMO_ACTORS.signer1.address, id, DEMO_ACTORS.recipient1.address, 150_000, 'Settled prior to pause');
    e.approveTransfer(DEMO_ACTORS.signer2.address, id, p1);
    e.executeTransfer(DEMO_ACTORS.signer2.address, id, p1);
    const p2 = e.proposeTransfer(DEMO_ACTORS.signer1.address, id, DEMO_ACTORS.recipient2.address, 100_000, 'Pending during pause');
    e.approveTransfer(DEMO_ACTORS.signer2.address, id, p2);
    e.guardianPause(DEMO_ACTORS.guardian.address, id, 'Suspected hot-key anomaly');
    let execCaught = '';
    try {
      e.executeTransfer(DEMO_ACTORS.signer1.address, id, p2);
    } catch (err) {
      execCaught = (err as Error).message;
    }
    const claimed = e.claim(DEMO_ACTORS.recipient1.address, id);
    results.push({
      id: 'pause-vs-claim',
      title: 'Guardian Pause Blocks Egress Without Trapping Claims',
      threat: 'During emergency freeze, signer attempts new execution while an already-settled beneficiary tries to withdraw.',
      expectedDefense: 'ExecuteTransfer reverts under pause while Claim succeeds cleanly under CEI conservation.',
      passed: execCaught.includes('paused') && claimed === 150_000,
      actualOutcome: `ExecuteTransfer reverted ("${execCaught}"); Claim succeeded (+${claimed.toLocaleString('en-US')} ugnot)`,
      invariantNote: `Vault conserved=${e.getStats().conserved}; Guardian cannot confiscate settled payouts`,
    });
  }

  // Vector 4: Guardian unilateral unfreeze rejection
  {
    const e = new SafeTreasuryEngine('onyx-1', 100);
    const id = e.createTreasury(DEMO_ACTORS.signer1.address, 'Asymmetric Unpause', defaultSpec, 2, DEMO_ACTORS.guardian.address, 50, 300_000, 15, 1_000_000);
    e.guardianPause(DEMO_ACTORS.guardian.address, id, 'Routine drill');
    let caught = '';
    try {
      e.quorumUnpause(DEMO_ACTORS.guardian.address, id);
    } catch (err) {
      caught = (err as Error).message;
    }
    results.push({
      id: 'guardian-unfreeze',
      title: 'Guardian Unilateral Unfreeze Attempt',
      threat: 'Compromised Guardian attempts to unfreeze treasury unilaterally without M-of-N signer quorum.',
      expectedDefense: 'QuorumUnpause restricts voting exclusively to active signers and requires full M-of-N threshold.',
      passed: caught.includes('only active signer'),
      actualOutcome: caught ? `Reverted: "${caught}"` : 'Unexpectedly succeeded',
      invariantNote: 'Asymmetric brake: 1 Guardian pauses, M-of-N Signers resume',
    });
  }

  // Vector 5: Removed signer stale quorum invalidation
  {
    const e = new SafeTreasuryEngine('onyx-1', 100);
    const id = e.createTreasury(DEMO_ACTORS.signer1.address, 'Stale Quorum Guard', defaultSpec, 2, DEMO_ACTORS.guardian.address, 50, 300_000, 15, 1_000_000);
    const p1 = e.proposeTransfer(DEMO_ACTORS.signer1.address, id, DEMO_ACTORS.recipient1.address, 100_000, 'Approved by departing key');
    e.approveTransfer(DEMO_ACTORS.signer3.address, id, p1);
    const rotated = `${DEMO_ACTORS.signer1.address}:Lead,${DEMO_ACTORS.signer2.address}:Eng,${DEMO_ACTORS.signer4.address}:Risk`;
    const c1 = e.proposeSignerChange(DEMO_ACTORS.signer1.address, id, rotated, 2, 'Remove compromised signer3');
    e.approveSignerChange(DEMO_ACTORS.signer2.address, id, c1);
    e.skipHeights(15);
    e.executeSignerChange(DEMO_ACTORS.signer1.address, id, c1);
    let caught = '';
    try {
      e.executeTransfer(DEMO_ACTORS.signer1.address, id, p1);
    } catch (err) {
      caught = (err as Error).message;
    }
    results.push({
      id: 'removed-signer-quorum',
      title: 'Departed Signer Stale Approval Replay',
      threat: 'Transfer approved by Signer #3 before rotation is replayed after Signer #3 is removed from the signer set.',
      expectedDefense: 'ExecuteSignerChange recalculates active approvals and invalidates removed signer votes.',
      passed: caught.includes('quorum threshold not met'),
      actualOutcome: caught ? `Reverted: "${caught}"` : 'Unexpectedly succeeded',
      invariantNote: `Signer Set v${e.getVault(id).signerVersion} active approvals on #${p1} = 1/2`,
    });
  }

  // Vector 6: Double-claim CEI protection
  {
    const e = new SafeTreasuryEngine('onyx-1', 100);
    const id = e.createTreasury(DEMO_ACTORS.signer1.address, 'Double Claim Guard', defaultSpec, 2, DEMO_ACTORS.guardian.address, 50, 300_000, 15, 1_000_000);
    const p1 = e.proposeTransfer(DEMO_ACTORS.signer1.address, id, DEMO_ACTORS.recipient1.address, 125_000, 'Disbursement');
    e.approveTransfer(DEMO_ACTORS.signer2.address, id, p1);
    e.executeTransfer(DEMO_ACTORS.signer2.address, id, p1);
    e.claim(DEMO_ACTORS.recipient1.address, id);
    let caught = '';
    try {
      e.claim(DEMO_ACTORS.recipient1.address, id);
    } catch (err) {
      caught = (err as Error).message;
    }
    results.push({
      id: 'double-claim-cei',
      title: 'Double-Claim Replay Under CEI Ledger',
      threat: 'Beneficiary attempts to invoke Claim twice for the same settled transfer.',
      expectedDefense: 'Claim zeroes claimable balance before coin transfer and reverts immediately on replay.',
      passed: caught.includes('no claimable disbursement'),
      actualOutcome: caught ? `Reverted: "${caught}"` : 'Unexpectedly succeeded',
      invariantNote: `TotalClaimed = 125,000 ugnot; Claimable = 0; conservation=${e.getStats().conserved}`,
    });
  }

  return results;
}
