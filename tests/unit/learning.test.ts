import { expect, it } from "vitest";
import { closingSunday, command, lagosDate, prettyDate } from "../../src/lib/learning";

it("switches from Sunday catch-up to Monday at Lagos midnight", () => {
  const after = "2026-12-20T23:00:00.000Z";
  expect(lagosDate(new Date("2026-12-20T22:59:59.999Z"))).toBe("2026-12-20");
  expect(lagosDate(new Date(after))).toBe("2026-12-21");
  expect(prettyDate(after)).toContain("21 Dec");
  for (let d = 14; d <= 20; d++) expect(closingSunday("2026-12-" + d)).toBe("2026-12-20");
  expect(closingSunday("2026-12-31")).toBe("2027-01-03");
});
it("requires an explicit answer key and a valid question", () => {
  const question = { op: "activity", lessonId: "74f38807-7568-4b98-8cef-387ce9ed6426",
    title: "Listening", question: "Choose a response", date: "2026-12-20",
    choices: ["Listen", "Interrupt"], correct:"0", publish:"yes" };
  expect(command.parse(question)).toMatchObject({correct: 0});
  for (const invalid of [{correct:""}, {correct:"4"}, {choices:["One"]}, {date:"2026-02-29"}, {question:"  "}])
    expect(command.safeParse({...question,...invalid}).success).toBe(false);
});
