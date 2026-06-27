export function parseAddresses(text) {
  if (!text) {
    return {
      addresses: [],
      stats: {
        totalLines: 0,
        emptyLines: 0,
        duplicateLines: 0,
        uniqueAddresses: 0,
      },
    };
  }

  const lines = text.split(/\r?\n/);

  let emptyLines = 0;
  let duplicateLines = 0;

  const seen = new Set();
  const addresses = [];

  for (const line of lines) {
    const original = line.trim();

    if (!original) {
      emptyLines++;
      continue;
    }

    const normalized = original
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim();

    if (seen.has(normalized)) {
      duplicateLines++;
      continue;
    }

    seen.add(normalized);
    addresses.push(original);
  }

  return {
    addresses,
    stats: {
      totalLines: lines.length,
      emptyLines,
      duplicateLines,
      uniqueAddresses: addresses.length,
    },
  };
}