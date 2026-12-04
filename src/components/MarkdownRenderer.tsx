import React from 'react';

interface MarkdownRendererProps {
  markdown: string;
  onNavigate?: (path: string) => void;
}

function renderInline(text: string, onNavigate?: (path: string) => void): React.ReactNode[] {
  const tokens: React.ReactNode[] = [];
  const regex = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  let lastIdx = 0;
  let match: RegExpExecArray | null = regex.exec(text);
  let key = 0;

  while (match !== null) {
    if (match.index > lastIdx) {
      tokens.push(text.slice(lastIdx, match.index));
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      tokens.push(
        <strong key={key++} style={{ fontWeight: 600, color: 'var(--ink-primary)' }}>
          {token.slice(2, -2)}
        </strong>,
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      tokens.push(<code key={key++}>{token.slice(1, -1)}</code>);
    } else if (token.startsWith('[')) {
      const m = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(token);
      if (m) {
        const label = m[1];
        const href = m[2];
        const colonIdx = href.lastIndexOf(':');
        const route = colonIdx >= 0 ? href.slice(colonIdx + 1) : href;
        tokens.push(
          <button
            key={key++}
            type="button"
            className="btn btn-xs btn-subtle"
            style={{ height: 22, padding: '0 6px', fontSize: 12 }}
            onClick={() => onNavigate?.(route)}
          >
            {label}
          </button>,
        );
      }
    }
    lastIdx = match.index + token.length;
    match = regex.exec(text);
  }
  if (lastIdx < text.length) {
    tokens.push(text.slice(lastIdx));
  }
  return tokens;
}

export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ markdown, onNavigate }) => {
  const lines = markdown.split('\n');
  const nodes: React.ReactNode[] = [];
  let i = 0;
  let key = 0;

  while (i < lines.length) {
    const line = lines[i].trim();
    if (!line) {
      i += 1;
      continue;
    }

    if (line.startsWith('# ')) {
      nodes.push(<h1 key={key++}>{renderInline(line.slice(2), onNavigate)}</h1>);
      i += 1;
      continue;
    }

    if (line.startsWith('## ')) {
      nodes.push(<h2 key={key++}>{renderInline(line.slice(3), onNavigate)}</h2>);
      i += 1;
      continue;
    }

    if (line.startsWith('|')) {
      const tableLines: string[] = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        tableLines.push(lines[i].trim());
        i += 1;
      }
      if (tableLines.length >= 2) {
        const parseRow = (row: string) =>
          row
            .replace(/^\|/, '')
            .replace(/\|$/, '')
            .split('|')
            .map((cell) => cell.trim());
        const headers = parseRow(tableLines[0]);
        const bodyRows = tableLines.slice(2).map(parseRow);
        nodes.push(
          <div className="table-wrap" key={key++} style={{ marginBottom: 14 }}>
            <table>
              <thead>
                <tr>
                  {headers.map((h, hIdx) => (
                    <th key={hIdx}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {bodyRows.map((row, rIdx) => (
                  <tr key={rIdx}>
                    {row.map((cell, cIdx) => (
                      <td key={cIdx}>{renderInline(cell, onNavigate)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>,
        );
      }
      continue;
    }

    if (line.startsWith('- ') || /^\d+\.\s/.test(line)) {
      const ordered = /^\d+\.\s/.test(line);
      const items: string[] = [];
      while (i < lines.length && (ordered ? /^\d+\.\s/.test(lines[i].trim()) : lines[i].trim().startsWith('- '))) {
        items.push(lines[i].trim().replace(/^(- |\d+\.\s)/, ''));
        i += 1;
      }
      const ListTag = ordered ? 'ol' : 'ul';
      nodes.push(
        <ListTag key={key++}>
          {items.map((item, idx) => (
            <li key={idx}>{renderInline(item, onNavigate)}</li>
          ))}
        </ListTag>,
      );
      continue;
    }

    nodes.push(<p key={key++}>{renderInline(line, onNavigate)}</p>);
    i += 1;
  }

  return <div className="markdown-view">{nodes}</div>;
};
