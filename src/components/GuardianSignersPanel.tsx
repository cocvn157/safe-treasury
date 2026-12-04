import React, { useState } from 'react';
import { Check, Clock, Lock, ShieldAlert, Unlock, Users } from 'lucide-react';
import {
  DEMO_ACTORS,
  SafeTreasuryEngine,
  TreasuryVault,
  shortAddr,
} from '../engine/safeTreasuryEngine';

interface GuardianSignersPanelProps {
  engine: SafeTreasuryEngine;
  vault: TreasuryVault;
  blockHeight: number;
  activeActor: string;
  onSelectActor: (addr: string) => void;
  onAction: (fn: () => string) => void;
}

export const GuardianSignersPanel: React.FC<GuardianSignersPanelProps> = ({
  engine,
  vault,
  blockHeight,
  activeActor,
  onSelectActor,
  onAction,
}) => {
  const [pauseReason, setPauseReason] = useState<string>('Suspicious signer RPC transaction detected');
  const [newThreshold, setNewThreshold] = useState<string>(String(vault.threshold));
  const [rotationMemo, setRotationMemo] = useState<string>('Rotate operations signer to Risk Officer');
  const [newSignersSpec, setNewSignersSpec] = useState<string>(
    [
      `${DEMO_ACTORS.signer1.address}:${DEMO_ACTORS.signer1.label}`,
      `${DEMO_ACTORS.signer2.address}:${DEMO_ACTORS.signer2.label}`,
      `${DEMO_ACTORS.signer4.address}:${DEMO_ACTORS.signer4.label}`,
    ].join(',\n'),
  );

  const activeIsSigner = vault.signers.some((s) => s.address === activeActor);
  const activeIsGuardian = vault.guardian === activeActor;
  const unpauseVotes = engine.getActiveApprovalCount(vault.id, vault.unpauseApprovals);

  const signerLabel = (addr: string): string => {
    const found = vault.signers.find((s) => s.address === addr);
    if (found) return found.label;
    const demo = Object.values(DEMO_ACTORS).find((a) => a.address === addr);
    return demo ? demo.label : shortAddr(addr);
  };

  const handleProposeRotation = (e: React.FormEvent) => {
    e.preventDefault();
    const compactSpec = newSignersSpec
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean)
      .join(',')
      .replace(/,+/g, ',');
    const parsedThreshold = Number.parseInt(newThreshold, 10);
    onAction(() => {
      const id = engine.proposeSignerChange(activeActor, vault.id, compactSpec, parsedThreshold, rotationMemo);
      return `Signer rotation #${id} proposed (${parsedThreshold} threshold, requires ${vault.timelockBlocks}-block timelock)`;
    });
  };

  const sortedChanges = [...vault.signerChanges].sort((a, b) => b.id - a.id);

  return (
    <div className="grid-equal">
      {/* Left: Guardian Asymmetric Emergency Circuit Breaker */}
      <section className="panel" aria-label="Guardian emergency circuit breaker">
        <div className="panel-header">
          <div>
            <h2 className="panel-title">Guardian emergency freeze and quorum unpause</h2>
            <p className="panel-subtitle">
              Asymmetric safety control: one Guardian pauses execution immediately, while resuming requires full {vault.threshold}-of-{vault.signers.length} signer quorum.
            </p>
          </div>
          <span className={`status-chip ${vault.paused ? 'crimson' : 'sage'}`}>
            <span className="dot" />
            {vault.paused ? 'Frozen' : 'Operational'}
          </span>
        </div>

        <div className="table-wrap" style={{ marginBottom: 16 }}>
          <table>
            <tbody>
              <tr>
                <td style={{ color: 'var(--ink-muted)' }}>Security Guardian</td>
                <td className="mono">{vault.guardian}</td>
              </tr>
              <tr>
                <td style={{ color: 'var(--ink-muted)' }}>Blocked while paused</td>
                <td>ExecuteTransfer, ExecuteSignerChange</td>
              </tr>
              <tr>
                <td style={{ color: 'var(--ink-muted)' }}>Always open</td>
                <td>Claim (beneficiary pull withdrawals), CancelTransfer, QuorumUnpause</td>
              </tr>
              {vault.paused && (
                <tr>
                  <td style={{ color: 'var(--ink-muted)' }}>Freeze reason</td>
                  <td style={{ color: 'var(--crimson)', fontWeight: 500 }}>
                    {vault.pauseReason} (since block #{vault.pausedAtHeight})
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {!vault.paused ? (
          <div>
            <div className="field">
              <label className="field-label" htmlFor="pause-reason">
                Incident pause reason
              </label>
              <input
                id="pause-reason"
                className="input"
                value={pauseReason}
                onChange={(e) => setPauseReason(e.target.value)}
              />
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-crimson"
                disabled={!activeIsGuardian || pauseReason.trim().length < 3}
                onClick={() =>
                  onAction(() => {
                    engine.guardianPause(activeActor, vault.id, pauseReason);
                    return `Treasury #${vault.id} paused by Guardian — execution blocked, Claim open`;
                  })
                }
              >
                <ShieldAlert size={15} strokeWidth={1.5} />
                Activate emergency freeze
              </button>
              {!activeIsGuardian && (
                <button
                  type="button"
                  className="btn btn-subtle"
                  onClick={() => {
                    onSelectActor(vault.guardian);
                    onAction(() => {
                      engine.guardianPause(vault.guardian, vault.id, pauseReason);
                      return `Switched to Security Guardian and froze treasury #${vault.id}`;
                    });
                  }}
                >
                  <Lock size={14} strokeWidth={1.5} />
                  Act as Guardian and freeze
                </button>
              )}
            </div>
          </div>
        ) : (
          <div>
            <div className="notice warn" style={{ marginBottom: 12 }}>
              <span>
                Quorum unpause progress: <strong>{unpauseVotes}/{vault.threshold}</strong> active signer votes
              </span>
              <span className="mono">Guardian cannot unpause</span>
            </div>
            <div className="signer-dots" style={{ marginBottom: 12 }}>
              {vault.signers.map((s) => {
                const voted = vault.unpauseApprovals.includes(s.address);
                return (
                  <button
                    key={s.address}
                    type="button"
                    className={`btn btn-sm ${voted ? 'btn-subtle' : 'btn-primary'}`}
                    disabled={voted}
                    onClick={() => {
                      onSelectActor(s.address);
                      onAction(() => {
                        const unpaused = engine.quorumUnpause(s.address, vault.id);
                        return unpaused
                          ? `${s.label} completed quorum — treasury #${vault.id} unfrozen`
                          : `${s.label} voted to unpause (${engine.getActiveApprovalCount(vault.id, vault.unpauseApprovals)}/${vault.threshold})`;
                      });
                    }}
                  >
                    {voted ? <Check size={14} strokeWidth={1.5} /> : <Unlock size={14} strokeWidth={1.5} />}
                    {voted ? `${s.label} voted` : `Vote unpause as ${s.label}`}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* Right: Signer Set & Timelocked Rotation Quorum */}
      <section className="panel" aria-label="Signer set and rotation quorum">
        <div className="panel-header">
          <div>
            <h2 className="panel-title">Signer set and timelocked rotation</h2>
            <p className="panel-subtitle">
              Current roster: Signer Set v{vault.signerVersion} ({vault.threshold}-of-{vault.signers.length}). Rotations enforce a {vault.timelockBlocks}-block delay and invalidate departed signers' pending votes.
            </p>
          </div>
          <span className="status-chip">
            <Users size={13} strokeWidth={1.5} />
            v{vault.signerVersion}
          </span>
        </div>

        <div className="table-wrap" style={{ marginBottom: 16 }}>
          <table>
            <thead>
              <tr>
                <th>Seat</th>
                <th>Label</th>
                <th>Gno address</th>
                <th className="num">Act</th>
              </tr>
            </thead>
            <tbody>
              {vault.signers.map((s, idx) => (
                <tr key={s.address}>
                  <td className="mono">#{idx + 1}</td>
                  <td style={{ fontWeight: 500 }}>{s.label}</td>
                  <td className="mono" style={{ fontSize: 12 }}>
                    {shortAddr(s.address)}
                  </td>
                  <td className="num">
                    <button
                      type="button"
                      className={`btn btn-xs ${activeActor === s.address ? 'btn-primary' : 'btn-subtle'}`}
                      onClick={() => onSelectActor(s.address)}
                    >
                      {activeActor === s.address ? 'Active' : 'Use seat'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {sortedChanges.length > 0 && (
          <div style={{ marginBottom: 16 }}>
            <div className="field-label" style={{ marginBottom: 8 }}>
              Rotation proposals
            </div>
            <div className="proposal-list">
              {sortedChanges.map((sc) => {
                const cnt = engine.getActiveApprovalCount(vault.id, sc.approvals);
                const quorumMet = cnt >= vault.threshold;
                const blocksLeft = sc.unlockHeight > 0 ? Math.max(0, sc.unlockHeight - blockHeight) : vault.timelockBlocks;
                const nextSigner = vault.signers.find((s) => !sc.approvals.includes(s.address));
                const ready = sc.status === 'PENDING' && !vault.paused && quorumMet && blockHeight >= sc.unlockHeight;

                return (
                  <div key={sc.id} className="proposal-card">
                    <div className="proposal-top">
                      <div>
                        <div className="proposal-title">
                          Rotation #{sc.id} · {sc.newThreshold}-of-{sc.newSigners.length}
                        </div>
                        <div className="proposal-meta">
                          <span>{sc.memo}</span>
                          <span className="mono">Approvals {cnt}/{vault.threshold}</span>
                        </div>
                      </div>
                      <span className={`status-chip ${sc.status === 'EXECUTED' ? 'sage' : 'copper'}`}>
                        {sc.status === 'EXECUTED'
                          ? `Executed #${sc.executedHeight}`
                          : quorumMet
                            ? blocksLeft > 0
                              ? `${blocksLeft} blk left`
                              : 'Ready to rotate'
                            : 'Awaiting quorum'}
                      </span>
                    </div>

                    {sc.status === 'PENDING' && (
                      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                        {!quorumMet && nextSigner && (
                          <button
                            type="button"
                            className="btn btn-sm btn-subtle"
                            onClick={() => {
                              onSelectActor(nextSigner.address);
                              onAction(() => {
                                const c = engine.approveSignerChange(nextSigner.address, vault.id, sc.id);
                                return `${nextSigner.label} approved rotation #${sc.id} (${c}/${vault.threshold})`;
                              });
                            }}
                          >
                            Approve as {nextSigner.label}
                          </button>
                        )}
                        {quorumMet && blocksLeft > 0 && (
                          <button
                            type="button"
                            className="btn btn-sm btn-copper"
                            onClick={() =>
                              onAction(() => {
                                const h = engine.skipHeights(blocksLeft);
                                return `Advanced +${blocksLeft} blocks to #${h} — signer rotation #${sc.id} unlocked`;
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
                          disabled={!activeIsSigner || !ready}
                          onClick={() =>
                            onAction(() => {
                              const ver = engine.executeSignerChange(activeActor, vault.id, sc.id);
                              return `Signer set rotated to v${ver} by ${signerLabel(activeActor)}`;
                            })
                          }
                        >
                          Execute rotation
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <form onSubmit={handleProposeRotation}>
          <div className="field">
            <label className="field-label" htmlFor="rot-signers">
              New signer roster (one address:Label per line)
            </label>
            <textarea
              id="rot-signers"
              className="textarea"
              value={newSignersSpec}
              onChange={(e) => setNewSignersSpec(e.target.value)}
            />
          </div>
          <div className="form-row-2">
            <div className="field">
              <label className="field-label" htmlFor="rot-threshold">
                New threshold (M)
              </label>
              <input
                id="rot-threshold"
                className="input mono"
                value={newThreshold}
                onChange={(e) => setNewThreshold(e.target.value)}
              />
            </div>
            <div className="field">
              <label className="field-label" htmlFor="rot-memo">
                Rotation rationale
              </label>
              <input
                id="rot-memo"
                className="input"
                value={rotationMemo}
                onChange={(e) => setRotationMemo(e.target.value)}
              />
            </div>
          </div>
          <button type="submit" className="btn btn-primary" disabled={!activeIsSigner}>
            Propose signer rotation
          </button>
        </form>
      </section>
    </div>
  );
};
