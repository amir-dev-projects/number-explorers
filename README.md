# Number Explorers

<p align="center">
  <img src="https://raw.githubusercontent.com/amir-dev-projects/number-explorers/main/af-logo.png" alt="AF monogram — Amir Fatemi" width="150" />
</p>

<p align="center"><strong>A personal project by Amir Fatemi</strong></p>

**Discover Numbers. Explore Math. Solve the World.**

Number Explorers is a comprehensive, play-based mathematics learning application for children in Kindergarten, Grade 1, and Grade 2. It is intended to become a trusted, go-to learning reference for the foundational mathematics taught across these grades—not a collection of short games or one-line explanations.

## Product vision

Help children build a deep, usable understanding of mathematics. They should learn what a concept means, see why a method works, practise it in different ways, explain their thinking, and apply it to familiar situations.

Approved learning companion artwork is stored locally in the repository and served through the GitHub Pages project path, avoiding runtime dependencies on the Clock Learning repository.\n\nThe application combines:
1. **Structured courses** that teach concepts thoroughly and progressively.
2. **Interactive learning tools** that let children manipulate mathematical objects and see relationships.
3. **Practice and games** that develop fluency without making speed or guessing the goal.
4. **Stories and real-life missions** that connect mathematics to everyday experiences.
5. **Review and assessment** that help children retain knowledge and identify gaps.
6. **Parent-facing guidance** that explains what a child is learning and suggests ways to practise away from the screen.

## Core content principle: child-friendly does not mean superficial

The audience is young, but the learning material must still be substantial, accurate, carefully structured, and complete. Do not reduce lessons to a single sentence, a quick definition, or a short quiz simply because the learner is five to eight years old.

Each course and module should work as a useful reference that a child, parent, or educator can return to. Use clear language, short paragraphs where appropriate, examples, illustrations, worked solutions, guided practice, independent practice, common mistakes, checks for understanding, and practical applications. Explain concepts step by step and revisit them from different angles.

Keep the language accessible without removing important mathematical reasoning. Introduce correct mathematical vocabulary, explain what it means in child-friendly terms, and use it consistently. A longer lesson is appropriate when the concept needs it; organize it into manageable sections and interactive steps rather than cutting out essential explanations.

A typical lesson should include, as appropriate:
- **Learning goals:** what the learner will understand or be able to do.
- **Connect to what they know:** a familiar situation or prerequisite concept.
- **Teach the idea:** a clear explanation using the right mathematical language.
- **Show it:** concrete objects, visual models, diagrams, number lines, or manipulatives.
- **Work through examples:** step-by-step examples, including why each step makes sense.
- **Try together:** scaffolded questions with hints and feedback.
- **Practise independently:** varied questions that check understanding, not just repetition.
- **Use it in real life:** a story, problem, or practical mission.
- **Check understanding:** questions that reveal whether the child understands the concept.
- **Review and remember:** a brief recap and links to earlier and upcoming concepts.

Not every lesson needs every section, and sections should be adapted to the learner's age and concept. The standard is depth and completeness, presented in an age-appropriate way.

## Curriculum documentation

The detailed curriculum is maintained separately so that content authors and developers can work from clear grade-level objectives and consistent lesson standards.

- [Master curriculum map and grade comparison](docs/curriculum/README.md)
- [Kindergarten mathematics curriculum](docs/curriculum/kindergarten.md)
- [Grade 1 mathematics curriculum](docs/curriculum/grade-1.md)
- [Grade 2 mathematics curriculum](docs/curriculum/grade-2.md)
- [Lesson authoring and quality standard](docs/curriculum/lesson-standard.md)

These documents define the initial Number Explorers product curriculum. They are not a claim of official provincial alignment. Jurisdiction-specific mapping must be researched and documented before such a claim is made.

## Target learners and curriculum baseline

The application supports all three grade levels from the beginning. Grade is a starting point for navigation and recommendations, not a hard limit on what a child can learn. Children should be able to revisit earlier concepts or explore more advanced material.

| Learning area | Kindergarten | Grade 1 | Grade 2 |
|---|---:|---:|---:|
| Number recognition | 1–100 | 1–1,000 | 1–1,000 |
| Counting | Up to 100 | Up to 1,000 | Up to 1,000 |
| Addition | Within 50 | Within 100 | Within 100 |
| Subtraction | Within 50 | Within 100 | Within 100 |

These are the current product targets. Within each range, teach progressively—for example, addition within 10, then 20, then 50—using readiness checks and evidence of understanding. Do not assume that a child has mastered every calculation in a range merely because the range is available.

Multiplication and division are included across the product, introduced developmentally:
- Kindergarten: informal grouping, sorting, and fair sharing with objects; focus on the concepts rather than formal notation.
- Grade 1: equal groups, repeated addition, and sharing/grouping activities.
- Grade 2: arrays, multiplication facts and related division facts, with visual models and practical problems.

Other topics should be developed into a coherent grade-level scope and sequence, including number sense, place value, patterns, comparison, mathematical language, and age-appropriate problem solving. Any additional curriculum claims or provincial alignment must be researched and documented before being presented as official alignment.

## Learning environments

The four operations are the core mathematical adventures, supported by a practical application environment.

- **Addition Island:** combining quantities, number bonds, counting on, strategies, and addition problems.
- **Subtraction Valley:** taking away, comparing, finding the difference, missing values, and subtraction strategies.
- **Multiplication Forest:** equal groups, repeated addition, arrays, patterns, and multiplication.
- **Division Kingdom:** fair sharing, grouping, arrays, and the relationship between multiplication and division.
- **Everyday Math World:** meaningful missions in familiar settings such as a supermarket, kitchen, bakery, playground, zoo, school, and construction site.

These are learning contexts, not isolated silos. A child should encounter the same concept in lessons, manipulatives, practice, stories, and real-life problems.

## Learning approach

Use a progression from **concrete to visual to abstract**:
1. Manipulate real or illustrated objects.
2. Represent the idea with pictures, diagrams, number lines, ten frames, charts, or arrays.
3. Connect the representation to mathematical symbols and written methods.
4. Explain the reasoning and apply it independently.

Provide reusable interactive tools, including counting blocks, number lines, ten frames, hundreds charts, place-value blocks, equal-group builders, and sharing boards.

## Characters and visual identity

Reuse the exact established Clock Learning characters and artwork as the visual source of truth:
- Boy explorer: curly brown hair, blue hoodie, orange backpack.
- Girl explorer: brown hair, yellow headband, pink hoodie, purple backpack.
- Dog mascot: small white-and-tan dog with its established yellow accessory.

Preserve their original designs, facial features, clothing, proportions, colours, and personality. New scenes must use the supplied Clock Learning artwork as character references; do not independently redesign or approximate the characters.

Maintain the established colourful, detailed 3D storybook illustration style, warm lighting, rich environments, expressive characters, and polished educational scenes.

**Characters and illustrations must teach.** The boy, girl, and dog are learning companions who demonstrate concepts, manipulate objects, model problem-solving, give visual hints, and participate in missions. Do not place them in a scene merely as decoration. Every illustration should teach, explain, guide, or reinforce a learning objective. Mathematical objects and numbers must be clear, accurate, and easy to interpret.

**No emojis anywhere in the application or its learning content.** Use illustrations, purpose-designed icons, diagrams, and meaningful animations instead.

## Feedback, progression, and retention

Use a deterministic learning engine initially; generative AI is not required for routine instruction or feedback. Track useful learning evidence such as accuracy, attempts, use of hints, strategy, independence, and later success on review questions. Interpret response time cautiously; speed must not be treated as the main measure of ability.

When a learner struggles, respond constructively:
1. Identify the likely misconception without labelling the child.
2. Show a concrete or visual representation.
3. Demonstrate the reasoning step by step.
4. Offer a similar guided question.
5. Revisit the concept later without the same support.

Use spaced review so children meet important concepts again after learning them. Reward effort, sound reasoning, persistence, and demonstrated understanding—not random tapping, speed alone, or repeated guessing.

## Product experience and accessibility

- Design for Kindergarten, Grade 1, and Grade 2 from the initial release.
- Use accessible language, readable typography, large touch targets, and responsive layouts.
- Support audio narration and visual instructions.
- Break substantial lessons into manageable sections without omitting important teaching.
- Avoid punitive feedback, unnecessary countdowns, and pressure-based competition.
- Provide a child experience and a separate parent-facing progress view.
- Do not include advertising, public chat, or unnecessary external links.
- Collect minimal personal information and keep child learning data private.

## Technology and hosting direction

- Repository: [amir-dev-projects/number-explorers](https://github.com/amir-dev-projects/number-explorers)
- Hosting target: GitHub Pages.
- Source control and deployment: GitHub and GitHub Actions.
- Preferred implementation direction: React, Vite, and TypeScript for a static application compatible with GitHub Pages.
- Begin local-first, with learning progress stored on the device and no mandatory account.
- Keep curriculum content structured and separate from presentation components.
- Consider cloud synchronization only when there is a clear product need and appropriate privacy controls.

The application should be designed for static hosting and a project-site path (currently intended as `/number-explorers/`). Verify the actual deployment configuration before release. Offline support can be added progressively; do not claim full offline capability until it is implemented and tested.

## Development principles

1. Build one complete learning experience end to end before scaling content: instruction, visual explanation, interaction, guided practice, independent assessment, feedback, and progress recording.
2. Build reusable learning tools and lesson patterns rather than one-off screens.
3. Keep curriculum content accurate, consistent, and reviewable.
4. Treat educational quality and visual quality as equally important.
5. Test with children and parents; observe comprehension and usability, not just task completion.
6. Document learning objectives, prerequisites, examples, misconceptions, assessment criteria, and progression for each module.

## Application implementation

The application now includes complete learning worlds for Number Sense, Addition Island, Subtraction Valley, Multiplication Forest, Division Kingdom, Patterns & Relationships, Measurement, Data Detectives, Everyday Math World, Shapes & Space, Odd & Even Numbers, and Canadian Money. Patterns & Relationships includes five learning steps across Kindergarten, Grade 1, and Grade 2, with 60 varied challenges per step, interactive sequence models, hints, feedback, and saved skill evidence. Measurement & Units includes eight learning steps across all three grades, with 60 varied challenges per step, visual length, mass, capacity, time, temperature, speed and area models, metric units, thermometers, speed comparisons, square-unit grids, hints, feedback, and saved skill evidence. Data Detectives includes five learning steps across all three grades, with 60 varied challenges per step, sorting activities, survey questions, tally tables, picture graphs, evidence-based interpretation, and chance language. Everyday Math World includes six real-life missions across all three grades, with 60 varied challenges per mission, practical problem solving, visual models, hints, feedback, and saved skill evidence. Shapes & Space includes six geometry learning steps across all three grades, with 60 challenges per step, interactive 2D and 3D shape galleries, composition activities, symmetry practice, and grid-map challenges. Odd & Even Numbers includes four learning steps across all three grades, with 60 challenges per step, visual pairing models, number patterns, parity rules for addition and subtraction, and number ranges up to 1,000. Canadian Money includes five learning steps across all three grades, with 60 challenges per step, Canadian coin and banknote visuals, value comparisons, counting, equivalent combinations, shopping and change. Other courses remain clearly marked as in development until their lessons meet the curriculum quality gate. The app is built with React, TypeScript, and Vite, with a GitHub Actions workflow for GitHub Pages deployment.

## Initial implementation sequence

1. Establish the application shell, navigation, design system, character asset references, and GitHub Pages deployment.
2. Build the curriculum map and reusable lesson structure for all three grades.
3. Build a complete addition lesson and interactive manipulatives as the first vertical slice.
4. Extend foundational number sense, addition, and subtraction across the agreed grade ranges.
5. Add developmentally appropriate multiplication and division modules.
6. Add everyday math missions, stories, review, progression, and parent-facing guidance.
7. Test content, accessibility, responsiveness, privacy, and deployment before public release.

## Guiding principle

**If a child cannot understand the mathematical idea beyond selecting the correct answer in a game, the lesson is not finished.**

Number Explorers should be a place children can learn from, practise with, and return to as their understanding grows.
