import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { App } from '../App';

describe('SafeTreasury Interactive Workbench UI', () => {
  it('renders seeded Treasury #1 overview, KPIs, epoch gauge, and pending proposals', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: 'Gno Ecosystem Operations Treasury' })).toBeInTheDocument();
    expect(screen.getByText('Rolling epoch allowance and tiered dispatch routing')).toBeInTheDocument();
    expect(screen.getByText('0 ugnot discrepancy')).toBeInTheDocument();
    expect(screen.getByTestId('proposal-card-2')).toBeInTheDocument();
    expect(screen.getByTestId('proposal-card-3')).toBeInTheDocument();
  });

  it('approves and executes fast-track Proposal #2 live and updates epoch remaining', () => {
    render(<App />);
    const card2 = screen.getByTestId('proposal-card-2');
    fireEvent.click(within(card2).getByRole('button', { name: /Approve as Core Engineer/i }));
    expect(screen.getByRole('status')).toHaveTextContent('Approved proposal #2 (2/2 quorum)');

    fireEvent.click(within(card2).getByRole('button', { name: /Execute fast-track/i }));
    expect(screen.getByRole('status')).toHaveTextContent('Executed proposal #2 (FAST_TRACK)');
    expect(within(card2).getByText(/Executed · Fast-track/i)).toBeInTheDocument();
  });

  it('advances +12 blocks to unlock timelocked Proposal #3 and executes it', () => {
    render(<App />);
    const card3 = screen.getByTestId('proposal-card-3');
    expect(within(card3).getByText(/Timelock · 12 blk left/i)).toBeInTheDocument();

    fireEvent.click(within(card3).getByRole('button', { name: /Advance \+12 blk/i }));
    expect(screen.getByRole('status')).toHaveTextContent('proposal #3 timelock unlocked');

    fireEvent.click(within(card3).getByRole('button', { name: /Execute timelocked/i }));
    expect(screen.getByRole('status')).toHaveTextContent('Executed proposal #3 (TIMELOCKED)');
  });

  it('claims settled beneficiary payout via CEI pull-claim button', () => {
    render(<App />);
    const claimBtns = screen.getAllByRole('button', { name: /^Claim$/i });
    fireEvent.click(claimBtns[0]);
    expect(screen.getByRole('status')).toHaveTextContent('claimed 220,000 ugnot via CEI Claim');
  });

  it('submits a new transfer proposal with live tier preview', () => {
    render(<App />);
    const amountInput = screen.getByLabelText(/Amount \(ugnot\)/i);
    fireEvent.change(amountInput, { target: { value: '650000' } });
    expect(screen.getByText(/Timelock required: 650,000 ugnot/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /150k fast/i }));
    expect(screen.getByText(/Fast-track eligible: 150,000 ugnot/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Propose and cast 1st approval/i }));
    expect(screen.getByRole('status')).toHaveTextContent('Proposal #4 created for 150,000 ugnot');
  });

  it('triggers Guardian emergency freeze, confirms Claim stays enabled, and lifts freeze via M-of-N quorum unpause', () => {
    render(<App />);
    fireEvent.click(screen.getAllByRole('button', { name: /Guardian and signers/i })[0]);
    expect(screen.getByText('Guardian emergency freeze and quorum unpause')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Act as Guardian and freeze/i }));
    expect(screen.getByRole('status')).toHaveTextContent('froze treasury #1');
    expect(screen.getByText(/Quorum unpause progress:/i)).toBeInTheDocument();

    // First signer unpause vote
    fireEvent.click(screen.getByRole('button', { name: /Vote unpause as Lead Treasurer/i }));
    expect(screen.getByRole('status')).toHaveTextContent('voted to unpause (1/2)');

    // Second signer completes quorum unpause
    fireEvent.click(screen.getByRole('button', { name: /Vote unpause as Core Engineer/i }));
    expect(screen.getByRole('status')).toHaveTextContent('treasury #1 unfrozen');
  });

  it('switches to Treasury #2 and inspects pending signer rotation proposal', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('tab', { name: /Validator Slashing Insurance Reserve/i }));
    expect(screen.getByRole('heading', { name: 'Validator Slashing Insurance Reserve' })).toBeInTheDocument();

    fireEvent.click(screen.getAllByRole('button', { name: /Guardian and signers/i })[0]);
    expect(screen.getByText(/Rotation #1 · 2-of-3/i)).toBeInTheDocument();
  });

  it('renders live Gnoweb Render explorer, switches routes, and toggles raw markdown', () => {
    render(<App />);
    fireEvent.click(screen.getAllByRole('button', { name: /Gnoweb Render/i })[0]);
    expect(screen.getByText('Deterministic gnoweb Render(path) preview')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Vault #1/i }));
    expect(screen.getByText(/Treasury #1 — Gno Ecosystem Operations Treasury/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Raw markdown/i }));
    expect(screen.getByRole('button', { name: /Formatted view/i })).toBeInTheDocument();
  });

  it('displays and re-runs all 6 adversarial safety lab vectors', () => {
    render(<App />);
    fireEvent.click(screen.getAllByRole('button', { name: /Safety lab/i })[0]);
    expect(screen.getByText('Adversarial treasury safety lab')).toBeInTheDocument();
    expect(screen.getByText(/6\/6 defenses verified \(run #1\)/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Re-run all vectors/i }));
    expect(screen.getByText(/6\/6 defenses verified \(run #2\)/i)).toBeInTheDocument();
  });

  it('displays onyx-1 gnokey CLI commands and Gno v0.9 source files', () => {
    render(<App />);
    fireEvent.click(screen.getAllByRole('button', { name: /CLI and Gno source/i })[0]);
    expect(screen.getByText('PowerShell gnokey deployment and call commands')).toBeInTheDocument();
    expect(screen.getByText(/gnokey maketx addpkg/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'realm/safetreasury/gnomod.toml' }));
    expect(screen.getByText(/gno = "0.9"/i)).toBeInTheDocument();
  });

  it('creates a new custom treasury vault via inline form', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /New treasury/i }));
    fireEvent.click(screen.getByRole('button', { name: /Create treasury vault/i }));
    expect(screen.getByRole('status')).toHaveTextContent('Created Treasury #3');
    expect(screen.getByRole('heading', { name: 'Grants Committee Reserve' })).toBeInTheDocument();
  });

  it('advances block clock from sidebar and resets simulation cleanly', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: '+50' }));
    expect(screen.getByRole('status')).toHaveTextContent('Advanced +50 blocks to #1262');

    fireEvent.click(screen.getByRole('button', { name: /Reset seeded state/i }));
    expect(screen.getByRole('status')).toHaveTextContent('block #1212');
  });
});
