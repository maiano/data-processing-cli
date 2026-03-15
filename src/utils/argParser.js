export function parseArgs(tokens) {
  const result = { _: [] };

  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];

    if (token.startsWith("--")) {
      const key = token.slice(2);

      if (!key) continue;

      const next = tokens[i + 1];

      if (next === undefined || next.startsWith("--")) {
        result[key] = true;
      } else {
        result[key] = next;
        i++;
      }

      continue;
    }

    result._.push(token);
  }

  return result;
}
