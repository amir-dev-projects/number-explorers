# Number Explorers — Phase 1 Implementation

## Goal

Deliver the first usable application slice: a responsive learning home for Kindergarten, Grade 1 and Grade 2, plus one interactive addition lesson. The initial build is a foundation, not a claim that the full curriculum is complete.

## Included in the first slice

- Grade selection for all three grades.
- Grade-specific number and addition learning ranges from the approved curriculum map.
- Course catalogue covering number sense, all four operations, patterns, geometry, measurement, data, and practical math missions.
- Addition Island learning path for Kindergarten, Grade 1, and Grade 2, with four activities per grade: joining groups, number bonds, counting on, and tens-and-ones/place-value strategies. Each activity includes a grade-specific context, concrete or visual representation, worked strategy, and 30 practice challenges per unit, including finding totals, missing addends, checking incorrect statements, new number pairs, and real-world applications. Each round includes answer feedback and a contextual hint. The exploration step also includes a hands-on counter builder. Practice includes number-line jumps, ten-frame visual challenges and missing-number boxes. Unit completion is saved locally.
- Responsive layouts for desktop, tablet, and mobile.
- GitHub Pages build and deployment workflow.
- Local persistence for selected grade and completed lesson count.

- Subtraction Valley learning path for Kindergarten, Grade 1, and Grade 2: take away, find a missing part, compare groups, and subtract across a ten. Each unit includes a concrete visual model, a worked strategy, and 30 practice challenges per unit (find the difference, missing number, error checking, new subtraction situations, and contextual missions). Progress is saved locally.\n\n- Both operations now include three additional worked examples and a 30-question practice sequence per unit (four core rounds plus 26 additional challenges). Across four units in each operation, that provides 120 addition and 120 subtraction challenges per grade. Practice includes changing number pairs, missing-number boxes, number-line jumps or countdowns, ten-frame or counter-frame visual challenges, error checking and varied application prompts, with grade-sensitive number ranges.\n\n## Learning integrity

The initial lesson is intentionally an addition vertical slice. Other course cards are shown as planned/in-development, not as finished content. The lesson uses a concrete-to-visual-to-symbolic progression. Correct answers are not treated as sufficient evidence of mastery; later phases should add varied assessment, independent practice, misconception diagnosis, and spaced review.

## Completed follow-up work

- Copied the approved adventure-map and clock-master companion artwork into this repository under public/images, preserving the original WebP files.
- Replaced application references to external Clock Learning image URLs with local assets that respect Vite's project-site base path.
- Added a reusable browser-native Canadian English read-aloud control for lesson explanations and practice questions across all 12 learning worlds.
- Added a parent-facing progress summary by learning world, including grade-specific mastery, practice, and accuracy.
- Extracted reusable base-ten place-value blocks and ten-frame visuals for addition and subtraction practice.
- Added browser-native read-aloud narration across all 12 learning worlds, including lesson explanations and practice questions.
- Added visible keyboard focus styles and reduced-motion support.
- Verified the GitHub Pages project-site path /number-explorers/ and successful production deployments.

## Remaining follow-up work

1. Continue separating structured lesson content and question banks from React presentation components.
2. Continue extracting reusable manipulatives for number paths, hundreds charts, equal-group building, and fair-sharing activities.
3. Complete and review full lesson sequences for all three grades and all curriculum strands.
4. Complete manual keyboard and screen-reader checks, then test across supported browsers and mobile devices.

## Release gate

Do not mark a course as ready until it meets the quality gate in the curriculum map and lesson standard. Explanations must be substantial enough to teach the idea, examples must explain why each step works, and illustrations must directly support mathematical understanding.


## Adaptive practice

Addition Island and Subtraction Valley adjust the generated challenge range during practice. Three consecutive correct answers raise the difficulty by one level; two consecutive incorrect attempts lower it by one level. The child stays on the same question after an incorrect answer, receives a hint, and sees an extra supportive prompt after a further attempt. The system resets its streak and difficulty when the learner switches units. Difficulty remains within each grade's intended number range; it changes the size of generated practice values rather than skipping lesson concepts.


## Skill progress and spaced review

A local-only skill record is saved per grade and unit in `ne-skill-progress`. Each checked answer updates the attempt count, correct count, and last-practised timestamp. A skill is marked as practising after two attempts; it is marked as mastered after at least five attempts when cumulative accuracy is 80% or higher. Mastered skills receive a review date three days later; developing skills receive a one-day revisit interval. The home screen shows a compact skill-progress panel with direct links back to the relevant learning unit. Number Sense, Addition Island and Subtraction Valley all contribute attempts. Progress stays in the browser's local storage and is not synced between devices.


## Spaced review inside later practice

When a learner enters an Addition Island or Subtraction Valley unit, the activity checks for another skill in the same grade and subject that is due for review. If one is due, one short review question is placed at the beginning of the practice sequence. The question is built from the earlier unit's taught example, and its attempt is recorded against that earlier skill rather than the current unit. A learner therefore revisits an older idea while working in a new unit. Only one due review is inserted per activity session, and skills that are still at the starting stage are not inserted. The existing review schedule remains local to the browser.
