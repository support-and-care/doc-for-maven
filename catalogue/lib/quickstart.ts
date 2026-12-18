import type { Plugin } from "./catalogue";

// The pom.xml snippet of the plugin page, as lines of coloured pieces.

export type TokenKind = "tag" | "value" | "text";
export type Token = { kind: TokenKind; text: string };
export type Line = Token[];

const INDENT = "  ";

function line(depth: number, ...tokens: Token[]): Line {
  return depth > 0 ? [{ kind: "text", text: INDENT.repeat(depth) }, ...tokens] : tokens;
}

const tag = (text: string): Token => ({ kind: "tag", text });
const value = (text: string): Token => ({ kind: "value", text });

// <name>value</name> on one line.
function element(depth: number, name: string, content: string): Line {
  return line(depth, tag(`<${name}>`), value(content), tag(`</${name}>`));
}

function goals(depth: number, names: string[]): Line[] {
  // One goal fits on one line, as in the design: <goals><goal>shade</goal></goals>
  if (names.length === 1) {
    return [line(depth, tag("<goals><goal>"), value(names[0]), tag("</goal></goals>"))];
  }
  return [
    line(depth, tag("<goals>")),
    ...names.map((name) => element(depth + 1, "goal", name)),
    line(depth, tag("</goals>")),
  ];
}

export function pomSnippet(plugin: Plugin): Line[] {
  const { executions = [], configuration = {} } = plugin.quickstart ?? {};
  const lines: Line[] = [
    line(0, tag("<plugin>")),
    element(1, "groupId", plugin.groupId),
    element(1, "artifactId", plugin.name),
    element(1, "version", plugin.version),
  ];

  const parameters = Object.entries(configuration);
  if (parameters.length > 0) {
    lines.push(line(1, tag("<configuration>")));
    for (const [name, content] of parameters) lines.push(element(2, name, String(content)));
    lines.push(line(1, tag("</configuration>")));
  }

  if (executions.length > 0) {
    lines.push(line(1, tag("<executions>")));
    for (const execution of executions) {
      lines.push(line(2, tag("<execution>")));
      if (execution.phase) lines.push(element(3, "phase", execution.phase));
      lines.push(...goals(3, execution.goals));
      lines.push(line(2, tag("</execution>")));
    }
    lines.push(line(1, tag("</executions>")));
  }

  lines.push(line(0, tag("</plugin>")));
  return lines;
}

export function toText(lines: Line[]): string {
  return lines.map((tokens) => tokens.map((token) => token.text).join("")).join("\n");
}
