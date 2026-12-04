import React, { useMemo, useState } from 'react';
import {
  Clock,
  FileCode2,
  FileText,
  Landmark,
  Plus,
  RotateCcw,
  Shield,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import {
  DEMO_ACTORS,
  SafeTreasuryEngine,
  createSeededSafeTreasury,
  shortAddr,
} from './engine/safeTreasuryEngine';
import { TreasuryDesk } from './components/TreasuryDesk';
import { GuardianSignersPanel } from './components/GuardianSignersPanel';
import { RenderExplorer } from './components/RenderExplorer';
import { SafetyLab } from './components/SafetyLab';
import { CliSourcesHub } from './components/CliSourcesHub';

type NavTab = 'desk' | 'guardian' | 'render' | 'safety' | 'cli';

interface FeedbackBanner {
  kind: 'success' | 'error';
  message: string;
}

const ACTOR_LIST = [
  DEMO_ACTORS.signer1,
  DEMO_ACTORS.signer2,
  DEMO_ACTORS.signer3,
  DEMO_ACTORS.signer4,
  DEMO_ACTORS.guardian,
  DEMO_ACTORS.recipient1,
  DEMO_ACTORS.recipient2,
  DEMO_ACTORS.recipient3,
];

const NAV_ITEMS: { id: NavTab; label: string; icon: React.FC<{ size?: number; strokeWidth?: number }> }[] = [
  { id: 'desk', label: 'Treasury desk', icon: Landmark },
  { id: 'guardian', label: 'Guardian and signers', icon: Shield },
  { id: 'render', label: 'Gnoweb Render', icon: FileText },
  { id: 'safety', label: 'Safety lab', icon: ShieldCheck },
  { id: 'cli', label: 'CLI and Gno source', icon: Terminal },
];

export const App: React.FC = () => {
  const [engine, setEngine] = useState<SafeTreasuryEngine>(() => createSeededSafeTreasury());
  const [, setRevision] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<NavTab>('desk');
  const [selectedVaultId, setSelectedVaultId] = useState<number>(1);
  const [activeActor, setActiveActor] = useState<string>(DEMO_ACTORS.signer2.address);
  const [banner, setBanner] = useState<FeedbackBanner | null>(null);

  // New treasury drawer state
  const [showCreateForm, setShowCreateForm] = useState<boolean>(false);
  const [newTitle, setNewTitle] = useState<string>('Grants Committee Reserve');
  const [newThreshold, setNewThreshold] = useState<string>('2');
  const [newEpochBlocks, setNewEpochBlocks] = useState<string>('60');
  const [newEpochCap, setNewEpochCap] = useState<string>('400000');
  const [newTimelock, setNewTimelock] = useState<string>('15');
  const [newFunding, setNewFunding] = useState<string>('1500000');

  const vaults = engine.listVaults();
  const activeVault = vaults.find((v) => v.id === selectedVaultId) ?? vaults[0];
  const stats = engine.getStats();
  const epoch = engine.getEpochSnapshot(activeVault.id);
  const blockHeight = engine.getBlockHeight();

  const latestProposalId = useMemo(() => {
    if (activeVault.transfers.length === 0) return 1;
    return activeVault.transfers[activeVault.transfers.length - 1].id;
  }, [activeVault.transfers]);

  const runAction = (fn: () => string) => {
    try {
      const msg = fn();
      setRevision((r) => r + 1);
      setBanner({ kind: 'success', message: msg });
    } catch (err) {
      setBanner({ kind: 'error', message: (err as Error).message });
    }
  };

  const handleReset = () => {
    setEngine(createSeededSafeTreasury());
    setSelectedVaultId(1);
    setActiveActor(DEMO_ACTORS.signer2.address);
    setRevision((r) => r + 1);
    setBanner({ kind: 'success', message: 'Simulation reset to initial onyx-1 seeded state at block #1212' });
  };

  const handleCreateVault = (e: React.FormEvent) => {
    e.preventDefault();
    runAction(() => {
      const spec = [
        `${DEMO_ACTORS.signer1.address}:${DEMO_ACTORS.signer1.label}`,
        `${DEMO_ACTORS.signer2.address}:${DEMO_ACTORS.signer2.label}`,
        `${DEMO_ACTORS.signer3.address}:${DEMO_ACTORS.signer3.label}`,
      ].join(',');
      const id = engine.createTreasury(
        activeActor,
        newTitle,
        spec,
        Number.parseInt(newThreshold, 10),
        DEMO_ACTORS.guardian.address,
        Number.parseInt(newEpochBlocks, 10),
        Number.parseInt(newEpochCap, 10),
        Number.parseInt(newTimelock, 10),
        Number.parseInt(newFunding, 10) || 0,
      );
      setSelectedVaultId(id);
      setShowCreateForm(false);
      return `Created Treasury #${id} (${newTitle})`;
    });
  };

  return (
    <div className="app-shell">
      {/* Desktop Sidebar */}
      <aside className="sidebar" aria-label="SafeTreasury navigation and simulation controls">
        <div className="brand-block">
          <div className="brand-mark" aria-hidden="true">
            <Landmark size={16} strokeWidth={1.5} />
          </div>
          <div>
            <div className="brand-name">SafeTreasury</div>
            <div className="brand-sub mono">gno.land · onyx-1</div>
          </div>
        </div>

        <nav className="nav-section" aria-label="Primary sections">
          <div className="nav-heading">Workspace</div>
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
                onClick={() => setActiveTab(item.id)}
              >
                <Icon size={16} strokeWidth={1.5} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Active Caller Switcher */}
        <div className="sidebar-card">
          <div className="sidebar-card-title">Active caller (EOA)</div>
          <select
            aria-label="Active caller"
            className="select"
            style={{ height: 32, fontSize: 12 }}
            value={activeActor}
            onChange={(e) => setActiveActor(e.target.value)}
          >
            {ACTOR_LIST.map((a) => (
              <option key={a.address} value={a.address}>
                {a.label} · {a.role}
              </option>
            ))}
          </select>
          <div className="sidebar-meta-row">
            <span className="sidebar-meta-label">Address</span>
            <span className="sidebar-meta-value mono">{shortAddr(activeActor)}</span>
          </div>
        </div>

        {/* Deterministic Block Clock */}
        <div className="sidebar-card">
          <div className="sidebar-meta-row">
            <span className="sidebar-card-title">Block height</span>
            <span className="mono" style={{ fontWeight: 600, fontSize: 13 }}>
              #{blockHeight}
            </span>
          </div>
          <div className="block-btn-grid">
            {[5, 12, 20, 50].map((step) => (
              <button
                key={step}
                type="button"
                className="btn btn-xs btn-subtle mono"
                onClick={() =>
                  runAction(() => {
                    const nextH = engine.skipHeights(step);
                    return `Advanced +${step} blocks to #${nextH}`;
                  })
                }
              >
                +{step}
              </button>
            ))}
          </div>
          <div className="sidebar-meta-row">
            <span className="sidebar-meta-label">Epoch resets</span>
            <span className="sidebar-meta-value mono">#{epoch.epochEndHeight}</span>
          </div>
          <div className="sidebar-meta-row">
            <span className="sidebar-meta-label">Ledger status</span>
            <span className="sidebar-meta-value" style={{ color: stats.conserved ? 'var(--sage)' : 'var(--crimson)' }}>
              {stats.conserved ? 'Conserved' : 'Alert'}
            </span>
          </div>
        </div>

        <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 8 }}>
          <button type="button" className="btn btn-sm btn-subtle" onClick={handleReset}>
            <RotateCcw size={14} strokeWidth={1.5} />
            Reset seeded state
          </button>
          <div className="mono" style={{ fontSize: 11, color: 'var(--ink-muted)', padding: '0 4px' }}>
            Audit head: {stats.latestAuditDigest.slice(0, 12)} ({stats.auditCount} events)
          </div>
        </div>
      </aside>

      {/* Mobile Navigation */}
      <div className="mobile-nav">
        <div className="mobile-nav-row">
          <div className="brand-block" style={{ padding: 0 }}>
            <div className="brand-mark" aria-hidden="true">
              <Landmark size={16} strokeWidth={1.5} />
            </div>
            <div>
              <div className="brand-name">SafeTreasury</div>
              <div className="brand-sub mono">Block #{blockHeight} · onyx-1</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            <button
              type="button"
              className="btn btn-xs btn-subtle mono"
              onClick={() =>
                runAction(() => {
                  const nextH = engine.skipHeights(12);
                  return `Advanced +12 blocks to #${nextH}`;
                })
              }
            >
              <Clock size={12} strokeWidth={1.5} />
              +12 blk
            </button>
            <button type="button" className="btn btn-xs btn-subtle" onClick={handleReset}>
              Reset
            </button>
          </div>
        </div>
        <select
          aria-label="Mobile active caller"
          className="select"
          style={{ height: 32, fontSize: 12 }}
          value={activeActor}
          onChange={(e) => setActiveActor(e.target.value)}
        >
          {ACTOR_LIST.map((a) => (
            <option key={a.address} value={a.address}>
              Caller: {a.label} ({a.role})
            </option>
          ))}
        </select>
        <div className="mobile-tabs">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`btn btn-xs ${activeTab === item.id ? 'btn-primary' : 'btn-subtle'}`}
              onClick={() => setActiveTab(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      <main className="main-area">
        <header className="page-header">
          <div>
            <h1 className="page-title">{activeVault.title}</h1>
            <p className="page-subtitle">
              M-of-N multi-sig custody with rolling epoch spend caps, tiered timelock queue, Guardian freeze, and pull-claim disbursements
            </p>
          </div>
          <div className="header-controls">
            <span className="status-chip mono">
              <FileCode2 size={13} strokeWidth={1.5} />
              Block #{blockHeight}
            </span>
            <span className={`status-chip ${activeVault.paused ? 'crimson' : 'sage'}`}>
              <span className="dot" />
              {activeVault.paused ? 'Paused' : `${activeVault.threshold}-of-${activeVault.signers.length} active`}
            </span>
          </div>
        </header>

        {/* Vault Switcher Strip */}
        <div className="vault-selector" role="tablist" aria-label="Registered treasuries">
          {vaults.map((v) => (
            <button
              key={v.id}
              type="button"
              role="tab"
              aria-selected={v.id === activeVault.id}
              className={`vault-pill ${v.id === activeVault.id ? 'active' : ''}`}
              onClick={() => setSelectedVaultId(v.id)}
            >
              <span className="mono">#{v.id}</span>
              <span>{v.title}</span>
              <span className="mono" style={{ fontSize: 11, color: 'var(--ink-muted)' }}>
                {v.threshold}/{v.signers.length}
              </span>
            </button>
          ))}
          <button
            type="button"
            className="btn btn-sm btn-subtle"
            onClick={() => setShowCreateForm((v) => !v)}
          >
            <Plus size={14} strokeWidth={1.5} />
            New treasury
          </button>
        </div>

        {/* Inline Create Treasury Drawer */}
        {showCreateForm && (
          <section className="panel" aria-label="Create new multi-sig treasury">
            <div className="panel-header" style={{ marginBottom: 12 }}>
              <div>
                <h2 className="panel-title">Initialize new M-of-N treasury vault</h2>
                <p className="panel-subtitle">
                  Deploys a new SafeTreasury record with 3 default seats, rolling epoch cap, and timelock delay.
                </p>
              </div>
              <button type="button" className="btn btn-xs btn-subtle" onClick={() => setShowCreateForm(false)}>
                Close
              </button>
            </div>
            <form onSubmit={handleCreateVault}>
              <div className="form-row-2">
                <div className="field">
                  <label className="field-label" htmlFor="new-title">
                    Treasury title
                  </label>
                  <input
                    id="new-title"
                    className="input"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="new-funding">
                    Initial deposit (ugnot)
                  </label>
                  <input
                    id="new-funding"
                    className="input mono"
                    value={newFunding}
                    onChange={(e) => setNewFunding(e.target.value)}
                  />
                </div>
              </div>
              <div className="form-row-3">
                <div className="field">
                  <label className="field-label" htmlFor="new-threshold">
                    Threshold (M of 3)
                  </label>
                  <input
                    id="new-threshold"
                    className="input mono"
                    value={newThreshold}
                    onChange={(e) => setNewThreshold(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="new-cap">
                    Epoch cap (ugnot)
                  </label>
                  <input
                    id="new-cap"
                    className="input mono"
                    value={newEpochCap}
                    onChange={(e) => setNewEpochCap(e.target.value)}
                  />
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="new-timelock">
                    Epoch / Timelock blocks
                  </label>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
                    <input
                      id="new-epoch-blocks"
                      aria-label="Epoch blocks"
                      className="input mono"
                      value={newEpochBlocks}
                      onChange={(e) => setNewEpochBlocks(e.target.value)}
                    />
                    <input
                      id="new-timelock"
                      aria-label="Timelock blocks"
                      className="input mono"
                      value={newTimelock}
                      onChange={(e) => setNewTimelock(e.target.value)}
                    />
                  </div>
                </div>
              </div>
              <button type="submit" className="btn btn-primary">
                Create treasury vault
              </button>
            </form>
          </section>
        )}

        {/* Action Feedback Banner */}
        {banner && (
          <div className={`notice ${banner.kind}`} role="status">
            <span>{banner.message}</span>
            <button
              type="button"
              className="btn btn-xs btn-subtle"
              onClick={() => setBanner(null)}
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Active View */}
        {activeTab === 'desk' && (
          <TreasuryDesk
            engine={engine}
            vault={activeVault}
            epoch={epoch}
            blockHeight={blockHeight}
            activeActor={activeActor}
            onSelectActor={setActiveActor}
            onAction={runAction}
          />
        )}

        {activeTab === 'guardian' && (
          <GuardianSignersPanel
            engine={engine}
            vault={activeVault}
            blockHeight={blockHeight}
            activeActor={activeActor}
            onSelectActor={setActiveActor}
            onAction={runAction}
          />
        )}

        {activeTab === 'render' && (
          <RenderExplorer engine={engine} activeVaultId={activeVault.id} />
        )}

        {activeTab === 'safety' && <SafetyLab />}

        {activeTab === 'cli' && (
          <CliSourcesHub activeVaultId={activeVault.id} latestProposalId={latestProposalId} />
        )}
      </main>
    </div>
  );
};
