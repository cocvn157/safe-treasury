import React, { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Clock,
  Coins,
  Plus,
  RotateCcw,
  ShieldAlert,
  XCircle,
} from 'lucide-react';
import {
  DEMO_ACTORS,
  EpochSnapshot,
  SafeTreasuryEngine,
  TreasuryVault,
  formatUgnot,
  shortAddr,
  shortDigest,
} from '../engine/safeTreasuryEngine';
import { EpochDispatchChart } from './EpochDispatchChart';

interface TreasuryDeskProps {
  engine: SafeTreasuryEngine;
  vault: TreasuryVault;
  epoch: EpochSnapshot;
  blockHeight: number;
  activeActor: string;
  onSelectActor: (addr: string) => void;
  onAction: (fn: () => string) => void;
}

export const TreasuryDesk: React.FC<TreasuryDeskProps> = ({
  engine,
  vault,
  epoch,
  blockHeight,
  activeActor,
  onSelectActor,
  onAction,
}) => {
  const [recipient, setRecipient] = useState<string>(DEMO_ACTORS.recipient2.address);
  const [amountInput, setAmountInput] = useState<string>('150000');
  const [memo, setMemo] = useState<string>('Security telemetry indexer Q1');
  const [depositInput, setDepositInput] = useState<string>('500000');
  const [depositMemo, setDepositMemo] = useState<string>('Protocol fee treasury top-up');
  const [showDeposit, setShowDeposit] = useState<boolean>(false);

  const parsedAmount = Number.parseInt(amountInput.replace(/,/g, ''), 10);
  const validAmount = Number.isSafeInteger(parsedAmount) && parsedAmount > 0;
  const isFastTrackPreview = validAmount && parsedAmount <= epoch.epochRemainingUgnot;
  const activeIsSigner = vault.signers.some((s) => s.address === activeActor);
  const activeIsGuardian = vault.guardian === activeActor;

  const sortedTransfers = [...vault.transfers].sort((a, b) => b.id - a.id);

  const handlePropose = (e: React.FormEvent) => {
    e.preventDefault();
    onAction(() => {
      const id = engine.proposeTransfer(activeActor, vault.id, recipient, parsedAmount, memo);
      setMemo('');
      return `Proposal #${id} created for ${formatUgnot(parsedAmount)} (1/${vault.threshold} approvals)`;
    });
  };

  const handleDeposit = (e: React.FormEvent) => {
    e.preventDefault();
    const depAmt = Number.parseInt(depositInput.replace(/,/g, ''), 10);
    onAction(() => {
      const digest = engine.deposit(activeActor, vault.id, depAmt, depositMemo);
      setShowDeposit(false);
      return `Deposited ${formatUgnot(depAmt)} — receipt ${shortDigest(digest)}`;
    });
  };

  const signerLabel = (addr: string): string => {
    const found = vault.signers.find((s) => s.address === addr);
    if (found) return found.label;
    const demo = Object.values(DEMO_ACTORS).find((a) => a.address === addr);
    return demo ? demo.label : shortAddr(addr);
  };

  return (
    <div>
      {vault.paused && (
        <div className="notice error" role="alert">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <ShieldAlert size={16} strokeWidth={1.5} />
            <span>
              <strong>Treasury paused by Guardian</strong> ({vault.pauseReason}) — new transfer execution and signer rotation are blocked. Pull-claim withdrawals remain open.
            </span>
          </div>
          <span className="mono" style={{ fontSize: 12 }}>
            Unpause votes {engine.getActiveApprovalCount(vault.id, vault.unpauseApprovals)}/{vault.threshold}
          </span>
        </div>
      )}

      {/* Accounting KPI Strip */}
      <div className="kpi-strip">
        <div className="kpi-card">
          <span className="kpi-label">Custody balance</span>
          <span className="kpi-value">{vault.vaultBalanceUgnot.toLocaleString('en-US')}</span>
          <span className="kpi-meta mono">
            ugnot of {vault.totalDepositedUgnot.toLocaleString('en-US')} deposited
          </span>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Epoch fast-track remaining</span>
          <span className={`kpi-value ${epoch.epochRemainingUgnot === 0 ? 'copper' : 'steel'}`}>
            {epoch.epochRemainingUgnot.toLocaleString('en-US')}
          </span>
          <span className="kpi-meta">
            Epoch #{epoch.epochIndex} · resets in {epoch.blocksRemaining} blocks
          </span>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Quorum and timelock</span>
          <span className="kpi-value">
            {vault.threshold}-of-{vault.signers.length}
          </span>
          <span className="kpi-meta">
            Signer set v{vault.signerVersion} · {vault.timelockBlocks}-block over-cap delay
          </span>
        </div>
        <div className="kpi-card">
          <span className="kpi-label">Pull-claim pending</span>
          <span className="kpi-value copper">{vault.totalClaimableUgnot.toLocaleString('en-US')}</span>
          <span className="kpi-meta">
            {vault.totalClaimedUgnot.toLocaleString('en-US')} ugnot claimed to date
          </span>
        </div>
      </div>

      {/* Primary Visual Moment: Rolling Epoch Dispatch Gauge */}
      <EpochDispatchChart vault={vault} epoch={epoch} blockHeight={blockHeight} />

      {/* Asymmetric 2-Column Operational Desk */}
      <div className="grid-desk">
        {/* Left: Transfer Queue & M-of-N Execution Ledger */}
        <section className="panel" aria-label="Transfer queue and multi-sig approvals">
          <div className="panel-header">
            <div>
              <h2 className="panel-title">Transfer queue and M-of-N approvals</h2>
              <p className="panel-subtitle">
                Switch active signer in the sidebar or use one-click seat approvals to test fast-track vs timelock settlement.
              </p>
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              <span className="status-chip steel">
                {vault.fastTrackCount} fast-track
              </span>
              <span className="status-chip copper">
                {vault.timelockedCount} timelocked
              </span>
            </div>
          </div>

          {sortedTransfers.length === 0 ? (
            <p style={{ color: 'var(--ink-muted)', margin: 0 }}>
              No transfer proposals submitted for this treasury yet.
            </p>
          ) : (
            <div className="proposal-list">
              {sortedTransfers.map((p) => {
                const activeApprovals = engine.getActiveApprovalCount(vault.id, p.approvals);
                const quorumMet = activeApprovals >= vault.threshold;
                const fitsEpoch = p.amountUgnot <= epoch.epochRemainingUgnot;
                const blocksLeft = p.unlockHeight > 0 ? Math.max(0, p.unlockHeight - blockHeight) : vault.timelockBlocks;
                const canExecuteNow =
                  p.status === 'PENDING' &&
                  !vault.paused &&
                  quorumMet &&
                  vault.vaultBalanceUgnot >= p.amountUgnot &&
                  (fitsEpoch || (p.quorumReachedHeight > 0 && blockHeight >= p.unlockHeight));

                const actorApproved = p.approvals.includes(activeActor);
                const actorCanCancel =
                  p.status === 'PENDING' &&
                  ((activeActor === p.proposer && activeIsSigner) || activeIsGuardian);

                const nextUnapprovedSigner = vault.signers.find((s) => !p.approvals.includes(s.address));

                return (
                  <article
                    key={p.id}
                    className={`proposal-card ${p.status === 'PENDING' && !fitsEpoch ? 'timelocked' : ''}`}
                    data-testid={`proposal-card-${p.id}`}
                  >
                    <div className="proposal-top">
                      <div>
                        <div className="proposal-title">
                          #{p.id} · {p.memo}
                        </div>
                        <div className="proposal-meta">
                          <span>To {signerLabel(p.recipient)}</span>
                          <span className="mono">{shortAddr(p.recipient)}</span>
                          <span className="mono">Proposed #{p.createdHeight}</span>
                        </div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div className="mono" style={{ fontSize: 16, fontWeight: 600 }}>
                          {formatUgnot(p.amountUgnot)}
                        </div>
                        <div style={{ marginTop: 4 }}>
                          {p.status === 'PENDING' && fitsEpoch && (
                            <span className="status-chip steel">
                              <span className="dot" />
                              Fast-track tier
                            </span>
                          )}
                          {p.status === 'PENDING' && !fitsEpoch && (
                            <span className="status-chip copper">
                              <Clock size={12} strokeWidth={1.5} />
                              {quorumMet
                                ? blocksLeft > 0
                                  ? `Timelock · ${blocksLeft} blk left`
                                  : 'Timelock unlocked'
                                : `Timelock (+${vault.timelockBlocks} blk after quorum)`}
                            </span>
                          )}
                          {p.status === 'EXECUTED' && (
                            <span className="status-chip sage">
                              <Check size={12} strokeWidth={1.5} />
                              Executed · {p.executedMode === 'FAST_TRACK' ? 'Fast-track' : 'Timelocked'}
                            </span>
                          )}
                          {p.status === 'CANCELLED' && (
                            <span className="status-chip">
                              <XCircle size={12} strokeWidth={1.5} />
                              Cancelled
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Signer approval seats */}
                    <div className="signer-dots">
                      <span className="mono" style={{ fontSize: 12, color: 'var(--ink-secondary)', marginRight: 4 }}>
                        Approvals {activeApprovals}/{vault.threshold}
                      </span>
                      {vault.signers.map((s) => {
                        const signed = p.approvals.includes(s.address);
                        return (
                          <span key={s.address} className={`seat-badge ${signed ? 'signed' : ''}`}>
                            {s.label}
                          </span>
                        );
                      })}
                      {p.status === 'EXECUTED' && p.receiptDigest && (
                        <span className="mono" style={{ fontSize: 11, color: 'var(--ink-muted)', marginLeft: 'auto' }}>
                          Receipt {shortDigest(p.receiptDigest)}
                        </span>
                      )}
                    </div>

                    {p.status === 'PENDING' && (
                      <div className="proposal-actions">
                        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                          {activeIsSigner && !actorApproved && (
                            <button
                              type="button"
                              className="btn btn-sm"
                              onClick={() =>
                                onAction(() => {
                                  const cnt = engine.approveTransfer(activeActor, vault.id, p.id);
                                  return `Approved proposal #${p.id} (${cnt}/${vault.threshold} quorum)`;
                                })
                              }
                            >
                              <Check size={14} strokeWidth={1.5} />
                              Approve as {signerLabel(activeActor)}
                            </button>
                          )}

                          {!quorumMet && nextUnapprovedSigner && nextUnapprovedSigner.address !== activeActor && (
                            <button
                              type="button"
                              className="btn btn-sm btn-subtle"
                              onClick={() => {
                                onSelectActor(nextUnapprovedSigner.address);
                                onAction(() => {
                                  const cnt = engine.approveTransfer(nextUnapprovedSigner.address, vault.id, p.id);
                                  return `${nextUnapprovedSigner.label} approved proposal #${p.id} (${cnt}/${vault.threshold})`;
                                });
                              }}
                            >
                              Co-sign as {nextUnapprovedSigner.label}
                            </button>
                          )}

                          {activeIsSigner && actorApproved && (
                            <button
                              type="button"
                              className="btn btn-sm btn-subtle"
                              onClick={() =>
                                onAction(() => {
                                  const cnt = engine.revokeApproval(activeActor, vault.id, p.id);
                                  return `Revoked approval on proposal #${p.id} (${cnt}/${vault.threshold})`;
                                })
                              }
                            >
                              <RotateCcw size={13} strokeWidth={1.5} />
                              Revoke
                            </button>
                          )}

                          {actorCanCancel && (
                            <button
                              type="button"
                              className="btn btn-sm btn-subtle"
                              onClick={() =>
                                onAction(() => {
                                  engine.cancelTransfer(activeActor, vault.id, p.id);
                                  return `Cancelled proposal #${p.id}`;
                                })
                              }
                            >
                              Cancel
                            </button>
                          )}
                        </div>

                        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                          {p.status === 'PENDING' && quorumMet && !fitsEpoch && blocksLeft > 0 && (
                            <button
                              type="button"
                              className="btn btn-sm btn-copper"
                              onClick={() =>
                                onAction(() => {
                                  const nextH = engine.skipHeights(blocksLeft);
                                  return `Advanced +${blocksLeft} blocks to #${nextH} — proposal #${p.id} timelock unlocked`;
                                })
                              }
                            >
                              <Clock size={14} strokeWidth={1.5} />
                              Advance +{blocksLeft} blk
                            </button>
                          )}

                          <button
                            type="button"
                            className="btn btn-sm btn-primary"
                            disabled={!activeIsSigner || !canExecuteNow}
                            onClick={() =>
                              onAction(() => {
                                const digest = engine.executeTransfer(activeActor, vault.id, p.id);
                                return `Executed proposal #${p.id} (${fitsEpoch ? 'FAST_TRACK' : 'TIMELOCKED'}) — receipt ${shortDigest(digest)}`;
                              })
                            }
                          >
                            <ArrowUpRight size={14} strokeWidth={1.5} />
                            {fitsEpoch ? 'Execute fast-track' : 'Execute timelocked'}
                          </button>
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Right Column: Propose Transfer + Deposit + Pull-Claim Ledger */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <section className="panel" style={{ marginBottom: 0 }}>
            <div className="panel-header" style={{ marginBottom: 12 }}>
              <div>
                <h2 className="panel-title">Propose transfer</h2>
                <p className="panel-subtitle">
                  Active caller: {signerLabel(activeActor)} ({activeIsSigner ? 'active signer' : 'non-signer'})
                </p>
              </div>
              <button
                type="button"
                className="btn btn-sm btn-subtle"
                onClick={() => setShowDeposit((v) => !v)}
              >
                <Plus size={14} strokeWidth={1.5} />
                Deposit ugnot
              </button>
            </div>

            {showDeposit && (
              <form
                onSubmit={handleDeposit}
                style={{
                  padding: 12,
                  borderRadius: 10,
                  background: 'var(--bg-subtle)',
                  border: '1px solid var(--border-hairline)',
                  marginBottom: 14,
                }}
              >
                <div className="form-row-2">
                  <div className="field" style={{ marginBottom: 8 }}>
                    <label className="field-label" htmlFor="dep-amount">
                      Deposit amount (ugnot)
                    </label>
                    <input
                      id="dep-amount"
                      className="input mono"
                      value={depositInput}
                      onChange={(e) => setDepositInput(e.target.value)}
                    />
                  </div>
                  <div className="field" style={{ marginBottom: 8 }}>
                    <label className="field-label" htmlFor="dep-memo">
                      Memo
                    </label>
                    <input
                      id="dep-memo"
                      className="input"
                      value={depositMemo}
                      onChange={(e) => setDepositMemo(e.target.value)}
                    />
                  </div>
                </div>
                <button type="submit" className="btn btn-sm btn-primary">
                  <Coins size={14} strokeWidth={1.5} />
                  Credit treasury balance
                </button>
              </form>
            )}

            <form onSubmit={handlePropose}>
              <div className="field">
                <label className="field-label" htmlFor="prop-recipient">
                  <span>Recipient address</span>
                  <span className="mono" style={{ color: 'var(--ink-muted)' }}>
                    Bech32 g1...
                  </span>
                </label>
                <select
                  id="prop-recipient-preset"
                  aria-label="Recipient preset"
                  className="select"
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                >
                  <option value={DEMO_ACTORS.recipient1.address}>
                    {DEMO_ACTORS.recipient1.label} ({shortAddr(DEMO_ACTORS.recipient1.address)})
                  </option>
                  <option value={DEMO_ACTORS.recipient2.address}>
                    {DEMO_ACTORS.recipient2.label} ({shortAddr(DEMO_ACTORS.recipient2.address)})
                  </option>
                  <option value={DEMO_ACTORS.recipient3.address}>
                    {DEMO_ACTORS.recipient3.label} ({shortAddr(DEMO_ACTORS.recipient3.address)})
                  </option>
                </select>
              </div>

              <div className="field">
                <label className="field-label" htmlFor="prop-amount">
                  <span>Amount (ugnot)</span>
                  <span className="mono" style={{ color: 'var(--ink-muted)' }}>
                    Cap left {epoch.epochRemainingUgnot.toLocaleString('en-US')}
                  </span>
                </label>
                <input
                  id="prop-amount"
                  className="input mono"
                  value={amountInput}
                  onChange={(e) => setAmountInput(e.target.value)}
                  placeholder="150000"
                />
                <div className="preset-row" style={{ marginTop: 4, marginBottom: 0 }}>
                  <button
                    type="button"
                    className="btn btn-xs btn-subtle mono"
                    onClick={() => setAmountInput('150000')}
                  >
                    150k fast
                  </button>
                  <button
                    type="button"
                    className="btn btn-xs btn-subtle mono"
                    onClick={() => setAmountInput('280000')}
                  >
                    280k cap edge
                  </button>
                  <button
                    type="button"
                    className="btn btn-xs btn-subtle mono"
                    onClick={() => setAmountInput('650000')}
                  >
                    650k timelock
                  </button>
                </div>
              </div>

              <div className={`tier-preview ${validAmount ? (isFastTrackPreview ? 'fast' : 'locked') : ''}`}>
                {!validAmount
                  ? 'Enter a positive integer ugnot amount to preview execution tier.'
                  : isFastTrackPreview
                    ? `Fast-track eligible: ${formatUgnot(parsedAmount)} fits within remaining ${formatUgnot(epoch.epochRemainingUgnot)} epoch allowance.`
                    : `Timelock required: ${formatUgnot(parsedAmount)} exceeds remaining ${formatUgnot(epoch.epochRemainingUgnot)} epoch cap and must wait ${vault.timelockBlocks} blocks after ${vault.threshold}-of-${vault.signers.length} quorum.`}
              </div>

              <div className="field">
                <label className="field-label" htmlFor="prop-memo">
                  Disbursement memo
                </label>
                <input
                  id="prop-memo"
                  className="input"
                  value={memo}
                  onChange={(e) => setMemo(e.target.value)}
                  placeholder="Milestone invoice or grant tranche"
                />
              </div>

              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: '100%' }}
                disabled={!activeIsSigner || !validAmount || memo.trim().length < 2}
              >
                Propose and cast 1st approval
              </button>
              {!activeIsSigner && (
                <p style={{ margin: '8px 0 0', fontSize: 12, color: 'var(--copper)' }}>
                  Switch to an active signer in the sidebar to submit transfer proposals.
                </p>
              )}
            </form>
          </section>

          {/* Pull-Claim Disbursement Ledger */}
          <section className="panel" style={{ marginBottom: 0 }}>
            <div className="panel-header" style={{ marginBottom: 12 }}>
              <div>
                <h2 className="panel-title">Pull-claim disbursement ledger</h2>
                <p className="panel-subtitle">
                  Checks-Effects-Interactions pull withdrawals remain operational even while paused.
                </p>
              </div>
              <span className="status-chip sage">CEI open</span>
            </div>

            {vault.beneficiaries.length === 0 ? (
              <p style={{ margin: 0, fontSize: 13, color: 'var(--ink-muted)' }}>
                Execute a transfer proposal to credit a beneficiary pull-claim balance.
              </p>
            ) : (
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Beneficiary</th>
                      <th className="num">Claimable</th>
                      <th className="num">Claimed</th>
                      <th className="num">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {vault.beneficiaries.map((addr) => {
                      const claimable = engine.getClaimable(vault.id, addr);
                      const claimed = engine.getClaimed(vault.id, addr);
                      return (
                        <tr key={addr}>
                          <td>
                            <div style={{ fontWeight: 500 }}>{signerLabel(addr)}</div>
                            <div className="mono" style={{ fontSize: 11, color: 'var(--ink-muted)' }}>
                              {shortAddr(addr)}
                            </div>
                          </td>
                          <td className="num">{claimable.toLocaleString('en-US')}</td>
                          <td className="num" style={{ color: 'var(--ink-muted)' }}>
                            {claimed.toLocaleString('en-US')}
                          </td>
                          <td className="num">
                            <button
                              type="button"
                              className="btn btn-xs btn-primary"
                              disabled={claimable <= 0}
                              onClick={() => {
                                onSelectActor(addr);
                                onAction(() => {
                                  const paid = engine.claim(addr, vault.id);
                                  return `${signerLabel(addr)} claimed ${formatUgnot(paid)} via CEI Claim`;
                                });
                              }}
                            >
                              Claim
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
