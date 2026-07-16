# CLAUDE.md

## Stack
- HTML, CSS, JavaScript
- React (learning)
- Node.js

## conventions
- Use Conventional Commits format for all commits
- Keep code clean and readable

## Editor
- VS Code

## AI Assistant
- Claude (Anthropic)
## Project Rules (learned from FE-03 workflow drill)

1. Every form input must have a linked <label> and, on validation error, the error message must use role="alert" and the input must have aria-invalid="true" — this is testable by inspecting the DOM/markup after triggering an error, and it is not optional even for quick prototypes.
2. Prompts to the AI must specify exact file paths for new components (e.g., src/components/forms/) — letting the AI guess the structure works but produces inconsistent paths across features.
3. Every feature request to the AI must include a verification step (a test checklist or explicit test cases) in the same prompt — asking for tests afterward in a separate prompt produces weaker coverage than asking upfront.