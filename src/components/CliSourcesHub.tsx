import React, { useState } from 'react';
import { Check, Copy, FileCode2, Terminal } from 'lucide-react';
import { buildGnokeyCommands, KEY_ALIAS, ONYX_CHAIN_ID, REALM_PKG_PATH } from '../engine/gnokeyCli';
import { GNO_SOURCES } from '../engine/gnoSources';

interface CliSourcesHubProps {
  activeVaultId: number;
  latestProposalId: number;
}

export const CliSourcesHub: React.FC<CliSourcesHubProps> = ({ activeVaultId, latestProposalId }) => {
  const [selectedFile, setSelectedFile] = useState<string>(GNO_SOURCES[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const commands = buildGnokeyCommands(activeVaultId, Math.max(1, latestProposalId));
  const activeSource = GNO_SOURCES.find((s) => s.id === selectedFile) ?? GNO_SOURCES[0];

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Clipboard API may be restricted in headless contexts
    }
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 1600);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <section className="panel" style={{ marginBottom: 0 }}>
        <div className="panel-header">
          <div>
            <h2 className="panel-title">PowerShell gnokey deployment and call commands</h2>
            <p className="panel-subtitle mono">
              Target: {REALM_PKG_PATH} · chain {ONYX_CHAIN_ID} · key {KEY_ALIAS}
            </p>
          </div>
          <span className="status-chip">
            <Terminal size={13} strokeWidth={1.5} />
            onyx-1 ready
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {commands.map((cmd) => (
            <div
              key={cmd.id}
              style={{
                border: '1px solid var(--border-hairline)',
                borderRadius: 12,
                padding: 14,
                background: 'var(--bg-surface)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 8,
                  marginBottom: 8,
                  flexWrap: 'wrap',
                }}
              >
                <div>
                  <div style={{ fontWeight: 600, fontSize: 13 }}>{cmd.label}</div>
                  <div style={{ fontSize: 12, color: 'var(--ink-secondary)' }}>{cmd.description}</div>
                </div>
                <button
                  type="button"
                  className="btn btn-xs btn-subtle"
                  onClick={() => handleCopy(cmd.id, cmd.command)}
                >
                  {copiedId === cmd.id ? <Check size={13} strokeWidth={1.5} /> : <Copy size={13} strokeWidth={1.5} />}
                  {copiedId === cmd.id ? 'Copied' : 'Copy'}
                </button>
              </div>
              <pre className="code-block">{cmd.command}</pre>
            </div>
          ))}
        </div>
      </section>

      <section className="panel" style={{ marginBottom: 0 }}>
        <div className="panel-header">
          <div>
            <h2 className="panel-title">Gno v0.9 realm source files</h2>
            <p className="panel-subtitle">
              Inspect the exact Gno realm, unit test suite, and module manifest verified in Linux Gno v1.8.0 CI.
            </p>
          </div>
          <span className="status-chip">
            <FileCode2 size={13} strokeWidth={1.5} />
            {activeSource.lines} lines
          </span>
        </div>

        <div className="tab-bar">
          {GNO_SOURCES.map((src) => (
            <button
              key={src.id}
              type="button"
              className={`tab-btn mono ${selectedFile === src.id ? 'active' : ''}`}
              onClick={() => setSelectedFile(src.id)}
            >
              {src.path}
            </button>
          ))}
        </div>

        <pre className="code-block" style={{ maxHeight: 460 }}>
          {activeSource.content}
        </pre>
      </section>
    </div>
  );
};
