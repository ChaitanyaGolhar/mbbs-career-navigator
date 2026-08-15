# MBBS Career Navigator V3

## Critical fix in V3

The previous version saved answers in two forms:

- `answers.Q1`
- nested fields such as `answers.context.educationStage`

But the profile and prompt generator were reading strings like:

`answers["context.educationStage"]`

That property does not exist.

V3 fixes this by using `getNested()` everywhere.

Therefore the final prompt now receives the actual assessment data.

Example:

```text
MBBS stage: 3rd year
Academic situation: Doing well
Current career preference: USMLE / USA
Patient interaction importance: 4/5
Career priorities:
- Income
- International opportunities
...
```

## Run

```bash
python -m http.server 5500
```

Then open:

http://localhost:5500

Hard refresh:

Ctrl + Shift + R

## Expected test

Take two tests with deliberately opposite answers.

Test A:
- 1st year
- strong clinical interest
- Indian PG
- high patient interaction
- low technology
- high training tolerance

Test B:
- final year
- technology/business
- international
- low patient interaction
- high technology
- low training tolerance

The generated prompts should visibly differ.

The debug line on the prompt screen also reports the number of stored answer fields and adaptive branch.
