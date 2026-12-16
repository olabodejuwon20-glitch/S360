export function makeLoginLimit(maximum: number, windowMs: number) {
  let windowEnd = 0;
  let used = 0;
  return (now = Date.now()) => {
    if (now >= windowEnd) { windowEnd = now + windowMs; used = 0; }
    if (used >= maximum) return false;
    used += 1;
    return true;
  };
}

// One loopback process with two fixtures. This budget stores no identifiers.
export const allowLogin = makeLoginLimit(process.env.S360_TEST_SINGLE_ATTEMPT === "1" ? 1 : 20, 60_000);
