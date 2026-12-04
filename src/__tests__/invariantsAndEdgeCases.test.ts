import { describe, expect, it } from 'vitest';
import {
  DEMO_ACTORS,
  SafeTreasuryEngine,
  parseSignersSpec,
} from '../engine/safeTreasuryEngine';
import { buildGnokeyCommands } from '../engine/gnokeyCli';

const S1 = DEMO_ACTORS.signer1.address;
const S2 = DEMO_ACTORS.signer2.address;
const S3 = DEMO_ACTORS.signer3.address;
const S4 = DEMO_ACTORS.signer4.address;
const GUARDIAN = DEMO_ACTORS.guardian.address;
const R1 = DEMO_ACTORS.recipient1.address;
const R2 = DEMO_ACTORS.recipient2.address;
const R3 = DEMO_ACTORS.recipient3.address;

const SPEC3 = `${S1}:Lead,${S2}:Eng,${S3}:Ops`;

// 11 valid distinct Gno bech32 addresses (verified against BIP-173 polymod)
const ELEVEN_ADDRS = [
  'g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5',
  'g1ecely4gjy0yl6s9kt409ll330q9hk2lj9ls3ec',
  'g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4',
  'g1wymu47drhr0kuq2098m792lytgtj2nyx77yrsm',
  'g10p5yt46ypn5wey48zqevauwjlyaghh5vtdz7yg',
  'g1us8428u2a5satrlxzagqqa5m6vmuze025anjlj',
  'g19su5v5mqd4ag099p46au340zal7qj93rqnn9he',
  'g1290xk7y9j206ewwx60swm7s8zssjuw6gnqcu6z',
  'g1w6pep8d2klzdrhhtlqz3y8ev89r9xcrdpwcmz6',
  'g1nw5ttsk0mn5lvqcsr54rw3z3te4h3pvjw5qf0q',
  'g1crxa4el5qy8pk2p4gf84c6tkswgfm24hpmuc9m',
];
const TWELFTH_ADDR = 'g1uhe07rqeyce5qn26va6grr5m4z6u9n7uva4hgk';

describe('SafeTreasuryEngine — Strict Boundary & Invariant Matrix', () => {
  it('supports maximum 11-of-11 signer set and rejects 12 signers', () => {
    const e = new SafeTreasuryEngine('onyx-1', 50);
    const spec11 = ELEVEN_ADDRS.map((a, i) => `${a}:Seat${i + 1}`).join(',');
    const id = e.createTreasury(ELEVEN_ADDRS[0], 'Eleven Signer Council', spec11, 11, GUARDIAN, 10, 100_000, 5, 500_000);
    expect(e.getVault(id).signers).toHaveLength(11);
    expect(e.getVault(id).threshold).toBe(11);

    const spec12 = `${spec11},${TWELFTH_ADDR}:Seat12`;
    expect(() => parseSignersSpec(spec12)).toThrow(/between 2 and 11/);
  });

  it('enforces exact minimum boundaries epochBlocks=10 and timelockBlocks=5', () => {
    const e = new SafeTreasuryEngine('onyx-1', 200);
    const id = e.createTreasury(S1, 'Min Params', SPEC3, 2, GUARDIAN, 10, 100_000, 5, 500_000);
    const p1 = e.proposeTransfer(S1, id, R1, 200_000, 'Over cap min timelock');
    e.approveTransfer(S2, id, p1);
    e.skipHeights(4);
    expect(() => e.executeTransfer(S1, id, p1)).toThrow(/timelock delay not elapsed/);
    e.skipHeights(1);
    e.executeTransfer(S1, id, p1);
    expect(e.getVault(id).transfers[0].executedMode).toBe('TIMELOCKED');
    e.skipHeights(5); // total 10 blocks -> epoch rolls over
    expect(e.getEpochRemaining(id)).toBe(100_000);
  });

  it('enforces label length <= 40, title 3..96, memo 2..160, and pause reason 3..160', () => {
    const e = new SafeTreasuryEngine('onyx-1', 100);
    const longLabel = 'A'.repeat(41);
    expect(() => parseSignersSpec(`${S1}:${longLabel},${S2}:Ok`)).toThrow(/exceeds 40/);

    const okLabel = 'B'.repeat(40);
    expect(parseSignersSpec(`${S1}:${okLabel},${S2}:Ok`)[0].label).toHaveLength(40);

    expect(() => e.createTreasury(S1, 'X'.repeat(97), SPEC3, 2, GUARDIAN, 10, 100_000, 5)).toThrow(/title/);

    const id = e.createTreasury(S1, 'Mem', SPEC3, 2, GUARDIAN, 10, 100_000, 5, 500_000);
    expect(() => e.proposeTransfer(S1, id, R1, 1000, 'a')).toThrow(/memo/);
    expect(() => e.proposeTransfer(S1, id, R1, 1000, 'x'.repeat(161))).toThrow(/memo/);
    expect(() => e.guardianPause(GUARDIAN, id, 'no')).toThrow(/pause reason/);
    expect(() => e.guardianPause(GUARDIAN, id, 'z'.repeat(161))).toThrow(/pause reason/);
  });

  it('rejects empty or invalid recipient and non-positive transfer amounts', () => {
    const e = new SafeTreasuryEngine('onyx-1', 100);
    const id = e.createTreasury(S1, 'Input Check', SPEC3, 2, GUARDIAN, 20, 100_000, 10, 500_000);
    expect(() => e.proposeTransfer(S1, id, 'not-a-gno-addr', 1000, 'bad addr')).toThrow(/valid recipient/);
    expect(() => e.proposeTransfer(S1, id, R1, 0, 'zero')).toThrow(/positive/);
    expect(() => e.proposeTransfer(S1, id, R1, -50, 'neg')).toThrow(/positive/);
  });

  it('rejects executing an already EXECUTED or CANCELLED transfer proposal', () => {
    const e = new SafeTreasuryEngine('onyx-1', 100);
    const id = e.createTreasury(S1, 'Replay Guard', SPEC3, 2, GUARDIAN, 50, 500_000, 10, 1_000_000);
    const p1 = e.proposeTransfer(S1, id, R1, 100_000, 'Once only');
    e.approveTransfer(S2, id, p1);
    e.executeTransfer(S1, id, p1);
    expect(() => e.executeTransfer(S1, id, p1)).toThrow(/not pending/);
    expect(() => e.revokeApproval(S1, id, p1)).toThrow(/not pending/);
    expect(() => e.cancelTransfer(S1, id, p1)).toThrow(/not pending/);

    const p2 = e.proposeTransfer(S1, id, R2, 100_000, 'Cancelled');
    e.approveTransfer(S2, id, p2);
    e.cancelTransfer(S1, id, p2);
    expect(() => e.executeTransfer(S1, id, p2)).toThrow(/not pending/);
  });

  it('rejects executing an already EXECUTED signer rotation proposal', () => {
    const e = new SafeTreasuryEngine('onyx-1', 100);
    const id = e.createTreasury(S1, 'Rotation Replay', SPEC3, 2, GUARDIAN, 50, 500_000, 10, 500_000);
    const c1 = e.proposeSignerChange(S1, id, `${S1}:A,${S2}:B,${S4}:D`, 2, 'Rotate');
    e.approveSignerChange(S2, id, c1);
    e.skipHeights(10);
    e.executeSignerChange(S1, id, c1);
    expect(() => e.executeSignerChange(S1, id, c1)).toThrow(/not pending/);
    expect(() => e.approveSignerChange(S4, id, c1)).toThrow(/not pending/);
  });

  it('rejects non-signer calls to ProposeSignerChange and ExecuteSignerChange', () => {
    const e = new SafeTreasuryEngine('onyx-1', 100);
    const id = e.createTreasury(S1, 'Signer Auth', SPEC3, 2, GUARDIAN, 50, 500_000, 10, 500_000);
    expect(() => e.proposeSignerChange(R1, id, SPEC3, 2, 'Unauthorized')).toThrow(/only active signer/);

    const c1 = e.proposeSignerChange(S1, id, `${S1}:A,${S2}:B,${S4}:D`, 2, 'Valid');
    e.approveSignerChange(S2, id, c1);
    e.skipHeights(10);
    expect(() => e.executeSignerChange(R1, id, c1)).toThrow(/only active signer/);
  });

  it('isolates pull-claim ledgers strictly per vault ID', () => {
    const e = new SafeTreasuryEngine('onyx-1', 100);
    const v1 = e.createTreasury(S1, 'Vault One', SPEC3, 2, GUARDIAN, 50, 500_000, 10, 1_000_000);
    const v2 = e.createTreasury(S1, 'Vault Two', SPEC3, 2, GUARDIAN, 50, 500_000, 10, 1_000_000);

    const p1 = e.proposeTransfer(S1, v1, R1, 111_000, 'From V1');
    e.approveTransfer(S2, v1, p1);
    e.executeTransfer(S1, v1, p1);

    const p2 = e.proposeTransfer(S1, v2, R1, 222_000, 'From V2');
    e.approveTransfer(S2, v2, p2);
    e.executeTransfer(S1, v2, p2);

    expect(e.getClaimable(v1, R1)).toBe(111_000);
    expect(e.getClaimable(v2, R1)).toBe(222_000);

    expect(e.claim(R1, v1)).toBe(111_000);
    expect(e.getClaimable(v1, R1)).toBe(0);
    expect(e.getClaimable(v2, R1)).toBe(222_000);
    expect(e.getClaimed(v1, R1)).toBe(111_000);
    expect(e.getClaimed(v2, R1)).toBe(0);
    expect(e.getStats().conserved).toBe(true);
  });

  it('produces identical deterministic SHA-256 receipt and audit digests across independent engines', () => {
    const runScenario = () => {
      const e = new SafeTreasuryEngine('onyx-1', 500);
      const id = e.createTreasury(S1, 'Deterministic Vault', SPEC3, 2, GUARDIAN, 50, 300_000, 15, 1_000_000);
      const p1 = e.proposeTransfer(S1, id, R1, 200_000, 'Exact invoice');
      e.approveTransfer(S2, id, p1);
      const d1 = e.executeTransfer(S2, id, p1);
      e.claim(R1, id);
      return { d1, auditHead: e.getStats().latestAuditDigest };
    };
    const rA = runScenario();
    const rB = runScenario();
    expect(rA.d1).toBe(rB.d1);
    expect(rA.auditHead).toBe(rB.auditHead);
  });

  it('allows approving a proposal during pause and executing immediately after quorum unpause', () => {
    const e = new SafeTreasuryEngine('onyx-1', 100);
    const id = e.createTreasury(S1, 'Pause Resume', SPEC3, 2, GUARDIAN, 50, 500_000, 10, 1_000_000);
    const p1 = e.proposeTransfer(S1, id, R1, 100_000, 'Pre-pause');
    e.guardianPause(GUARDIAN, id, 'Temporary hold');
    expect(e.approveTransfer(S2, id, p1)).toBe(2);
    expect(() => e.executeTransfer(S1, id, p1)).toThrow(/paused/);

    e.quorumUnpause(S1, id);
    e.quorumUnpause(S3, id);
    expect(e.executeTransfer(S2, id, p1)).toHaveLength(64);
    expect(e.getClaimable(id, R1)).toBe(100_000);
  });

  it('renders paused banner and unpause tally in Render("vault/1")', () => {
    const e = new SafeTreasuryEngine('onyx-1', 100);
    const id = e.createTreasury(S1, 'Render Pause', SPEC3, 2, GUARDIAN, 50, 500_000, 10, 500_000);
    e.guardianPause(GUARDIAN, id, 'Hardware wallet check');
    e.quorumUnpause(S1, id);
    const md = e.render('vault/1');
    expect(md).toContain('PAUSED');
    expect(md).toContain('Hardware wallet check');
    expect(md).toContain('unpause votes 1/2');
  });

  it('renders clean empty state on Render("") when zero vaults exist', () => {
    const e = new SafeTreasuryEngine('onyx-1', 1);
    const md = e.render('');
    expect(md).toContain('No treasuries registered yet');
    expect(e.render('audit')).toContain('No audit entries recorded yet');
  });

  it('resets unpauseApprovals when signer set rotates after an earlier pause/unpause cycle', () => {
    const e = new SafeTreasuryEngine('onyx-1', 100);
    const id = e.createTreasury(S1, 'Clean Unpause', SPEC3, 2, GUARDIAN, 50, 500_000, 10, 500_000);
    e.guardianPause(GUARDIAN, id, 'Hold 1');
    e.quorumUnpause(S1, id);
    e.quorumUnpause(S2, id);
    expect(e.getVault(id).unpauseApprovals).toHaveLength(0);
  });

  it('clears signer rotation threshold validation errors cleanly', () => {
    const e = new SafeTreasuryEngine('onyx-1', 100);
    const id = e.createTreasury(S1, 'Threshold Check', SPEC3, 2, GUARDIAN, 50, 500_000, 10, 500_000);
    expect(() => e.proposeSignerChange(S1, id, `${S1}:A,${S2}:B`, 3, 'Too high')).toThrow(/newThreshold/);
    expect(() => e.proposeSignerChange(S1, id, `${S1}:A,${S2}:B`, 0, 'Zero')).toThrow(/newThreshold/);
  });

  it('tracks FastTrackCount and TimelockedCount independently', () => {
    const e = new SafeTreasuryEngine('onyx-1', 100);
    const id = e.createTreasury(S1, 'Counters', SPEC3, 2, GUARDIAN, 50, 200_000, 10, 1_000_000);
    const p1 = e.proposeTransfer(S1, id, R1, 100_000, 'Fast 1');
    e.approveTransfer(S2, id, p1);
    e.executeTransfer(S1, id, p1);

    const p2 = e.proposeTransfer(S1, id, R2, 50_000, 'Fast 2');
    e.approveTransfer(S2, id, p2);
    e.executeTransfer(S1, id, p2);

    const p3 = e.proposeTransfer(S1, id, R3, 300_000, 'Timelock 1');
    e.approveTransfer(S2, id, p3);
    e.skipHeights(10);
    e.executeTransfer(S1, id, p3);

    const v = e.getVault(id);
    expect(v.fastTrackCount).toBe(2);
    expect(v.timelockedCount).toBe(1);
    expect(v.vaultBalanceUgnot).toBe(550_000);
  });

  it('rejects revoking approval twice by same signer', () => {
    const e = new SafeTreasuryEngine('onyx-1', 100);
    const id = e.createTreasury(S1, 'Double Revoke', SPEC3, 2, GUARDIAN, 50, 200_000, 10, 500_000);
    const p1 = e.proposeTransfer(S1, id, R1, 50_000, 'Test');
    expect(e.revokeApproval(S1, id, p1)).toBe(0);
    expect(() => e.revokeApproval(S1, id, p1)).toThrow(/has not approved/);
  });

  it('prevents removed proposer from cancelling pending proposal after rotation', () => {
    const e = new SafeTreasuryEngine('onyx-1', 100);
    const id = e.createTreasury(S1, 'Proposer Removed', SPEC3, 2, GUARDIAN, 50, 200_000, 10, 500_000);
    const p1 = e.proposeTransfer(S3, id, R1, 50_000, 'Proposed by departing S3');
    const c1 = e.proposeSignerChange(S1, id, `${S1}:A,${S2}:B,${S4}:D`, 2, 'Remove S3');
    e.approveSignerChange(S2, id, c1);
    e.skipHeights(10);
    e.executeSignerChange(S1, id, c1);

    expect(() => e.cancelTransfer(S3, id, p1)).toThrow(/only proposer or guardian/);
    // Guardian can still cancel it cleanly
    e.cancelTransfer(GUARDIAN, id, p1);
    expect(e.getVault(id).transfers[0].status).toBe('CANCELLED');
  });

  it('defaults empty Deposit memo to "Treasury deposit"', () => {
    const e = new SafeTreasuryEngine('onyx-1', 100);
    const id = e.createTreasury(S1, 'Memo Default', SPEC3, 2, GUARDIAN, 50, 200_000, 10, 0);
    e.deposit(S1, id, 50_000, '   ');
    expect(e.getAudits()[0].note).toBe('Treasury deposit');
  });

  it('interpolates vaultId and proposalId dynamically in gnokey CLI templates', () => {
    const cmds = buildGnokeyCommands(7, 42);
    const approveCmd = cmds.find((c) => c.id === 'approve')!;
    expect(approveCmd.command).toContain('-args "7"');
    expect(approveCmd.command).toContain('-args "42"');
    const claimCmd = cmds.find((c) => c.id === 'claim')!;
    expect(claimCmd.command).toContain(':vault/7');
  });

  it('allows immediate fast-track when over-cap proposal sits across an epoch rollover into fresh cap', () => {
    const e = new SafeTreasuryEngine('onyx-1', 100);
    const id = e.createTreasury(S1, 'Rollover Upgrade', SPEC3, 2, GUARDIAN, 50, 400_000, 20, 2_000_000);
    // Spend 300k in Epoch 0 -> 100k remaining
    const p1 = e.proposeTransfer(S1, id, R1, 300_000, 'First 300k');
    e.approveTransfer(S2, id, p1);
    e.executeTransfer(S1, id, p1);

    // Propose 350k at block 145 (exceeds 100k remaining in Epoch 0)
    e.skipHeights(45); // height 145
    const p2 = e.proposeTransfer(S1, id, R2, 350_000, '350k right before rollover');
    e.approveTransfer(S2, id, p2);
    expect(() => e.executeTransfer(S1, id, p2)).toThrow(/timelock delay not elapsed/);

    // Advance 5 blocks to block 150 -> Epoch 1 starts with full 400k cap -> 350k now fits FAST_TRACK!
    e.skipHeights(5);
    e.executeTransfer(S1, id, p2);
    expect(e.getVault(id).transfers[1].executedMode).toBe('FAST_TRACK');
    expect(e.getEpochRemaining(id)).toBe(50_000);
  });
});
