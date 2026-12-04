import gnomodRaw from '../../realm/safetreasury/gnomod.toml?raw';
import realmRaw from '../../realm/safetreasury/safetreasury.gno?raw';
import testsRaw from '../../realm/safetreasury/safetreasury_test.gno?raw';

export interface GnoSourceFile {
  id: string;
  filename: string;
  path: string;
  content: string;
  lines: number;
}

export const GNO_SOURCES: GnoSourceFile[] = [
  {
    id: 'safetreasury.gno',
    filename: 'safetreasury.gno',
    path: 'realm/safetreasury/safetreasury.gno',
    content: realmRaw,
    lines: realmRaw.split('\n').length,
  },
  {
    id: 'safetreasury_test.gno',
    filename: 'safetreasury_test.gno',
    path: 'realm/safetreasury/safetreasury_test.gno',
    content: testsRaw,
    lines: testsRaw.split('\n').length,
  },
  {
    id: 'gnomod.toml',
    filename: 'gnomod.toml',
    path: 'realm/safetreasury/gnomod.toml',
    content: gnomodRaw,
    lines: gnomodRaw.split('\n').length,
  },
];
