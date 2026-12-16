# ASSET_SOURCES.md — LEO Play School

This file records the exact source, licence/origin, child image privacy status, intended section and alternative text for every visual asset in the LEO Play School demonstration website.

## 1. Official Brand Logo

| Asset Filename | Original Source | Licence / Permission | Child Image Considerations | Intended Website Section | Alternative Text | Asset Type | Demonstration Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `public/assets/branding/logo.png` | `https://www.legendaryone.in/logo.png` | Supplied official brand logo | None (brand mark only) | Desktop Header, Mobile Header, Mobile Drawer, Footer, Browser Favicon | `LEO Play School official logo` | Raster PNG | Mandatory Official Logo |

## 2. Original Storybook Illustrations (Locally Generated SVGs)

Because real-world child photography permissions cannot be verified for a fictional demonstration school—and to uphold strict child privacy—all classroom, programme, creative studio, outdoor garden, storybook, parent resource, and gallery visuals are original, locally generated SVG picture-book illustrations stored in `public/assets/images/`. No photographs of real children, real schools or private social media accounts are used.

| Asset Filename Pattern | Original Source | Licence / Permission | Child Image Considerations | Intended Website Section | Alternative Text Summary | Asset Type | Demonstration Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `public/assets/images/hero/hero-classroom.svg` | Original project SVG illustration | Project original asset | Fictional illustrated figures only; no real children | Hero (`Hero.jsx`) | Representative storybook illustration of supervised classroom play | Original SVG | Fictional Demonstration |
| `public/assets/images/hero/hero-reading.svg` | Original project SVG illustration | Project original asset | Fictional illustrated figures only; no real children | Hero, Family Sessions, Learning Spaces, FAQ | Representative storybook illustration of shared picture-book reading | Original SVG | Fictional Demonstration |
| `public/assets/images/hero/hero-hands-painting.svg` | Original project SVG illustration | Project original asset | Illustrative studio tabletop only | Hero, Learning Gardens | Representative storybook illustration of painting supplies and art paper | Original SVG | Fictional Demonstration |
| `public/assets/images/programmes/toddler-discovery.svg` | Original project SVG illustration | Project original asset | Fictional illustrated figures only | Toddler Discovery, Settling-In | Representative illustration of caregiver-and-toddler sensory play | Original SVG | Fictional Demonstration |
| `public/assets/images/programmes/playgroup.svg` | Original project SVG illustration | Project original asset | Fictional illustrated figures only | Playgroup, Play Philosophy, Learning Spaces | Representative illustration of block play in a sunlit room | Original SVG | Fictional Demonstration |
| `public/assets/images/programmes/nursery.svg` | Original project SVG illustration | Project original asset | Fictional illustrated figures only | Nursery / Pre-KG, Play Philosophy | Representative illustration of craft and learning materials | Original SVG | Fictional Demonstration |
| `public/assets/images/programmes/lkg.svg` | Original project SVG illustration | Project original asset | Fictional illustrated figures only | Lower Kindergarten (LKG), Learning Gardens | Representative illustration of letter tiles and early literacy play | Original SVG | Fictional Demonstration |
| `public/assets/images/programmes/ukg.svg` | Original project SVG illustration | Project original asset | Fictional illustrated figures only | Upper Kindergarten (UKG) | Representative illustration of storybook and numeracy exploration | Original SVG | Fictional Demonstration |
| `public/assets/images/programmes/daycare.svg` | Original project SVG illustration | Project original asset | Fictional illustrated space only | Daycare / Extended Care, Learning Spaces | Representative illustration of a calm reading and rest corner | Original SVG | Fictional Demonstration |
| `public/assets/images/montessori-inspired/wooden-shelves.svg` | Original project SVG illustration | Project original asset | Objects and shelves only | Montessori-Inspired Learning, Learning Spaces | Representative illustration of low birch shelves with wooden trays | Original SVG | Fictional Demonstration |
| `public/assets/images/nature/outdoor-garden.svg` | Original project SVG illustration | Project original asset | Outdoor garden illustration | Nature & Physical Learning, Learning Gardens, Spaces | Representative illustration of a sunlit preschool herb garden | Original SVG | Fictional Demonstration |
| `public/assets/images/creative-learning/art-studio.svg` | Original project SVG illustration | Project original asset | Art table and easel only | Creative Expression, Creative Workshops, Spaces | Representative illustration of a sunlit children's art studio | Original SVG | Fictional Demonstration |
| `public/assets/images/school/welcome-classroom.svg` | Original project SVG illustration | Project original asset | Fictional illustrated figures only | About Play School (`AboutPlaySchool.jsx`) | Representative illustration of a warm sunlit classroom | Original SVG | Fictional Demonstration |
| `public/assets/images/safety/safety-classroom.svg` | Original project SVG illustration | Project original asset | Fictional illustrated figures only | Child Safety & Wellbeing | Representative illustration of supervised classroom interaction | Original SVG | Fictional Demonstration |
| `public/assets/images/admissions/enquiry-scene.svg` | Original project SVG illustration | Project original asset | Fictional illustrated figures only | Admission Enquiry Preview | Representative storybook illustration of supervised preschool play | Original SVG | Fictional Demonstration |
| `public/assets/images/contact/school-entrance.svg` | Original project SVG illustration | Project original asset | Building and garden illustration only | Contact & School Information | Representative storybook illustration of a welcoming schoolhouse | Original SVG | Fictional Demonstration |
| `public/assets/images/final-cta/sunlit-play.svg` | Original project SVG illustration | Project original asset | Fictional illustrated figures only | Final CTA (`FinalCTA.jsx`) | Representative storybook illustration of children in a sunlit garden | Original SVG | Fictional Demonstration |
| `public/assets/images/parent-resources/*.svg` (8 files) | Original project SVG illustrations | Project original asset | Illustrative botanical/play motifs only | Parent Resource Corner (8 articles) | Representative storybook article illustrations | Original SVG | Fictional Demonstration |
| `public/assets/images/gallery/gal-01.svg` – `gal-24.svg` (24 files) | Original project SVG illustrations | Project original asset | Fictional illustrated figures/objects only; no real children | Childhood Moments Gallery & Parent Partnership | Representative demonstration illustrations across 6 gallery categories | Original SVG | Fictional Demonstration |

## 3. Inline Interactive React SVG Illustrations

The following educational diagrams are implemented as accessible inline React SVG components with text alternatives:
- `LearningPhilosophyFlower.jsx` — 6-petal play-based learning flower
- `LearningGarden.jsx` — 8-zone Little Learning Garden map
- `StorybookViewer.jsx` — 4-page original storybook (*Milo and the Little Seed*)
- `ConceptualFloorPlan.jsx` — 6-zone bird's-eye conceptual preschool layout
- `GrowingTogetherTree.jsx` — 10-branch differentiator tree
- `ActivityExplorer.jsx` & subcomponents — Colours, shapes, counting, nature, story sequence and feelings visuals
- `BilingualVocabulary.jsx` — 10 English/Tamil picture cards
- `EducatorsAndCareTeam.jsx` & `EducatorProfile.jsx` — Fictional educator avatar illustrations
