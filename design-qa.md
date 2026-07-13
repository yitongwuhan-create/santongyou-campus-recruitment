# Design QA

## Automated verification

- Production build: passed on 2026-07-13.
- Generated routes: `/`, `/jobs`, `/jobs/[id]`, `/pipeline`, `/practice`, `/profile`.
- Type checking: included in the Next.js production build.
- Legacy route scan: no admin, login, membership, crawler, exam, interview or legacy recruitment routes remain in `src`.

## Responsive implementation review

- Desktop: content width capped at 1180px; pipeline uses a five-column board.
- Mobile breakpoint: 800px; global navigation changes to a fixed bottom bar.
- Mobile job grids, dashboard, profile and detail layouts collapse to one column.
- Pipeline becomes horizontally scrollable stage columns.
- Buttons have text labels; pipeline status is expressed with text, not color alone.

## Critical flows covered in implementation

- Search and combine job filters; clear an empty result.
- Favorite a job and persist the selection.
- Add a job to the pipeline, change its stage and remove it.
- Answer a practice question, view correctness and explanation, then continue.
- Review aggregate state in the profile and reset local demo data with confirmation.

## Environment limitation

The in-app browser was blocked by enterprise policy from accessing `localhost:3000`. Visual screenshot inspection and automated browser clicking could not be performed in this environment. Production compilation and static responsive review were completed instead.
