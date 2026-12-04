export const REALM_PKG_PATH = 'gno.land/r/g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4/safetreasury';
export const ONYX_CHAIN_ID = 'onyx-1';
export const ONYX_RPC_URL = 'https://rpc.onyx.testnets.gno.land:443';
export const KEY_ALIAS = 'tavern-builder';

export interface GnokeyCommandTemplate {
  id: string;
  label: string;
  description: string;
  command: string;
}

export function buildGnokeyCommands(vaultId = 1, proposalId = 1): GnokeyCommandTemplate[] {
  return [
    {
      id: 'addpkg',
      label: 'Deploy SafeTreasury realm',
      description: 'Publishes realm/safetreasury to onyx-1 under deployer g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4',
      command: `gnokey maketx addpkg \`
  -pkgpath "${REALM_PKG_PATH}" \`
  -pkgdir ".\\realm\\safetreasury" \`
  -max-deposit "50000000ugnot" \`
  -gas-fee 100000ugnot -gas-wanted 8000000 \`
  -chainid "${ONYX_CHAIN_ID}" -remote "${ONYX_RPC_URL}" \`
  ${KEY_ALIAS}`,
    },
    {
      id: 'create',
      label: 'Create 2-of-3 treasury vault',
      description: 'Initializes an M-of-N vault with rolling 50-block 500k ugnot spend cap and 20-block timelock',
      command: `gnokey maketx call \`
  -pkgpath "${REALM_PKG_PATH}" \`
  -func "CreateTreasury" \`
  -args "Gno Ecosystem Operations Treasury" \`
  -args "g1jg8mtutu9khhfwc4nxmuhcpftf0pajdhfvsqf5:Lead Treasurer,g1ecely4gjy0yl6s9kt409ll330q9hk2lj9ls3ec:Core Engineer,g1fhl5xrwkjy3enekd3puz5w8j2d4252uwhewdf4:Operations" \`
  -args "2" \`
  -args "g10p5yt46ypn5wey48zqevauwjlyaghh5vtdz7yg" \`
  -args "50" \`
  -args "500000" \`
  -args "20" \`
  -send "2500000ugnot" \`
  -gas-fee 100000ugnot -gas-wanted 8000000 \`
  -chainid "${ONYX_CHAIN_ID}" -remote "${ONYX_RPC_URL}" \`
  ${KEY_ALIAS}`,
    },
    {
      id: 'propose',
      label: 'Propose transfer disbursement',
      description: 'Opens a new transfer proposal and records the proposer first approval',
      command: `gnokey maketx call \`
  -pkgpath "${REALM_PKG_PATH}" \`
  -func "ProposeTransfer" \`
  -args "${vaultId}" \`
  -args "g1us8428u2a5satrlxzagqqa5m6vmuze025anjlj" \`
  -args "350000" \`
  -args "Core RPC infrastructure grant" \`
  -gas-fee 100000ugnot -gas-wanted 5000000 \`
  -chainid "${ONYX_CHAIN_ID}" -remote "${ONYX_RPC_URL}" \`
  ${KEY_ALIAS}`,
    },
    {
      id: 'approve',
      label: 'Approve & execute transfer',
      description: 'Second active signer approves and settles via Fast-Track (under cap) or Timelock Queue (over cap)',
      command: `gnokey maketx call \`
  -pkgpath "${REALM_PKG_PATH}" \`
  -func "ApproveTransfer" \`
  -args "${vaultId}" \`
  -args "${proposalId}" \`
  -gas-fee 100000ugnot -gas-wanted 5000000 \`
  -chainid "${ONYX_CHAIN_ID}" -remote "${ONYX_RPC_URL}" \`
  ${KEY_ALIAS}

gnokey maketx call \`
  -pkgpath "${REALM_PKG_PATH}" \`
  -func "ExecuteTransfer" \`
  -args "${vaultId}" \`
  -args "${proposalId}" \`
  -gas-fee 100000ugnot -gas-wanted 6000000 \`
  -chainid "${ONYX_CHAIN_ID}" -remote "${ONYX_RPC_URL}" \`
  ${KEY_ALIAS}`,
    },
    {
      id: 'guardian',
      label: 'Guardian emergency freeze & quorum unpause',
      description: 'Freezes execution in 1 block while keeping beneficiary Claim open; unpause requires M-of-N signer votes',
      command: `gnokey maketx call \`
  -pkgpath "${REALM_PKG_PATH}" \`
  -func "GuardianPause" \`
  -args "${vaultId}" \`
  -args "Suspicious signer key activity" \`
  -gas-fee 100000ugnot -gas-wanted 5000000 \`
  -chainid "${ONYX_CHAIN_ID}" -remote "${ONYX_RPC_URL}" \`
  ${KEY_ALIAS}

gnokey maketx call \`
  -pkgpath "${REALM_PKG_PATH}" \`
  -func "QuorumUnpause" \`
  -args "${vaultId}" \`
  -gas-fee 100000ugnot -gas-wanted 5000000 \`
  -chainid "${ONYX_CHAIN_ID}" -remote "${ONYX_RPC_URL}" \`
  ${KEY_ALIAS}`,
    },
    {
      id: 'claim',
      label: 'Pull-claim disbursement & query Render',
      description: 'Beneficiary withdraws settled ugnot via CEI Claim and queries deterministic gnoweb Render output',
      command: `gnokey maketx call \`
  -pkgpath "${REALM_PKG_PATH}" \`
  -func "Claim" \`
  -args "${vaultId}" \`
  -gas-fee 100000ugnot -gas-wanted 5000000 \`
  -chainid "${ONYX_CHAIN_ID}" -remote "${ONYX_RPC_URL}" \`
  ${KEY_ALIAS}

gnokey query vm/qrender \`
  -data "${REALM_PKG_PATH}:vault/${vaultId}" \`
  -remote "${ONYX_RPC_URL}"`,
    },
  ];
}
