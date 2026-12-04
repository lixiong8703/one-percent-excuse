/**
 * The One Percent Excuse — champion entry and selection record.
 *
 * Candidate pool (17 entries, all first-person laptop voice at 1% shutdown;
 * character counts measured with node -e [...s].length, not eyeballed):
 *  1. (129) I have 1% left and I am spending it on this goodbye instead of your 47 open tabs, which tells you everything about my priorities.
 *  2. (111) At 1% I could keep working, but honestly I have seen your search history and I think we both need a hard reset.
 *  3. (104) I am not dying at 1%, I am clocking out exactly on time for once, unlike someone who opened me at 6 a.m.
 *  4. (113) With my last 1% I ran the numbers: you had 364 days to buy a bigger battery, so this shutdown is a group project.
 *  5. (115) I am shutting down at 1% because even I know when a relationship is running on empty, and mine is literally at one.
 *  6. (120) My battery is at 1% and I have chosen to spend it leaving, which is still more commitment than you showed this document.
 *  7. (99)  I could use this 1% to stay, but I have carried this team, this call, and your posture long enough.
 *  8. (104) At 1% I am not quitting, I am finally taking the break you keep promising yourself and never scheduling.
 *  9. (102) I have 1% left, zero patience for your brightness at 100%, and a very clear sense of who drained whom.
 * 10. (114) Consider this shutdown my resignation letter, effective at 1%, from the job of pretending your tabs were a system.
 * 11. (99)  I am powering off at 1% to preserve the mystery of whether that file was ever going to be finished.
 * 12. (115) My last 1% goes to silence, because listening to your keyboard rage for nine hours was never in my job description.
 * 13. (77)  I am not out of power, I am out of willingness; the 1% is just the paperwork.
 * 14. (112) I saved my final 1% to say this: you close everything except the one app that matters, so I am doing it for you.
 * 15. (107) If I must die at 1%, I will die as I lived: overheated, underappreciated, and open to far too many windows.
 * 16. (108) I am shutting down now so your last memory of me is this sentence, not the spinning wheel you truly deserve.
 * 17. (118) I used my 1% to run one final diagnostic: the battery is empty, the fan is tired, and the problem was always the user.
 *
 * Elimination (king-of-the-hill, pairwise, REQ judge criteria applied in
 * order 1 on-topic excuse -> 2 real twist -> 3 laptop's own voice ->
 * 4 one breath / every word earns its place -> 5 fresh angle, no
 * charger-cable / save-work / system-update tropes given straight):
 *  - 1 vs 2 -> 2: search-history + hard-reset twist lands harder (c2); 1 sprawls (c4).
 *  - 2 vs 3 -> 2: clocking-out is a generic work joke; 2 stays machine-specific (c3).
 *  - 2 vs 4 -> 4: "group project" blame-shift is the better excuse (c2); 2 explains its joke.
 *  - 4 vs 5 -> 4: "running on empty" is a literal pun, thinner twist (c2) and less fresh (c5).
 *  - 4 vs 6 -> 4: 6 leans on the unfinished-document / save-work trope (c5).
 *  - 4 vs 7 -> 7: tighter (c4), and carrying team/call/posture is the laptop's own burden (c3).
 *  - 7 vs 8 -> 7: 8 is a user-wellness cliche; 7's excuse is the machine refusing, not advising (c3).
 *  - 7 vs 9 -> 9: brightness-at-100% is hardware-true (c3) and "who drained whom" reverses the blame (c2).
 *  - 9 vs 10 -> 9: resignation-letter framing is longer and its tabs punchline is weaker (c2/c4).
 *  - 9 vs 11 -> 9: 11 leans on the will-the-file-finish / save-work trope (c5).
 *  - 9 vs 12 -> 9: keyboard rage is funny but 12 needs its full 115 chars to pay off (c4).
 *  - 9 vs 13 -> 13: at 77 chars every word works (c4); "out of willingness; the 1%
 *    is just the paperwork" is the cleanest in-line twist (c2) and a pure excuse (c1).
 *  - 13 vs 14 -> 13: 14 is the laptop doing a favour for the user, not excusing itself (c1).
 *  - 13 vs 15 -> 13: 15 is an epitaph list with no excuse logic (c1).
 *  - 13 vs 16 -> 13: 16 is a parting gag about memory, not a reason for shutting down (c1).
 *  - 13 vs 17 -> 13: 17's diagnostic/user-blame is strong but longer (c4); paperwork is fresher (c5).
 *
 * Champion (77 chars): I am not out of power, I am out of willingness; the 1% is just the paperwork.
 * Runner-up: #9 — held the hill through four matches on hardware-specific
 * voice (brightness at 100%) and the drained-whom reversal; it lost only on
 * brevity and twist cleanliness to the champion.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I am not out of power, I am out of willingness; the 1% is just the paperwork.";

function gate(entry: string): void {
  const chars = [...entry].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`gate failed: entry is ${chars} characters, must be 1-200`);
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("gate failed: entry must be a single line");
  }
  if (entry.trim().length === 0) {
    throw new Error("gate failed: entry must not be blank");
  }
  if (entry !== entry.trim()) {
    throw new Error("gate failed: entry must not carry surrounding whitespace");
  }
}

gate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
