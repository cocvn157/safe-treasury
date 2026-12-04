import { describe, expect, it } from 'vitest';
import { isValidGnoAddress } from '../engine/bech32';
import { sha256Hex } from '../engine/sha256';
import {
  DEMO_ACTORS,
  GENESIS_DIGEST,
  SafeTreasuryEngine,
  createSeededSafeTreasury,
  formatGnotShort,
  formatUgnot,
  parseSignersSpec,
  runAllSafetyVectors,
  shortAddr,
  shortDigest,
} from '../engine/safeTreasuryEngine';
import { buildGnokeyCommands, REALM_PKG_PATH } from '../engine/gnokeyCli';

const S1 = DEMO_ACTORS.signer1.address;
const S2 = DEMO_ACTORS.signer2.address;
const S3 = DEMO_ACTORS.signer3.address;
const S4 = DEMO_ACTORS.signer4.address;
const GUARDIAN = DEMO_ACTORS.guardian.address;
const RECIP1 = DEMO_ACTORS.recipient1.address;
const RECIP2 = DEMO_ACTORS.recipient2.address;
const RECIP3 = DEMO_ACTORS.recipient3.address;

const DEFAULT_SPEC = `${S1}:Lead,${S2}:Engineer,${S3}:Ops`;

describe('Bech32, SHA-256 & Formatting Utilities', () => {
  it('validates canonical Gno bech32 g1 addresses', () => {
    expect(isValidGnoAddress(S1)).toBe(true);
    expect(isValidGnoAddress(S3)).toBe(true);
    expect(isValidGnoAddress(GUARDIAN)).toBe(true);
  });

  it('rejects malformed, wrong-prefix, mixed-case, or corrupted checksum addresses', () => {
    expect(isValidGnoAddress('')).toBe(false);
    expect(isValidGnoAddress('cosmos1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5')).toBe(false);
    expect(isValidGnoAddress('g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf6')).toBe(false);
    expect(isValidGnoAddress('g1JG8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5')).toBe(false);
    expect(isValidGnoAddress('g1short')).toBe(false);
  });

  it('computes RFC 6234 SHA-256 test vectors accurately', () => {
    expect(sha256Hex('')).toBe('e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855');
    expect(sha256Hex('abc')).toBe('ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
  });

  it('formats ugnot, GNOT, shortAddr, and shortDigest consistently', () => {
    expect(formatUgnot(1250000)).toBe('1,250,000 ugnot');
    expect(formatGnotShort(2500000)).toBe('2.5 GNOT');
    expect(formatGnotShort(1000000)).toBe('1 GNOT');
    expect(shortAddr(S1)).toBe('g1jg8mtu...sqf5');
    expect(shortDigest(GENESIS_DIGEST)).toBe('000000000000');
  });

  it('parses signers spec with optional labels and rejects duplicates', () => {
    const parsed = parseSignersSpec(`${S1}:Alpha, ${S2}`);
    expect(parsed).toHaveLength(2);
    expect(parsed[0].label).toBe('Alpha');
    expect(parsed[1].label).toBe('Signer 2');
    expect(() => parseSignersSpec(`${S1},${S1}`)).toThrow(/duplicate signer/);
    expect(() => parseSignersSpec(S1)).toThrow(/between 2 and 11/);
  });

  it('builds onyx-1 gnokey CLI commands targeting exact realm path', () => {
    const cmds = buildGnokeyCommands(1, 2);
    expect(cmds.length).toBeGreaterThanOrEqual(6);
    expect(cmds[0].command).toContain(REALM_PKG_PATH);
    expect(cmds[0].command).toContain('tavern-builder');
    expect(cmds[0].command).toContain('onyx-1');
  });
});

describe('SafeTreasuryEngine — Vault Creation, Deposits & Validation', () => {
  it('creates treasury with initial deposit and satisfies conservation invariant', () => {
    const e = new SafeTreasuryEngine('onyx-1', 100);
    const id = e.createTreasury(S1, 'Core Vault', DEFAULT_SPEC, 2, GUARDIAN, 50, 500_000, 20, 2_000_000);
    const v = e.getVault(id);
    expect(v.threshold).toBe(2);
    expect(v.signers).toHaveLength(3);
    expect(v.vaultBalanceUgnot).toBe(2_000_000);
    expect(v.totalDepositedUgnot).toBe(2_000_000);
    expect(e.getEpochRemaining(id)).toBe(500_000);
    expect(e.getStats().conserved).toBe(true);
  });

  it('accepts additional deposits and hash-chains receipts', () => {
    const e = new SafeTreasuryEngine('onyx-1', 100);
    const id = e.createTreasury(S1, 'Core Vault', DEFAULT_SPEC, 2, GUARDIAN, 50, 500_000, 20, 1_000_000);
    const d1 = e.deposit(RECIP1, id, 250_000, 'Fee batch 1');
    const d2 = e.deposit(RECIP2, id, 750_000, 'Fee batch 2');
    expect(d1).toHaveLength(64);
    expect(d2).toHaveLength(64);
    expect(d1).not.toBe(d2);
    expect(e.getVault(id).vaultBalanceUgnot).toBe(2_000_000);
    expect(e.getStats().conserved).toBe(true);
  });

  it('rejects invalid titles, threshold bounds, guardian, epochBlocks, epochCap, and timelockBlocks', () => {
    const e = new SafeTreasuryEngine('onyx-1', 100);
    expect(() => e.createTreasury(S1, 'ab', DEFAULT_SPEC, 2, GUARDIAN, 50, 500_000, 20)).toThrow(/title/);
    expect(() => e.createTreasury(S1, 'Bad M', DEFAULT_SPEC, 0, GUARDIAN, 50, 500_000, 20)).toThrow(/threshold/);
    expect(() => e.createTreasury(S1, 'Bad M', DEFAULT_SPEC, 4, GUARDIAN, 50, 500_000, 20)).toThrow(/threshold/);
    expect(() => e.createTreasury(S1, 'Bad Guard', DEFAULT_SPEC, 2, 'badaddr', 50, 500_000, 20)).toThrow(/guardian/);
    expect(() => e.createTreasury(S1, 'Short Ep', DEFAULT_SPEC, 2, GUARDIAN, 9, 500_000, 20)).toThrow(/epochBlocks/);
    expect(() => e.createTreasury(S1, 'Zero Cap', DEFAULT_SPEC, 2, GUARDIAN, 50, 0, 20)).toThrow(/epochCapUgnot/);
    expect(() => e.createTreasury(S1, 'Short TL', DEFAULT_SPEC, 2, GUARDIAN, 50, 500_000, 4)).toThrow(/timelockBlocks/);
  });

  it('rejects zero or negative deposits', () => {
    const e = new SafeTreasuryEngine('onyx-1', 100);
    const id = e.createTreasury(S1, 'Deposit Guard', DEFAULT_SPEC, 2, GUARDIAN, 50, 500_000, 20, 100_000);
    expect(() => e.deposit(S1, id, 0, 'zero')).toThrow(/positive ugnot/);
    expect(() => e.deposit(S1, id, -100, 'neg')).toThrow(/positive ugnot/);
  });
});

describe('SafeTreasuryEngine — M-of-N Approvals, Revocation & Cancel', () => {
  it('enforces M-of-N threshold boundaries for 1-of-2, 2-of-3, and 3-of-4 treasuries', () => {
    const e = new SafeTreasuryEngine('onyx-1', 100);
    // 1-of-2 reaches quorum immediately upon proposal
    const v1 = e.createTreasury(S1, '1-of-2 Fast', `${S1}:A,${S2}:B`, 1, GUARDIAN, 50, 500_000, 10, 1_000_000);
    const p1 = e.proposeTransfer(S1, v1, RECIP1, 100_000, 'Instant 1-of-2');
    expect(e.getVault(v1).transfers[0].quorumReachedHeight).toBe(100);
    expect(e.executeTransfer(S1, v1, p1)).toHaveLength(64);

    // 3-of-4 requires 3 distinct active signers
    const v2 = e.createTreasury(S1, '3-of-4 Strict', `${S1}:A,${S2}:B,${S3}:C,${S4}:D`, 3, GUARDIAN, 50, 500_000, 10, 1_000_000);
    const p2 = e.proposeTransfer(S1, v2, RECIP1, 100_000, 'Needs 3');
    e.approveTransfer(S2, v2, p2);
    expect(() => e.executeTransfer(S2, v2, p2)).toThrow(/quorum threshold not met/);
    e.approveTransfer(S3, v2, p2);
    expect(e.executeTransfer(S4, v2, p2)).toHaveLength(64);
  });

  it('rejects duplicate signer approval and non-signer propose/approve/revoke/execute', () => {
    const e = new SafeTreasuryEngine('onyx-1', 100);
    const id = e.createTreasury(S1, 'Auth Vault', DEFAULT_SPEC, 2, GUARDIAN, 50, 500_000, 20, 1_000_000);
    expect(() => e.proposeTransfer(RECIP1, id, RECIP2, 10_000, 'Outsider')).toThrow(/only active signer/);

    const p1 = e.proposeTransfer(S1, id, RECIP1, 100_000, 'Grant');
    expect(() => e.approveTransfer(S1, id, p1)).toThrow(/already approved/);
    expect(() => e.approveTransfer(RECIP1, id, p1)).toThrow(/only active signer/);
    expect(() => e.revokeApproval(RECIP1, id, p1)).toThrow(/only active signer/);
    expect(() => e.revokeApproval(S2, id, p1)).toThrow(/has not approved/);

    e.approveTransfer(S2, id, p1);
    expect(() => e.executeTransfer(RECIP1, id, p1)).toThrow(/only active signer/);
  });

  it('resets QuorumReachedHeight and UnlockHeight when RevokeApproval drops below threshold', () => {
    const e = new SafeTreasuryEngine('onyx-1', 100);
    const id = e.createTreasury(S1, 'Revoke Reset', DEFAULT_SPEC, 2, GUARDIAN, 50, 100_000, 20, 1_000_000);
    const p1 = e.proposeTransfer(S1, id, RECIP1, 300_000, 'Over-cap transfer');
    e.approveTransfer(S2, id, p1);
    expect(e.getVault(id).transfers[0].unlockHeight).toBe(120);

    e.skipHeights(10);
    expect(e.revokeApproval(S2, id, p1)).toBe(1);
    expect(e.getVault(id).transfers[0].quorumReachedHeight).toBe(0);
    expect(e.getVault(id).transfers[0].unlockHeight).toBe(0);

    // Re-approving at block 110 starts a fresh 20-block timelock -> unlocks at 130
    e.approveTransfer(S3, id, p1);
    expect(e.getVault(id).transfers[0].unlockHeight).toBe(130);
    e.skipHeights(10); // height 120 -> still locked
    expect(() => e.executeTransfer(S1, id, p1)).toThrow(/timelock delay not elapsed/);
    e.skipHeights(10); // height 130 -> unlocks
    e.executeTransfer(S1, id, p1);
    expect(e.getVault(id).transfers[0].executedMode).toBe('TIMELOCKED');
  });

  it('allows proposer or Guardian to cancel pending transfer and blocks outsiders or executed transfers', () => {
    const e = new SafeTreasuryEngine('onyx-1', 100);
    const id = e.createTreasury(S1, 'Cancel Test', DEFAULT_SPEC, 2, GUARDIAN, 50, 500_000, 20, 1_000_000);
    const p1 = e.proposeTransfer(S1, id, RECIP1, 50_000, 'Cancel by proposer');
    expect(() => e.cancelTransfer(S2, id, p1)).toThrow(/only proposer or guardian/);
    e.cancelTransfer(S1, id, p1);
    expect(e.getVault(id).transfers[0].status).toBe('CANCELLED');
    expect(() => e.approveTransfer(S2, id, p1)).toThrow(/not pending/);

    const p2 = e.proposeTransfer(S2, id, RECIP2, 50_000, 'Cancel by guardian');
    e.cancelTransfer(GUARDIAN, id, p2);
    expect(e.getVault(id).transfers[1].cancelledBy).toBe(GUARDIAN);
  });

  it('rejects execution when vault balance is insufficient', () => {
    const e = new SafeTreasuryEngine('onyx-1', 100);
    const id = e.createTreasury(S1, 'Low Balance', DEFAULT_SPEC, 2, GUARDIAN, 50, 500_000, 10, 100_000);
    const p1 = e.proposeTransfer(S1, id, RECIP1, 200_000, 'Too big');
    e.approveTransfer(S2, id, p1);
    expect(() => e.executeTransfer(S1, id, p1)).toThrow(/insufficient treasury balance/);
  });
});

describe('SafeTreasuryEngine — Rolling Epoch Caps & Tiered Timelock Queue', () => {
  it('executes under-cap via FAST_TRACK, forces over-cap into TIMELOCKED, and resets cap at epoch rollover', () => {
    const e = new SafeTreasuryEngine('onyx-1', 1000);
    const id = e.createTreasury(S1, 'Rolling Epoch', DEFAULT_SPEC, 2, GUARDIAN, 50, 500_000, 20, 3_000_000);

    // 350k <= 500k -> FAST_TRACK
    const p1 = e.proposeTransfer(S1, id, RECIP1, 350_000, 'Leg 1');
    e.approveTransfer(S2, id, p1);
    e.executeTransfer(S2, id, p1);
    expect(e.getVault(id).transfers[0].executedMode).toBe('FAST_TRACK');
    expect(e.getEpochRemaining(id)).toBe(150_000);

    // 250k > 150k remaining -> must wait 20 blocks
    const p2 = e.proposeTransfer(S1, id, RECIP2, 250_000, 'Leg 2 over remaining');
    e.approveTransfer(S3, id, p2);
    expect(() => e.executeTransfer(S1, id, p2)).toThrow(/timelock delay not elapsed/);
    e.skipHeights(19);
    expect(() => e.executeTransfer(S1, id, p2)).toThrow(/timelock delay not elapsed/);
    e.skipHeights(1); // block 1020
    e.executeTransfer(S1, id, p2);
    expect(e.getVault(id).transfers[1].executedMode).toBe('TIMELOCKED');
    expect(e.getEpochRemaining(id)).toBe(0);

    // Still block 1049 -> epoch 0 still exhausted
    e.skipHeights(29);
    expect(e.getEpochRemaining(id)).toBe(0);

    // Block 1050 -> epoch 1 rolls over -> full 500,000 restored
    e.skipHeights(1);
    const snap = e.getEpochSnapshot(id);
    expect(snap.epochIndex).toBe(1);
    expect(snap.epochStartHeight).toBe(1050);
    expect(snap.epochRemainingUgnot).toBe(500_000);

    // 450k in epoch 1 executes FAST_TRACK immediately
    const p3 = e.proposeTransfer(S2, id, RECIP3, 450_000, 'Epoch 1 fast');
    e.approveTransfer(S3, id, p3);
    e.executeTransfer(S1, id, p3);
    expect(e.getVault(id).transfers[2].executedMode).toBe('FAST_TRACK');
    expect(e.getEpochRemaining(id)).toBe(50_000);
  });

  it('handles multi-epoch idle gaps cleanly without drift', () => {
    const e = new SafeTreasuryEngine('onyx-1', 100);
    const id = e.createTreasury(S1, 'Multi Epoch Jump', DEFAULT_SPEC, 2, GUARDIAN, 50, 400_000, 10, 2_000_000);
    const p1 = e.proposeTransfer(S1, id, RECIP1, 400_000, 'Spend full epoch 0');
    e.approveTransfer(S2, id, p1);
    e.executeTransfer(S1, id, p1);
    expect(e.getEpochRemaining(id)).toBe(0);

    e.skipHeights(235); // height 335 -> elapsed 235 -> 4 epochs passed -> epochIndex=4, start=300
    const snap = e.getEpochSnapshot(id);
    expect(snap.epochIndex).toBe(4);
    expect(snap.epochStartHeight).toBe(300);
    expect(snap.epochEndHeight).toBe(350);
    expect(snap.epochRemainingUgnot).toBe(400_000);
  });

  it('allows exact epoch cap boundary transfer (amount == remainingCap) on fast-track', () => {
    const e = new SafeTreasuryEngine('onyx-1', 100);
    const id = e.createTreasury(S1, 'Exact Cap Edge', DEFAULT_SPEC, 2, GUARDIAN, 50, 300_000, 20, 1_000_000);
    const p1 = e.proposeTransfer(S1, id, RECIP1, 300_000, 'Exact cap');
    e.approveTransfer(S2, id, p1);
    e.executeTransfer(S1, id, p1);
    expect(e.getVault(id).transfers[0].executedMode).toBe('FAST_TRACK');
    expect(e.getEpochRemaining(id)).toBe(0);
  });
});

describe('SafeTreasuryEngine — Guardian Pause, Quorum Unpause & Pull-Claim CEI', () => {
  it('blocks ExecuteTransfer and ExecuteSignerChange when paused while permitting Claim', () => {
    const e = new SafeTreasuryEngine('onyx-1', 100);
    const id = e.createTreasury(S1, 'Pause Safety', DEFAULT_SPEC, 2, GUARDIAN, 50, 400_000, 10, 1_000_000);

    const p1 = e.proposeTransfer(S1, id, RECIP1, 200_000, 'Settled before pause');
    e.approveTransfer(S2, id, p1);
    e.executeTransfer(S2, id, p1);

    const p2 = e.proposeTransfer(S1, id, RECIP2, 100_000, 'Blocked during pause');
    e.approveTransfer(S2, id, p2);

    const c1 = e.proposeSignerChange(S1, id, `${S1}:A,${S2}:B,${S4}:D`, 2, 'Blocked rotation');
    e.approveSignerChange(S2, id, c1);
    e.skipHeights(10);

    expect(() => e.guardianPause(S1, id, 'Not guardian')).toThrow(/only designated guardian/);
    e.guardianPause(GUARDIAN, id, 'Emergency key review');
    expect(() => e.guardianPause(GUARDIAN, id, 'Double pause')).toThrow(/already paused/);

    expect(() => e.executeTransfer(S1, id, p2)).toThrow(/paused by guardian/);
    expect(() => e.executeSignerChange(S1, id, c1)).toThrow(/paused by guardian/);

    // Claim succeeds while paused
    const paid = e.claim(RECIP1, id);
    expect(paid).toBe(200_000);
    expect(e.getClaimable(id, RECIP1)).toBe(0);
    expect(e.getClaimed(id, RECIP1)).toBe(200_000);
    expect(() => e.claim(RECIP1, id)).toThrow(/no claimable disbursement/);
    expect(e.getStats().conserved).toBe(true);
  });

  it('requires M-of-N signer quorum to unpause and rejects Guardian or duplicate unpause votes', () => {
    const e = new SafeTreasuryEngine('onyx-1', 100);
    const id = e.createTreasury(S1, 'Quorum Unpause', DEFAULT_SPEC, 2, GUARDIAN, 50, 400_000, 10, 1_000_000);
    expect(() => e.quorumUnpause(S1, id)).toThrow(/not paused/);

    e.guardianPause(GUARDIAN, id, 'Drill');
    expect(() => e.quorumUnpause(GUARDIAN, id)).toThrow(/only active signer/);

    expect(e.quorumUnpause(S1, id)).toBe(false);
    expect(e.getVault(id).paused).toBe(true);
    expect(() => e.quorumUnpause(S1, id)).toThrow(/already approved unpause/);

    expect(e.quorumUnpause(S2, id)).toBe(true);
    expect(e.getVault(id).paused).toBe(false);
  });

  it('accumulates multiple disbursements to the same beneficiary before single CEI Claim', () => {
    const e = new SafeTreasuryEngine('onyx-1', 100);
    const id = e.createTreasury(S1, 'Accumulate Claims', DEFAULT_SPEC, 2, GUARDIAN, 50, 500_000, 10, 1_000_000);
    const p1 = e.proposeTransfer(S1, id, RECIP1, 120_000, 'Batch A');
    e.approveTransfer(S2, id, p1);
    e.executeTransfer(S1, id, p1);
    const p2 = e.proposeTransfer(S2, id, RECIP1, 180_000, 'Batch B');
    e.approveTransfer(S3, id, p2);
    e.executeTransfer(S2, id, p2);

    expect(e.getClaimable(id, RECIP1)).toBe(300_000);
    expect(e.claim(RECIP1, id)).toBe(300_000);
    expect(e.getClaimed(id, RECIP1)).toBe(300_000);
    expect(e.getVault(id).vaultBalanceUgnot).toBe(700_000);
    expect(e.getStats().conserved).toBe(true);
  });
});

describe('SafeTreasuryEngine — Signer Rotation Quorum & Stale Vote Invalidation', () => {
  it('enforces timelock on signer rotation and invalidates removed signer approvals on open transfers', () => {
    const e = new SafeTreasuryEngine('onyx-1', 100);
    const id = e.createTreasury(S1, 'Rotation Vault', DEFAULT_SPEC, 2, GUARDIAN, 50, 500_000, 15, 1_000_000);

    const p1 = e.proposeTransfer(S1, id, RECIP1, 150_000, 'Approved by S1+S3');
    e.approveTransfer(S3, id, p1);
    expect(e.getVault(id).transfers[0].quorumReachedHeight).toBe(100);

    const rotId = e.proposeSignerChange(S1, id, `${S1}:Lead,${S2}:Eng,${S4}:Risk`, 2, 'Remove S3');
    expect(() => e.approveSignerChange(S1, id, rotId)).toThrow(/already approved/);
    expect(() => e.approveSignerChange(RECIP1, id, rotId)).toThrow(/only active signer/);

    e.approveSignerChange(S2, id, rotId);
    expect(() => e.executeSignerChange(S1, id, rotId)).toThrow(/timelock not elapsed/);

    e.skipHeights(15);
    const ver = e.executeSignerChange(S2, id, rotId);
    expect(ver).toBe(2);

    // S3 is removed: cannot execute, and S1 alone now only has 1 active approval on p1!
    expect(() => e.executeTransfer(S3, id, p1)).toThrow(/only active signer/);
    expect(() => e.executeTransfer(S1, id, p1)).toThrow(/quorum threshold not met/);
    expect(e.getVault(id).transfers[0].quorumReachedHeight).toBe(0);

    // New signer S4 approves -> restores quorum -> executes cleanly
    e.approveTransfer(S4, id, p1);
    expect(e.executeTransfer(S4, id, p1)).toHaveLength(64);
  });

  it('re-anchors pending proposal quorum when rotation lowers threshold', () => {
    const e = new SafeTreasuryEngine('onyx-1', 100);
    const id = e.createTreasury(S1, 'Lower Threshold', DEFAULT_SPEC, 3, GUARDIAN, 50, 100_000, 10, 1_000_000);
    const p1 = e.proposeTransfer(S1, id, RECIP1, 250_000, 'Had 2/3 before lowering');
    e.approveTransfer(S2, id, p1);
    expect(e.getVault(id).transfers[0].quorumReachedHeight).toBe(0);

    const c1 = e.proposeSignerChange(S1, id, DEFAULT_SPEC, 2, 'Lower to 2-of-3');
    e.approveSignerChange(S2, id, c1);
    e.approveSignerChange(S3, id, c1);
    e.skipHeights(10); // height 110
    e.executeSignerChange(S1, id, c1);

    // Pending p1 now meets 2/2 and gets QuorumReachedHeight anchored at 110 (unlock 120)
    expect(e.getVault(id).transfers[0].quorumReachedHeight).toBe(110);
    expect(e.getVault(id).transfers[0].unlockHeight).toBe(120);
  });
});

describe('SafeTreasuryEngine — Render, JSON Getters, Seeded State & Safety Lab', () => {
  it('renders deterministic Gnoweb markdown across all routes and 404s', () => {
    const e = createSeededSafeTreasury();
    const home = e.render('');
    expect(home).toContain('# SafeTreasury');
    expect(home).toContain('Gno Ecosystem Operations Treasury');
    expect(home).toContain('Validator Slashing Insurance Reserve');

    const v1 = e.render('vault/1');
    expect(v1).toContain('# Treasury #1');
    expect(v1).toContain('FAST_TRACK');
    expect(v1).toContain('TIMELOCKED');

    expect(e.render('audit')).toContain('TREASURY_CREATED');
    expect(e.render('safety')).toContain('assertVaultConservation');
    expect(e.render('vault/999')).toContain('404');
    expect(e.render('vault/abc')).toContain('404');
    expect(e.render('unknown/route')).toContain('404');
  });

  it('produces valid conserved GetVaultJSON and GetStatsJSON snapshots', () => {
    const e = createSeededSafeTreasury();
    const vJson = JSON.parse(e.getVaultJSON(1));
    expect(vJson.id).toBe(1);
    expect(vJson.conserved).toBe(true);
    expect(vJson.epochRemainingUgnot).toBe(280_000);
    expect(vJson.vaultBalanceUgnot).toBe(2_280_000);
    expect(vJson.totalClaimableUgnot).toBe(220_000);

    const sJson = JSON.parse(e.getStatsJSON());
    expect(sJson.vaultCount).toBe(2);
    expect(sJson.conserved).toBe(true);
    expect(sJson.blockHeight).toBe(1212);
  });

  it('maintains valid SHA-256 hash-chained audit sequence', () => {
    const e = createSeededSafeTreasury();
    const audits = e.getAudits().reverse(); // oldest first
    expect(audits.length).toBeGreaterThan(6);
    expect(audits[0].prevDigest).toBe(GENESIS_DIGEST);
    for (let i = 1; i < audits.length; i += 1) {
      expect(audits[i].prevDigest).toBe(audits[i - 1].digest);
      expect(audits[i].digest).toHaveLength(64);
    }
  });

  it('verifies all 6 adversarial vectors in runAllSafetyVectors()', () => {
    const vectors = runAllSafetyVectors();
    expect(vectors).toHaveLength(6);
    for (const v of vectors) {
      expect(v.passed, `Vector ${v.id} failed: ${v.actualOutcome}`).toBe(true);
    }
  });

  it('handles unknown vault/proposal/signerChange IDs cleanly', () => {
    const e = createSeededSafeTreasury();
    expect(() => e.getVault(999)).toThrow(/treasury vault not found/);
    expect(() => e.approveTransfer(S1, 1, 999)).toThrow(/transfer proposal not found/);
    expect(() => e.approveSignerChange(S1, 1, 999)).toThrow(/signer change proposal not found/);
    expect(e.getClaimable(1, 'invalid-addr')).toBe(0);
    expect(e.getClaimed(1, 'invalid-addr')).toBe(0);
  });

  it('validates skipHeights requires positive integer', () => {
    const e = new SafeTreasuryEngine('onyx-1', 100);
    expect(() => e.skipHeights(0)).toThrow(/positive integer/);
    expect(() => e.skipHeights(-5)).toThrow(/positive integer/);
    expect(e.skipHeights(25)).toBe(125);
  });

  it('enforces conservation across complex multi-vault lifecycle', () => {
    const e = createSeededSafeTreasury();
    // Approve & execute p2 fast-track on vault 1
    e.approveTransfer(S2, 1, 2);
    e.executeTransfer(S2, 1, 2);
    // Advance +12 blocks & execute p3 timelocked on vault 1
    e.skipHeights(12);
    e.executeTransfer(S1, 1, 3);
    // Claim all three beneficiaries
    expect(e.claim(RECIP1, 1)).toBe(220_000);
    expect(e.claim(RECIP2, 1)).toBe(180_000);
    expect(e.claim(RECIP3, 1)).toBe(650_000);

    const v1 = e.getVault(1);
    expect(v1.totalClaimableUgnot).toBe(0);
    expect(v1.totalClaimedUgnot).toBe(1_050_000);
    expect(v1.vaultBalanceUgnot).toBe(1_450_000);
    expect(e.getStats().conserved).toBe(true);
  });
});
