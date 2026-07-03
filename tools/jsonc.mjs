// Zero-dependency JSONC parser for hengband lib/edit/*.jsonc files.
// Handles // line comments, /* */ block comments, and trailing commas,
// all in a string-aware way so string contents are never altered.

export function stripComments(src) {
  let out = "";
  const n = src.length;
  let i = 0;
  let inStr = false;
  let esc = false;
  while (i < n) {
    const c = src[i];
    if (inStr) {
      out += c;
      if (esc) esc = false;
      else if (c === "\\") esc = true;
      else if (c === '"') inStr = false;
      i++;
      continue;
    }
    if (c === '"') {
      inStr = true;
      out += c;
      i++;
      continue;
    }
    if (c === "/" && src[i + 1] === "/") {
      i += 2;
      while (i < n && src[i] !== "\n") i++;
      continue;
    }
    if (c === "/" && src[i + 1] === "*") {
      i += 2;
      while (i < n && !(src[i] === "*" && src[i + 1] === "/")) i++;
      i += 2;
      continue;
    }
    out += c;
    i++;
  }
  return out;
}

export function stripTrailingCommas(src) {
  let out = "";
  const n = src.length;
  let i = 0;
  let inStr = false;
  let esc = false;
  while (i < n) {
    const c = src[i];
    if (inStr) {
      out += c;
      if (esc) esc = false;
      else if (c === "\\") esc = true;
      else if (c === '"') inStr = false;
      i++;
      continue;
    }
    if (c === '"') {
      inStr = true;
      out += c;
      i++;
      continue;
    }
    if (c === ",") {
      let j = i + 1;
      while (j < n && /\s/.test(src[j])) j++;
      if (j < n && (src[j] === "}" || src[j] === "]")) {
        i++; // drop the trailing comma
        continue;
      }
    }
    out += c;
    i++;
  }
  return out;
}

export function parseJsonc(src) {
  return JSON.parse(stripTrailingCommas(stripComments(src)));
}
