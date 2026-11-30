# Number Sense — First Interactive Release

## Scope delivered

This release adds an interactive Number Sense learning path for Kindergarten, Grade 1, and Grade 2. It contains four connected learning units for each grade:

1. Counting and quantity.
2. Reading, writing, and representing numbers.
3. Comparing and ordering numbers.
4. Composing and decomposing numbers.

Each unit includes a grade-specific learning goal, explanation, worked example, a visual or concrete model, independent answer selection, feedback, a hint, and a contextual application or common-mistake reminder. The child can move between units and grades. Unit completion and grade selection are saved in browser local storage.

## Grade-specific focus

- Kindergarten: one-to-one counting, cardinality, numeral and quantity connections, comparing groups, and composing small numbers. The 1–100 range remains a progressive product target, not an expectation that every learner immediately works abstractly at that range.
- Grade 1: counting and representing quantities, hundreds/tens/ones foundations, three-digit numerals, and place-value comparison and composition.
- Grade 2: digit value, expanded representations, place-value comparison, and equivalent standard/non-standard compositions.

## Important learning-design decisions

- Grade 1 and Grade 2 place-value models use separate hundreds, tens, and ones representations rather than decorative dots that could misrepresent the quantity.
- The lessons explain why the mathematical relationship works, not only which answer to choose.
- The app does not use speed as a measure of learning.
- Number Sense is labelled “Foundations available” rather than claiming the entire curriculum strand is complete.

## Remaining work before calling Number Sense complete

1. Add the full counting sequences and interactive number paths/hundred chart through each grade's agreed range.
2. Add skip-counting activities (2s, 5s, 10s) with concrete groups and patterns.
3. Add richer ordering, missing-number, benchmark, and estimation activities.
4. Add multiple independent practice formats per unit, including build-a-number, matching, error correction, and explanation prompts.
5. Add a delayed retrieval/review path and record hint use and performance by skill rather than only counting completed units.
6. Add meaningful interactive real-world missions and parent/educator offline activities.
7. Add narration and accessibility testing, and replace the temporary external character-art references with approved local assets.

## Verification

The GitHub Actions workflow successfully installed dependencies, ran the TypeScript/Vite production build, uploaded the Pages artifact, and deployed the site.


## Interactive number exploration tools

The Number Sense page includes a visual number explorer above the lesson steps:

- A clickable chart from 0–100, including zero, with the selected number clearly highlighted.
- A Kindergarten-friendly 0–20 focus by default, with an option to reveal 0–100. Grade 1 and Grade 2 open with the full chart.
- Previous and next number controls, including the transition from 1 back to 0.
- A number-facts strip showing odd/even, groups of ten, and ones left over.
- Counting-pattern controls for 1s, 2s, 3s, 4s, 5s, and 10s, with matching chart highlights.
- A selectable skip-count sequence for the chosen pattern.
- A concrete tens-and-ones build for the selected number.
- Changing grade resets the explorer to a clean starting state.

This is an exploration aid, not a timed test. Children can select numbers and observe patterns at their own pace. The 0–100 explorer is a common visual tool; it does not replace the broader grade-level counting and number-range lessons up to 1,000.
