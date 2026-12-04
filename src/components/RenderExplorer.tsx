import React, { useState } from 'react';
import { Code2, Eye } from 'lucide-react';
import { SafeTreasuryEngine } from '../engine/safeTreasuryEngine';
import { REALM_PKG_PATH } from '../engine/gnokeyCli';
import { MarkdownRenderer } from './MarkdownRenderer';

interface RenderExplorerProps {
  engine: SafeTreasuryEngine;
  activeVaultId: number;
}

export const RenderExplorer: React.FC<RenderExplorerProps> = ({ engine, activeVaultId }) => {
  const [route, setRoute] = useState<string>('');
  const [showRaw, setShowRaw] = useState<boolean>(false);

  const rendered = engine.render(route);
  const vaultJson = JSON.stringify(JSON.parse(engine.getVaultJSON(activeVaultId)), null, 2);
  const statsJson = JSON.stringify(JSON.parse(engine.getStatsJSON()), null, 2);

  const presets = [
    { label: 'Home (/)', path: '' },
    { label: `Vault #${activeVaultId}`, path: `vault/${activeVaultId}` },
    { label: 'Audit trail', path: 'audit' },
    { label: 'Safety invariants', path: 'safety' },
    { label: '404 check', path: 'vault/999' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <section className="panel" style={{ marginBottom: 0 }}>
        <div className="panel-header">
          <div>
            <h2 className="panel-title">Deterministic gnoweb Render(path) preview</h2>
            <p className="panel-subtitle mono">
              {REALM_PKG_PATH}:{route || '/'}
            </p>
          </div>
          <button type="button" className="btn btn-sm btn-subtle" onClick={() => setShowRaw((v) => !v)}>
            {showRaw ? <Eye size={14} strokeWidth={1.5} /> : <Code2 size={14} strokeWidth={1.5} />}
            {showRaw ? 'Formatted view' : 'Raw markdown'}
          </button>
        </div>

        <div className="preset-row">
          {presets.map((p) => (
            <button
              key={p.label}
              type="button"
              className={`btn btn-sm ${route === p.path ? 'btn-primary' : 'btn-subtle'}`}
              onClick={() => setRoute(p.path)}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="field">
          <label className="field-label" htmlFor="render-path-input">
            Custom Render path
          </label>
          <input
            id="render-path-input"
            className="input mono"
            value={route}
            onChange={(e) => setRoute(e.target.value)}
            placeholder="vault/1, audit, or safety"
          />
        </div>

        {showRaw ? (
          <pre className="code-block">{rendered}</pre>
        ) : (
          <div
            style={{
              padding: 18,
              borderRadius: 12,
              border: '1px solid var(--border-hairline)',
              background: '#fcfbf8',
            }}
          >
            <MarkdownRenderer markdown={rendered} onNavigate={(next) => setRoute(next)} />
          </div>
        )}
      </section>

      <div className="grid-equal">
        <section className="panel" style={{ marginBottom: 0 }}>
          <div className="panel-header" style={{ marginBottom: 10 }}>
            <h3 className="panel-title mono" style={{ fontSize: 14 }}>
              GetVaultJSON({activeVaultId})
            </h3>
          </div>
          <pre className="code-block">{vaultJson}</pre>
        </section>

        <section className="panel" style={{ marginBottom: 0 }}>
          <div className="panel-header" style={{ marginBottom: 10 }}>
            <h3 className="panel-title mono" style={{ fontSize: 14 }}>
              GetStatsJSON()
            </h3>
          </div>
          <pre className="code-block">{statsJson}</pre>
        </section>
      </div>
    </div>
  );
};
