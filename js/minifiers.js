// Pure minifier functions (no DOM), so they can be tested on their own

// ---------- JavaScript: keeps strings, templates and regex; drops comments and spaces ----------
function minJS(src) {
  const WORD = /[\w$\u0080-\uffff]/;
  const AFTER_KW = new Set(["return", "typeof", "instanceof", "in", "of", "new", "delete", "void", "throw", "case", "do", "else", "yield", "await"]);
  const RESTRICTED = new Set(["return", "throw", "break", "continue", "yield", "async"]);
  const n = src.length;
  let out = "", i = 0, space = false, nl = false, last = "", lastType = "";

  function quote(start) {
    const q = src[start];
    let j = start + 1;
    while (j < n && src[j] !== q) j += src[j] === "\\" ? 2 : 1;
    return j + 1;
  }
  function template(start) {
    let j = start + 1;
    while (j < n && src[j] !== "`") {
      if (src[j] === "\\") j += 2;
      else if (src[j] === "$" && src[j + 1] === "{") {
        let depth = 1;
        j += 2;
        while (j < n && depth) {
          const c = src[j];
          if (c === "{") (depth++, j++);
          else if (c === "}") (depth--, j++);
          else if (c === '"' || c === "'") j = quote(j);
          else if (c === "`") j = template(j);
          else j++;
        }
      } else j++;
    }
    return j + 1;
  }
  function regex(start) {
    let j = start + 1, cls = false;
    while (j < n && (src[j] !== "/" || cls) && src[j] !== "\n") {
      if (src[j] === "\\") j++;
      else if (src[j] === "[") cls = true;
      else if (src[j] === "]") cls = false;
      j++;
    }
    j++;
    while (j < n && /[a-z]/i.test(src[j])) j++;
    return j;
  }
  // A newline is kept whenever dropping it could change how the code is parsed (ASI)
  function emit(tok, type, ahead) {
    if (space) {
      const a = last.slice(-1), b = tok[0];
      const keep = nl && (RESTRICTED.has(last) || /(\+\+|--)$/.test(out) || /^(\+\+|--)/.test(ahead) || WORD.test(b) || /["'{!~#]/.test(b));
      const need = (WORD.test(a) && WORD.test(b)) || (a === "+" && b === "+") || (a === "-" && b === "-") || (a === "/" && b === "/") || (/\d$/.test(last) && b === ".");
      out += keep ? "\n" : need ? " " : "";
    }
    out += tok;
    last = tok;
    lastType = type;
    space = nl = false;
  }

  while (i < n) {
    const c = src[i];
    if (/\s/.test(c)) {
      space = true;
      if (c === "\n" || c === "\r" || c === "\u2028" || c === "\u2029") nl = true;
      i++;
      continue;
    }
    if (c === "/" && src[i + 1] === "/") {
      while (i < n && src[i] !== "\n") i++;
      space = nl = true;
      continue;
    }
    if (c === "/" && src[i + 1] === "*") {
      const e = src.indexOf("*/", i + 2), end = e < 0 ? n : e + 2;
      space = true;
      if (src.slice(i, end).includes("\n")) nl = true;
      i = end;
      continue;
    }
    let end, type;
    if (c === '"' || c === "'") (end = quote(i), (type = "str"));
    else if (c === "`") (end = template(i), (type = "str"));
    else if (c === "/" && !/(\+\+|--)$/.test(out) && (!last || (lastType === "punct" && !")]}".includes(last)) || (lastType === "word" && AFTER_KW.has(last)))) (end = regex(i), (type = "re"));
    else if (WORD.test(c)) {
      end = i + 1;
      while (end < n && WORD.test(src[end])) end++;
      type = "word";
    } else (end = i + 1, (type = "punct"));
    emit(src.slice(i, end), type, src.slice(i, i + 2));
    i = end;
  }
  return out;
}

// ---------- CSS ----------
function minCSS(src) {
  const keep = [];
  // Comments are removed; strings and url(...) are set aside so they stay untouched
  let s = src.replace(/\/\*[\s\S]*?\*\/|"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|url\([^)]*\)/gi, (m) => (m.startsWith("/*") ? "" : "\u0001" + (keep.push(m) - 1) + "\u0001"));
  s = s
    .replace(/\s+/g, " ")
    .replace(/\s*([{};,>])\s*/g, "$1")
    .replace(/:\s+/g, ":")
    .replace(/;}/g, "}")
    .replace(/(^|[^\d.])0+(\.\d)/g, "$1$2")
    .trim();
  return s.replace(/\u0001(\d+)\u0001/g, (_, k) => keep[k]);
}

// ---------- HTML / SVG ----------
const BLOCK = "html|head|body|title|meta|link|base|noscript|template|div|p|ul|ol|li|dl|dt|dd|table|caption|colgroup|col|thead|tbody|tfoot|tr|td|th|section|article|header|footer|nav|main|aside|figure|figcaption|form|fieldset|legend|h[1-6]|hr|br|select|option|optgroup|details|summary|dialog|blockquote|address";
const fixTag = (t) => t.replace(/"[^"]*"|'[^']*'|\s+/g, (m) => (/^\s/.test(m) ? " " : m)).replace(/\s+(\/?>)$/, "$1");

function minHTML(src) {
  const raw = [];
  const stash = (text, mark) => mark + (raw.push(text) - 1) + mark;
  // 1) <script> and <style> are minified with their own minifier
  let s = src.replace(/<(script|style)\b([^>]*)>([\s\S]*?)<\/\1\s*>/gi, (m, tag, attrs, body) => {
    let inner = body.trim();
    const type = (/type\s*=\s*["']?([^"'\s>]+)/i.exec(attrs) || [])[1] || "";
    try {
      if (!inner) inner = "";
      else if (tag.toLowerCase() === "style") inner = minCSS(inner);
      else if (/json/i.test(type)) inner = JSON.stringify(JSON.parse(inner));
      else if (!type || /^(module|(text|application)\/(x-)?(javascript|ecmascript))$/i.test(type)) inner = minJS(inner);
      else inner = body;
    } catch (e) {
      inner = body;
    }
    return stash(fixTag("<" + tag + attrs + ">") + inner + "</" + tag + ">", "\u0002");
  });
  // 2) <pre> and <textarea> keep their exact text
  s = s.replace(/<(pre|textarea)\b[\s\S]*?<\/\1\s*>/gi, (m, tag) => stash(m, tag.toLowerCase() === "pre" ? "\u0002" : "\u0001"));
  // 3) comments (conditional comments stay)
  s = s.replace(/<!--(?!\[if)[\s\S]*?-->/g, "");
  // 4) tidy tags and collapse text whitespace
  s = s.replace(/<[^>]*>|[^<]+/g, (part) => (part[0] === "<" ? fixTag(part) : part.replace(/\s+/g, " ")));
  // 5) spaces next to block tags never show, so they go
  s = s
    .replace(new RegExp("\\s+(?=<\\/?(?:" + BLOCK + ")\\b)", "gi"), "")
    .replace(new RegExp("(<\\/?(?:" + BLOCK + ")\\b[^>]*>)\\s+", "gi"), "$1")
    .replace(/\s*(\u0002\d+\u0002)\s*/g, "$1")
    .trim();
  return s.replace(/[\u0001\u0002](\d+)[\u0001\u0002]/g, (_, k) => raw[k]);
}

// ---------- JSON ----------
function minJSON(src) {
  return JSON.stringify(JSON.parse(src));
}
