import React, { useState } from 'react';
import { Check, RefreshCw, ShieldCheck } from 'lucide-react';
import { SafetyVectorResult, runAllSafetyVectors } from '../engine/safeTreasuryEngine';

export const SafetyLab: React.FC = () => {
  const [results, setResults] = useState<SafetyVectorResult[]>(() => runAllSafetyVectors());
  const [runCount, setRunCount] = useState<number>(1);

  const passedAll = results.every((r) => r.passed);

  return (
    <section className="panel">
      <div className="panel-header">
        <div>
          <h2 className="panel-title">Adversarial treasury safety lab</h2>
          <p className="panel-subtitle">
            Each attack vector runs live against a fresh SafeTreasury state machine mirroring realm/safetreasury/safetreasury.gno.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span className={`status-chip ${passedAll ? 'sage' : 'crimson'}`}>
            <ShieldCheck size={13} strokeWidth={1.5} />
            {results.filter((r) => r.passed).length}/{results.length} defenses verified (run #{runCount})
          </span>
          <button
            type="button"
            className="btn btn-sm btn-primary"
            onClick={() => {
              setResults(runAllSafetyVectors());
              setRunCount((c) => c + 1);
            }}
          >
            <RefreshCw size={14} strokeWidth={1.5} />
            Re-run all vectors
          </button>
        </div>
      </div>

      <div className="vector-grid">
        {results.map((vec) => (
          <article key={vec.id} className="vector-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
              <h3 style={{ margin: 0, fontSize: 14, fontWeight: 600 }}>{vec.title}</h3>
              <span className={`status-chip ${vec.passed ? 'sage' : 'crimson'}`}>
                <Check size={12} strokeWidth={1.5} />
                {vec.passed ? 'Defended' : 'Failed'}
              </span>
            </div>
            <p style={{ margin: 0, fontSize: 12, color: 'var(--ink-secondary)' }}>
              <strong>Threat:</strong> {vec.threat}
            </p>
            <p style={{ margin: 0, fontSize: 12, color: 'var(--ink-secondary)' }}>
              <strong>Rule:</strong> {vec.expectedDefense}
            </p>
            <div
              className="mono"
              style={{
                fontSize: 11,
                padding: '8px 10px',
                borderRadius: 8,
                background: 'var(--bg-subtle)',
                border: '1px solid var(--border-hairline)',
                color: 'var(--ink-primary)',
              }}
            >
              {vec.actualOutcome}
            </div>
            <span className="mono" style={{ fontSize: 11, color: 'var(--ink-muted)' }}>
              {vec.invariantNote}
            </span>
          </article>
        ))}
      </div>
    </section>
  );
};
