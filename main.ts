// Five Seconds to Explain the Glass
// ----------------------------------
// The bounty: explain "the glass" — the famous half-full / half-empty
// glass — in about five seconds, as ONE printed line. Five seconds of
// speech is roughly fifteen to twenty words, so the whole explanation
// has to land inside a single short sentence and still be funny.
//
// The joke this entry bets on: the glass was never half anything.
// Half of it is water and half of it is air, which makes it completely
// full — the optimist and the pessimist have spent a century arguing
// over which half of a full glass they personally ordered. The line
// explains the glass, settles the argument, and mocks both sides of
// it, all inside the five-second budget.

// The gate this entry holds itself to. The line must be:
//   * exactly one line (no embedded newlines),
//   * short enough to say out loud in five seconds
//     (at most MAX_CHARS characters, at most MAX_WORDS words),
//   * plain printable text, so it renders the same everywhere.
const MAX_CHARS = 140;
const MAX_WORDS = 22;

// The two halves of the glass, as measured by anyone who has ever
// actually looked at one instead of philosophising about it.
interface GlassContents {
  waterShare: number; // fraction of the glass holding water
  airShare: number; // fraction of the glass holding air
}

// Measure the canonical glass: poured to the middle, left alone.
function measureTheGlass(): GlassContents {
  return { waterShare: 0.5, airShare: 0.5 };
}

// Total fullness of the glass. Optimists count only the water and
// pessimists count only the missing water; the honest total counts
// everything the glass is holding, which is all of it.
function totalFullness(contents: GlassContents): number {
  return contents.waterShare + contents.airShare;
}

// Build the explanation line from the measurement, so the punchline
// is computed from the glass rather than merely asserted about it.
function explainTheGlass(contents: GlassContents): string {
  const percent = Math.round(totalFullness(contents) * 100);
  // Plain ASCII punctuation only (see the gate below): a colon and a
  // full stop carry the pause the joke needs, no fancy dashes.
  return (
    `The glass is ${percent}% full: half water, half air. ` +
    "Optimists and pessimists are just arguing over which half they ordered."
  );
}

// Check a candidate line against the gate described above. Returns a
// list of problems; an empty list means the line may be printed.
function gateProblems(line: string): string[] {
  const problems: string[] = [];
  if (line.includes("\n") || line.includes("\r")) {
    problems.push("the explanation must be a single line");
  }
  if (line.length > MAX_CHARS) {
    problems.push(`too long to say in five seconds: ${line.length} > ${MAX_CHARS} characters`);
  }
  const words = line.split(/\s+/).filter((w) => w.length > 0).length;
  if (words > MAX_WORDS) {
    problems.push(`too many words to say in five seconds: ${words} > ${MAX_WORDS}`);
  }
  if (!/^[\x20-\x7E]+$/.test(line)) {
    problems.push("the explanation must be plain printable ASCII");
  }
  return problems;
}

function main(): void {
  const line = explainTheGlass(measureTheGlass());
  const problems = gateProblems(line);
  if (problems.length > 0) {
    throw new Error("entry line failed its own gate: " + problems.join("; "));
  }
  console.log(line);
}

main();
