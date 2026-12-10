import { mkdirSync, writeFileSync } from "node:fs";

const entry = `Dear future me,

Do you remember that March night at 2 a.m. when you dumped everything at the bottom — hands shaking over the sell button, certain it was going to zero? You locked in the loss, and then watched it climb back for weeks.

The lesson isn't never sell. It's never decide while your hands are shaking. Sleep first. The market will still be there in the morning. The fear won't be.

Trust the plan you wrote on a calm day — not the panic you feel at 2 a.m.
— Me`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
