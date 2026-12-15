const FENCE = /^\s{0,3}(`{3,}|~{3,})/;
const MODULE_LINE = /^(?:import|export)\s/;
const MODULE_END = /(?:\bfrom\s+|^import\s+)["'][^"']+["'];?\s*$/;
const COMPONENT_OPEN = /^\s*<[A-Z][\w.]*(?=[\s/>]|$)/;
const COMPONENT_CLOSE = /^\s*<\/[A-Z][\w.]*>\s*$/;
const TAG_END = /\/?>\s*$/;
const COMMENT = /\{\/\*[\s\S]*?\*\/\}|<!--[\s\S]*?-->/g;
const COMMENT_START = /\{\/\*|<!--/;
const COMMENT_END = /\*\/\}|-->/;
const HEADING = /^(#{1,6})(\s.*)$/;
const LOCAL_IMAGE = /!\[([^\]]*)\]\((?!https?:\/\/|\/)[^)]*\)/g;
const ROOT_LINK = /\]\(\/(?!\/)/g;

export interface CleanOptions {
  /** Origin that root-relative links are made absolute against. Links stay as they are when unset. */
  site?: URL;
  /** Levels added to every heading, capped at six. */
  headingShift?: number;
}

type Skipping = "module" | "tag" | "comment" | undefined;

interface State {
  fence: string | undefined;
  skipping: Skipping;
}

const SKIP_END = { module: MODULE_END, tag: TAG_END, comment: COMMENT_END };

/** Turns the raw body of a Markdown or MDX page into plain Markdown. */
export function cleanMdx(body: string, options: CleanOptions = {}): string {
  const state: State = { fence: undefined, skipping: undefined };
  const kept: string[] = [];
  for (const line of body.split("\n")) {
    const text = cleanLine(line, state, options);
    if (text !== undefined) kept.push(text);
  }
  return `${kept
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim()}\n`;
}

/** The cleaned line, or `undefined` when the line is MDX plumbing that disappears. */
function cleanLine(line: string, state: State, options: CleanOptions): string | undefined {
  if (state.fence !== undefined || (state.skipping === undefined && FENCE.test(line))) {
    state.fence = nextFence(line, state.fence);
    return line;
  }
  if (state.skipping !== undefined) {
    if (SKIP_END[state.skipping].test(line)) state.skipping = undefined;
    return undefined;
  }
  if (MODULE_LINE.test(line)) {
    if (!MODULE_END.test(line)) state.skipping = "module";
    return undefined;
  }
  if (COMPONENT_OPEN.test(line)) {
    if (!TAG_END.test(line)) state.skipping = "tag";
    return undefined;
  }
  if (COMPONENT_CLOSE.test(line)) return undefined;

  let text = line.replace(COMMENT, "");
  const comment = COMMENT_START.exec(text);
  if (comment !== null) {
    text = text.slice(0, comment.index);
    state.skipping = "comment";
  }
  if (text.trim() === "" && line.trim() !== "") return undefined;
  return rewriteLine(text, options);
}

function nextFence(line: string, fence: string | undefined): string | undefined {
  const marker = FENCE.exec(line)?.[1];
  if (marker === undefined) return fence;
  if (fence === undefined) return marker;
  const closes = marker[0] === fence[0] && marker.length >= fence.length && line.trim() === marker;
  return closes ? undefined : fence;
}

function rewriteLine(line: string, { site, headingShift = 0 }: CleanOptions): string {
  let text = line.replace(LOCAL_IMAGE, "$1");
  if (site !== undefined) text = text.replace(ROOT_LINK, `](${site.origin}/`);
  const heading = HEADING.exec(text);
  if (heading === null || headingShift === 0) return text;
  return `${"#".repeat(Math.min(6, heading[1].length + headingShift))}${heading[2]}`;
}
