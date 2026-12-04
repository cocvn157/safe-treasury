# DoraHacks Submission — SafeTreasury (Gnome Tavern Hackathon | Gno.land)

- **Project Name:** SafeTreasury
- **Tagline:** Deterministic M-of-N threshold multi-sig treasury on Gno.land with rolling block-epoch spend caps, tiered fast-track vs timelock execution queue, asymmetric Guardian emergency freeze with quorum unpause, timelocked signer rotation, and CEI pull-claim disbursements.
- **GitHub Repository:** `https://github.com/cocvn157/safe-treasury`
- **Live Interactive Workbench:** `https://cocvn157.github.io/safe-treasury/`
- **Demo Video (MP4):** `https://cdn.jsdelivr.net/gh/cocvn157/safe-treasury@media/safe-treasury-demo.mp4`
- **Gno.land Realm Path (`onyx-1`):** `gno.land/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/safetreasury`
- **Builder Key:** `g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4` (`tavern-builder` / `@cocvn157`)
- **License:** MIT (`2026 Luu Quoc Trung (@cocvn157)`)

---

## Problem & Architecture

DAO treasuries on-chain face an operational trade-off between speed and custody safety: imposing long timelocks on routine infrastructure bills slows operations, while permitting instant multi-sig transfers exposes the entire treasury balance to compromised signer keys.

**SafeTreasury** resolves this trade-off deterministically on Gno.land v0.9 (`realm/safetreasury/safetreasury.gno`):

1. **M-of-N Signer Quorum & Strict Validation (`CreateTreasury`, `ProposeTransfer`, `ApproveTransfer`, `RevokeApproval`, `CancelTransfer`)**:
   - Enforces `2..11` unique BIP-173 Gno addresses, `1 <= threshold <= N`, EOA-only `cur.Previous().IsUserCall()`, duplicate-approval rejection, and quorum timestamp reset whenever `RevokeApproval` drops approvals below threshold.
2. **Rolling Block-Epoch Spend Cap & Tiered Dispatch (`ExecuteTransfer`)**:
   - Each treasury defines `epochBlocks` (window length) and `epochCapUgnot` (per-epoch fast-track allowance).
   - **Fast-Track Tier (`FAST_TRACK`)**: Transfers `<= remainingEpochAllowance` execute immediately upon M-of-N quorum.
   - **Timelock Queue Tier (`TIMELOCKED`)**: Transfers exceeding remaining allowance strictly wait `timelockBlocks` after `QuorumReachedHeight`. Because live remaining allowance is re-evaluated at execution time, splitting an over-cap spend across concurrent proposals cannot bypass the timelock queue.
3. **Asymmetric Guardian Emergency Freeze & Quorum Unpause (`GuardianPause`, `QuorumUnpause`)**:
   - The Security Guardian can freeze `ExecuteTransfer` and `ExecuteSignerChange` in a single block and cancel suspicious pending proposals.
   - Unfreezing strictly requires **M-of-N active signer quorum** (Guardian cannot unilaterally unpause).
   - Already-executed pull-claim balances remain withdrawable via `Claim` even during an active Guardian freeze.
4. **Timelocked Signer Rotation Quorum (`ProposeSignerChange`, `ApproveSignerChange`, `ExecuteSignerChange`)**:
   - Always enforces both M-of-N approval and `timelockBlocks` delay.
   - Automatically invalidates approvals cast by removed signers on open pending proposals so departed keys cannot execute stale proposals.
5. **Checks-Effects-Interactions Pull-Claim Ledger (`Claim`) & Audit Verification**:
   - Asserts `VaultBalanceUgnot + TotalClaimableUgnot + TotalClaimedUgnot == TotalDepositedUgnot` on every state change, hash-chains SHA-256 receipts & audit logs, and renders complete Gnoweb markdown via `Render(path)` (`/`, `vault/<id>`, `audit`, `safety`) plus `GetVaultJSON` and `GetStatsJSON`.
6. **Verification & Workbench**:
   - Linux GitHub Actions CI building Gno `v1.8.0` and executing `gno test -root-dir /tmp/gno -v ./realm/safetreasury`.
   - Swiss Private Bank Ledger interactive workbench (`src/`) with a 1:1 deterministic TypeScript mirror, bespoke Rolling Epoch Allowance & Tiered Dispatch SVG Gauge, live `gnoweb Render(path)` preview, 6-vector Adversarial Safety Lab, `62` Vitest tests, `tsc --noEmit` 0 errors, and Playwright Chrome desktop (`1280×720`) & mobile (`390×844`) verification (`0` console errors, `0` horizontal overflow).

---

## Exact `onyx-1` Deployment & Call Commands (`tavern-builder`)

```powershell
# 1. Deploy SafeTreasury Gno v0.9 realm to onyx-1
gnokey maketx addpkg `
  -pkgpath "gno.land/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/safetreasury" `
  -pkgdir ".\realm\safetreasury" `
  -max-deposit "50000000ugnot" `
  -gas-fee 100000ugnot -gas-wanted 8000000 `
  -chainid "onyx-1" -remote "https://rpc.onyx.testnets.gno.land:443" `
  tavern-builder
```

```powershell
# 2. Initialize 2-of-3 treasury (50-block rolling epoch, 500k ugnot fast-track cap, 20-block timelock, 2.5M initial deposit)
gnokey maketx call `
  -pkgpath "gno.land/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/safetreasury" `
  -func "CreateTreasury" `
  -args "Gno Ecosystem Operations Treasury" `
  -args "g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5:Lead Treasurer,g1ecely4gjy0yl6s9kt409ll330q9hk2lj9ls3ec:Core Engineer,g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4:Operations" `
  -args "2" `
  -args "g10p5yt46ypn5wey48zqevauwjlyaghh5vtdz7yg" `
  -args "50" `
  -args "500000" `
  -args "20" `
  -send "2500000ugnot" `
  -gas-fee 100000ugnot -gas-wanted 8000000 `
  -chainid "onyx-1" -remote "https://rpc.onyx.testnets.gno.land:443" `
  tavern-builder
```

```powershell
# 3. Propose fast-track transfer (350,000 ugnot <= 500,000 epoch cap)
gnokey maketx call `
  -pkgpath "gno.land/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/safetreasury" `
  -func "ProposeTransfer" `
  -args "1" `
  -args "g1us8428u2a5satrlxzagqqa5m6vmuze025anjlj" `
  -args "350000" `
  -args "Core RPC infrastructure grant" `
  -gas-fee 100000ugnot -gas-wanted 5000000 `
  -chainid "onyx-1" -remote "https://rpc.onyx.testnets.gno.land:443" `
  tavern-builder
```

```powershell
# 4. Second active signer approves & executes transfer (into pull-claim ledger)
gnokey maketx call `
  -pkgpath "gno.land/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/safetreasury" `
  -func "ApproveTransfer" `
  -args "1" `
  -args "1" `
  -gas-fee 100000ugnot -gas-wanted 5000000 `
  -chainid "onyx-1" -remote "https://rpc.onyx.testnets.gno.land:443" `
  tavern-builder

gnokey maketx call `
  -pkgpath "gno.land/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/safetreasury" `
  -func "ExecuteTransfer" `
  -args "1" `
  -args "1" `
  -gas-fee 100000ugnot -gas-wanted 6000000 `
  -chainid "onyx-1" -remote "https://rpc.onyx.testnets.gno.land:443" `
  tavern-builder
```

```powershell
# 5. Beneficiary withdraws settled disbursement via CEI Claim (operational even while paused)
gnokey maketx call `
  -pkgpath "gno.land/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/safetreasury" `
  -func "Claim" `
  -args "1" `
  -gas-fee 100000ugnot -gas-wanted 5000000 `
  -chainid "onyx-1" -remote "https://rpc.onyx.testnets.gno.land:443" `
  tavern-builder
```

```powershell
# 6. Guardian emergency freeze & M-of-N signer quorum unpause
gnokey maketx call `
  -pkgpath "gno.land/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/safetreasury" `
  -func "GuardianPause" `
  -args "1" `
  -args "Suspicious signer RPC activity detected" `
  -gas-fee 100000ugnot -gas-wanted 5000000 `
  -chainid "onyx-1" -remote "https://rpc.onyx.testnets.gno.land:443" `
  tavern-builder

gnokey maketx call `
  -pkgpath "gno.land/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/safetreasury" `
  -func "QuorumUnpause" `
  -args "1" `
  -gas-fee 100000ugnot -gas-wanted 5000000 `
  -chainid "onyx-1" -remote "https://rpc.onyx.testnets.gno.land:443" `
  tavern-builder
```

```powershell
# 7. Query deterministic gnoweb Render("vault/1")
gnokey query vm/qrender `
  -data "gno.land/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/safetreasury:vault/1" `
  -remote "https://rpc.onyx.testnets.gno.land:443"
```
