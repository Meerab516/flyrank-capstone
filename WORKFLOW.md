# WORKFLOW.md — Prompting Round Comparison

## The Drill
I built the same feature (a settings form with validation) twice on two independent branches, using two different prompting approaches, to see how much the prompt itself changes the output quality.

## Round 1 — Vague Prompt (round-1-vague)
Prompt used: "Add a settings form with validation"

The AI explored the repo, found it mostly empty, and made its own decisions about everything: field names, validation rules, styling, and file structure. It produced a working form with Full Name, Email, and a Notification Preference dropdown, basic required-field checks, and an email format check. It looked reasonable on the surface, and I accepted the output without reviewing it, per the drill's rules.

## Round 2 — Precise Prompt (round-2-precise)
Prompt used: A detailed spec listing exact fields, validation rules, accessibility requirements (labels linked to inputs, aria-invalid, role="alert"), success/reset behavior, exact file paths, and a request for a manual test checklist covering empty fields, invalid email, valid submission, and keyboard/screen-reader access.

The output matched the spec closely: correct file paths (src/components/forms/SettingsForm.jsx, SettingsForm.css, src/utils/validation.js), a SettingsForm.test-checklist.js file, and accessibility attributes actually present in the markup.

## What Actually Differed (Diffs, Not Vibes)
- Accessibility: Round 1's error messages were plain text with no role="alert" or aria-invalid on the inputs. Round 2 added both — this is the AI mistake I caught: Round 1's form would fail a screen-reader test silently, and I only noticed because Round 2's explicit accessibility requirement forced a side-by-side check of the markup.
- Verification artifact: Round 1 had no test checklist at all. Round 2 produced SettingsForm.test-checklist.js, which I could actually run through manually against the four scenarios.
- File structure: Round 1 guessed a reasonable structure; Round 2 followed the exact paths I specified, which matters once other files start importing from fixed locations.
- Edge cases: Both handled empty fields and invalid email, but only Round 2's spec explicitly called out keyboard tab order, which I verified by tabbing through the form manually.

## Review Effort
Round 1 felt faster to prompt but took longer to trust — I had to read every line of generated code myself to find the accessibility gap, since nothing told me what to check. Round 2 took longer to write (the prompt itself was ~150 words vs. 6), but review was faster and more targeted: I tested exactly the four cases the checklist named and knew what "done" looked like before I started. End-to-end, Round 2 was the faster path once review time is counted.

## One Thing I'll Change Going Forward
I'll keep writing an explicit accessibility requirement and a verification step into every prompt from now on — Round 1 proved that without asking for it directly, the AI won't surface accessibility issues on its own, and I won't catch them either unless I know to look.