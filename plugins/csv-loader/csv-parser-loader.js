function parseCSV(content) {
  const str = typeof content === 'string' ? content : content.toString('utf8');
  const lines = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < str.length; i++) {
    const c = str[i];
    if (c === '"') {
      inQuotes = !inQuotes;
    } else if (!inQuotes && (c === '\n' || c === '\r')) {
      if (c === '\r' && str[i + 1] === '\n') i++;
      lines.push(current);
      current = '';
    } else {
      current += c;
    }
  }
  if (current.length > 0) lines.push(current);

  function parseRow(line) {
    const row = [];
    let cell = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const c = line[i];
      if (c === '"') {
        inQuotes = !inQuotes;
      } else if (c === ',' && !inQuotes) {
        row.push(cell.replace(/^"|"$/g, '').replace(/""/g, '"').trim());
        cell = '';
      } else {
        cell += c;
      }
    }
    row.push(cell.replace(/^"|"$/g, '').replace(/""/g, '"').trim());
    return row;
  }

  if (lines.length === 0) return [];
  const headers = parseRow(lines[0]);
  return lines.slice(1).map((line) => {
    const values = parseRow(line);
    const obj = {};
    headers.forEach((h, i) => {
      obj[h] = values[i] ?? '';
    });
    return obj;
  });
}

module.exports = function (source) {
  const data = parseCSV(source);
  return `export default ${JSON.stringify(data)};`;
};
