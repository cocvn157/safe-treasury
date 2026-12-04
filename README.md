# SafeTreasury

**Deterministic M-of-N Threshold Multi-Sig Treasury with Rolling Epoch Spend Caps, Tiered Timelock Queue, Asymmetric Guardian Freeze, Timelocked Signer Rotation & CEI Pull-Claim Disbursements on Gno.land (v0.9 / `onyx-1`).**

- **Live Interactive Workbench:** [https://cocvn157.github.io/safe-treasury/](https://cocvn157.github.io/safe-treasury/)
- **HD Demo Video (MP4):** [https://cdn.jsdelivr.net/gh/cocvn157/safe-treasury@media/safe-treasury-demo.mp4](https://cdn.jsdelivr.net/gh/cocvn157/safe-treasury@media/safe-treasury-demo.mp4)
- **Gno.land Realm Path (`onyx-1`):** `gno.land/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/safetreasury`
- **Gno Realm CI:** Linux `ubuntu-latest` building Gno `v1.8.0` and executing `gno test -root-dir /tmp/gno -v ./realm/safetreasury`

![SafeTreasury Workbench](demo/screenshot.png)

## Why SafeTreasury

Standard DAO multi-sig contracts force every operational payment — whether a small RPC invoice or a treasury-wide grant allocation — through identical governance latency, and lack an emergency circuit breaker that freezes compromise without trapping already-settled beneficiary payouts.

**SafeTreasury** enforces institutional custody controls natively in Gno v0.9 using pure overflow-safe `int64` (`ugnot`) accounting:

1. **M-of-N Threshold Multi-Sig (`CreateTreasury`, `ProposeTransfer`, `ApproveTransfer`, `RevokeApproval`, `CancelTransfer`)**:
   - Validates `2..11` unique BIP-173 Gno addresses (`address.IsValid()`) with `1 <= threshold <= N`.
   - Revoking an approval below threshold resets `QuorumReachedHeight = 0` and `UnlockHeight = 0`, preventing quorum-flash attacks.
2. **Rolling Block-Epoch Spend Cap & Tiered Timelock Queue (`ExecuteTransfer`)**:
   - **Fast-Track Tier**: If `amount <= remainingEpochAllowance`, quorum-approved transfers settle immediately and deduct from the rolling `epochBlocks` allowance.
   - **Timelock Queue Tier**: If `amount > remainingEpochAllowance`, execution strictly requires `runtime.ChainHeight() >= QuorumReachedHeight + timelockBlocks` and exhausts the current epoch cap.
   - **Anti-Split Protection**: Eligibility is evaluated at execution time against live remaining allowance, so splitting an over-cap transfer into two concurrent proposals forces the excess leg into the timelock queue or next rolling block epoch.
3. **Asymmetric Guardian Emergency Freeze / Quorum Unpause (`GuardianPause`, `QuorumUnpause`)**:
   - A designated Security Guardian can freeze `ExecuteTransfer` and `ExecuteSignerChange` in a single block during incident response, and cancel suspicious pending proposals (`CancelTransfer`).
   - Resuming requires full **M-of-N active signer quorum** (`QuorumUnpause`); the Guardian cannot unilaterally unfreeze.
   - **Liveness Guarantee**: Already-executed pull-claim balances remain withdrawable via `Claim` even while the treasury is paused.
4. **Timelocked Signer Rotation (`ProposeSignerChange`, `ApproveSignerChange`, `ExecuteSignerChange`)**:
   - Rotating signers or thresholds always enforces both `M-of-N` quorum approval and full `timelockBlocks` delay.
   - Immediately invalidates approvals from removed signers on all still-pending transfer proposals and re-anchors quorum timestamps.
5. **Checks-Effects-Interactions Pull-Claim Ledger (`Claim`) & SHA-256 Hash-Chained Audit Trail (`Render`)**:
   - `Claim` enforces `cur.Previous().IsUserCall()`, zeroes claimable balances prior to `banker.SendCoins`, and asserts `VaultBalance + TotalClaimable + TotalClaimed == TotalDeposited` on every mutation.
   - Deterministic `Render(path)` exposes `/`, `vault/<id>`, `audit`, and `safety` views alongside `GetVaultJSON` and `GetStatsJSON`.

## Repository Structure

```text
.
├── .github/workflows/gno-ci.yml         # Linux Gno v1.8.0 CI (`gno test -v ./realm/safetreasury`)
├── realm/safetreasury/
│   ├── gnomod.toml                      # Gno v0.9 module manifest
│   ├── safetreasury.gno                 # Core M-of-N treasury, epoch cap, timelock, guardian, CEI claim & Render()
│   └── safetreasury_test.gno            # Comprehensive GnoVM unit tests (incl. banker balance delta & SkipHeights)
├── src/
│   ├── engine/safeTreasuryEngine.ts     # 1:1 deterministic TypeScript state-machine mirror + 6-vector Safety Lab
│   ├── components/                      # Swiss Private Bank Ledger workbench UI
│   └── __tests__/                       # 62 Vitest engine, boundary invariant & React UI tests
├── demo/screenshot.png                  # 1280x720 desktop capture
├── DORAHACKS_SUBMISSION.md              # Hackathon submission summary & onyx-1 gnokey commands
└── LICENSE                              # MIT License
```

## Local Development & Verification

```powershell
# Install dependencies
npm.cmd install

# TypeScript strict check (0 errors)
npx.cmd tsc --noEmit

# Run all 62 Vitest tests (engine parity, boundary invariants, React workbench)
npx.cmd vitest run

# Build production bundle
npm.cmd run build
```

For exact `onyx-1` deployment and interaction commands using `gnokey` (`tavern-builder`), see [DORAHACKS_SUBMISSION.md](DORAHACKS_SUBMISSION.md).

## License

MIT — Copyright (c) 2026 Luu Quoc Trung (`@cocvn157`).
