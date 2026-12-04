import React from 'react';
import { EpochSnapshot, TreasuryVault, formatUgnot } from '../engine/safeTreasuryEngine';

interface EpochDispatchChartProps {
  vault: TreasuryVault;
  epoch: EpochSnapshot;
  blockHeight: number;
}

export const EpochDispatchChart: React.FC<EpochDispatchChartProps> = ({ vault, epoch, blockHeight }) => {
  const cap = Math.max(1, epoch.epochCapUgnot);
  const spentPct = Math.min(100, Math.round((epoch.epochSpentUgnot / cap) * 100));
  const remPct = Math.max(0, 100 - spentPct);
  const blockPct = Math.min(100, Math.round((epoch.blocksElapsed / Math.max(1, epoch.epochBlocks)) * 100));

  const pendingTransfers = vault.transfers.filter((t) => t.status === 'PENDING');
  const conserved =
    vault.vaultBalanceUgnot + vault.totalClaimableUgnot + vault.totalClaimedUgnot === vault.totalDepositedUgnot;

  const trackX = 24;
  const trackW = 732;
  const capLineX = trackX + Math.round(trackW * 0.72); // 72% marks 100% of Epoch Cap; right 28% is Over-Cap Timelock Zone
  const spentW = Math.round(((capLineX - trackX) * spentPct) / 100);
  const remW = Math.max(0, capLineX - trackX - spentW);
  const overZoneW = trackX + trackW - capLineX;

  return (
    <section className="panel" aria-label="Rolling epoch allowance and timelock routing gauge">
      <div className="panel-header" style={{ marginBottom: 12 }}>
        <div>
          <h2 className="panel-title">Rolling epoch allowance and tiered dispatch routing</h2>
          <p className="panel-subtitle">
            Under-cap transfers settle on quorum; over-cap transfers wait {vault.timelockBlocks} blocks in the timelock queue.
          </p>
        </div>
        <span className={`status-chip ${vault.paused ? 'crimson' : 'sage'}`}>
          <span className="dot" />
          {vault.paused ? 'Execution frozen by Guardian' : `Epoch #${epoch.epochIndex} active`}
        </span>
      </div>

      <div className="epoch-svg-wrap">
        <svg
          className="epoch-svg"
          viewBox="0 0 780 176"
          role="img"
          aria-label={`Epoch ${epoch.epochIndex} allowance gauge: ${epoch.epochSpentUgnot} ugnot spent of ${epoch.epochCapUgnot} ugnot cap`}
        >
          {/* Tier Zone Labels */}
          <text x={trackX} y="18" fill="#3f5049" fontSize="11" fontWeight="500" fontFamily="IBM Plex Sans, sans-serif">
            Fast-track spend allowance ({formatUgnot(epoch.epochCapUgnot)} per {epoch.epochBlocks} blocks)
          </text>
          <text
            x={capLineX + 10}
            y="18"
            fill="#b45309"
            fontSize="11"
            fontWeight="500"
            fontFamily="IBM Plex Sans, sans-serif"
          >
            Over-cap timelock queue (+{vault.timelockBlocks} blocks)
          </text>

          {/* Main Allowance Track */}
          <rect
            x={trackX}
            y="28"
            width={trackW}
            height="32"
            rx="6"
            fill="#efece5"
            stroke="rgba(20, 35, 29, 0.14)"
          />

          {/* Spent portion */}
          {spentW > 0 && (
            <rect x={trackX} y="28" width={spentW} height="32" rx="6" fill="#14231d" />
          )}

          {/* Remaining Fast-track capacity */}
          {remW > 0 && (
            <rect
              x={trackX + spentW}
              y="28"
              width={remW}
              height="32"
              fill="#edf3fc"
              stroke="#bdd1f6"
            />
          )}

          {/* Over-cap Timelock zone */}
          <rect
            x={capLineX}
            y="28"
            width={overZoneW}
            height="32"
            rx="4"
            fill="#fdf3e7"
            stroke="#e8c49a"
          />

          {/* Cap Boundary Line */}
          <line x1={capLineX} y1="22" x2={capLineX} y2="68" stroke="#b45309" strokeWidth="2" strokeDasharray="3 2" />

          {/* Inside bar labels */}
          {spentW > 95 && (
            <text
              x={trackX + 10}
              y="48"
              fill="#ffffff"
              fontSize="11"
              fontFamily="IBM Plex Mono, monospace"
            >
              Spent {spentPct}%
            </text>
          )}
          {remW > 110 && (
            <text
              x={trackX + spentW + 10}
              y="48"
              fill="#1d4ed8"
              fontSize="11"
              fontWeight="500"
              fontFamily="IBM Plex Mono, monospace"
            >
              Fast-track {remPct}% ({epoch.epochRemainingUgnot.toLocaleString('en-US')})
            </text>
          )}
          <text
            x={capLineX + 10}
            y="48"
            fill="#92400e"
            fontSize="11"
            fontWeight="500"
            fontFamily="IBM Plex Mono, monospace"
          >
            &gt; {epoch.epochRemainingUgnot.toLocaleString('en-US')} ugnot
          </text>

          {/* Pending proposal pins */}
          {pendingTransfers.slice(0, 3).map((p, idx) => {
            const isFast = p.amountUgnot <= epoch.epochRemainingUgnot;
            const pinX = isFast
              ? Math.min(capLineX - 18, trackX + spentW + Math.max(16, Math.round((p.amountUgnot / cap) * (capLineX - trackX))))
              : Math.min(trackX + trackW - 22, capLineX + 34 + idx * 54);
            const pinColor = isFast ? '#1d4ed8' : '#b45309';
            const remainingBlocks = p.unlockHeight > 0 ? Math.max(0, p.unlockHeight - blockHeight) : null;
            const pinLabel = isFast
              ? `#${p.id} · ${(p.amountUgnot / 1000).toFixed(0)}k fast`
              : remainingBlocks === null
                ? `#${p.id} · awaiting quorum`
                : remainingBlocks === 0
                  ? `#${p.id} · unlocked`
                  : `#${p.id} · ${remainingBlocks} blk left`;

            return (
              <g key={p.id}>
                <line x1={pinX} y1="60" x2={pinX} y2="82" stroke={pinColor} strokeWidth="1.5" />
                <circle cx={pinX} cy="60" r="4" fill={pinColor} />
                <rect
                  x={Math.max(trackX, Math.min(trackX + trackW - 134, pinX - 58))}
                  y="80"
                  width="132"
                  height="22"
                  rx="5"
                  fill={isFast ? '#edf3fc' : '#fdf3e7'}
                  stroke={isFast ? '#bdd1f6' : '#e8c49a'}
                />
                <text
                  x={Math.max(trackX, Math.min(trackX + trackW - 134, pinX - 58)) + 8}
                  y="95"
                  fill={pinColor}
                  fontSize="11"
                  fontWeight="500"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {pinLabel}
                </text>
              </g>
            );
          })}

          {/* Rolling Block Window Bar */}
          <text x={trackX} y="128" fill="#677770" fontSize="11" fontFamily="IBM Plex Mono, monospace">
            Rolling epoch #{epoch.epochIndex} window: Block #{epoch.epochStartHeight} to #{epoch.epochEndHeight} ({epoch.blocksRemaining} blocks until cap resets to {epoch.epochCapUgnot.toLocaleString('en-US')} ugnot)
          </text>
          <rect
            x={trackX}
            y="138"
            width={trackW}
            height="10"
            rx="5"
            fill="#efece5"
            stroke="rgba(20, 35, 29, 0.1)"
          />
          <rect
            x={trackX}
            y="138"
            width={Math.max(8, Math.round((trackW * blockPct) / 100))}
            height="10"
            rx="5"
            fill="#14231d"
          />
          <text x={trackX} y="164" fill="#677770" fontSize="11" fontFamily="IBM Plex Mono, monospace">
            Start #{epoch.epochStartHeight}
          </text>
          <text
            x={trackX + Math.round(trackW / 2) - 48}
            y="164"
            fill="#14231d"
            fontSize="11"
            fontWeight="500"
            fontFamily="IBM Plex Mono, monospace"
          >
            Current #{blockHeight}
          </text>
          <text
            x={trackX + trackW - 96}
            y="164"
            fill="#677770"
            fontSize="11"
            fontFamily="IBM Plex Mono, monospace"
          >
            Reset #{epoch.epochEndHeight}
          </text>
        </svg>
      </div>

      <div className="ledger-rule-bar">
        <span className="mono" style={{ color: 'var(--ink-secondary)' }}>
          Conservation check: Balance {vault.vaultBalanceUgnot.toLocaleString('en-US')} + Claimable{' '}
          {vault.totalClaimableUgnot.toLocaleString('en-US')} + Claimed {vault.totalClaimedUgnot.toLocaleString('en-US')} ={' '}
          <strong style={{ fontWeight: 600, color: 'var(--ink-primary)' }}>
            {vault.totalDepositedUgnot.toLocaleString('en-US')} ugnot
          </strong>
        </span>
        <span className={`status-chip ${conserved ? 'sage' : 'crimson'}`}>
          <span className="dot" />
          {conserved ? '0 ugnot discrepancy' : 'Invariant alert'}
        </span>
      </div>
    </section>
  );
};
