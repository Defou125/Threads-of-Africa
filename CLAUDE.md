# Threads of Africa

A static website about African textiles (Kente, Kuba, Bogolan, Adire, wax print): fabric gallery, profile pages, a quiz and a pattern studio. Plain HTML, CSS and JavaScript with Bootstrap 5.3.3. There is no build step.

## How to work with me

- Explain what you are about to do before doing it, and keep each task small.
- One task per branch. Branch names look like `docs/readme` or `fix/footer-credits`. Never commit straight to `main`.
- Commit messages use Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`).
- Show me the diff and wait for my approval before every commit, push or merge.
- Use British English in all text and comments.
- Do not add frameworks, build tools or dependencies unless I ask.
- Never say something was tested, run or checked unless you actually did it, and say how.

## Structure

- `index.html` is the home page. The other pages are `gallery.html`, `profile.html`, `quiz.html` and `studio.html`.
- JavaScript is in `js/` (data, main, gallery, profile, quiz, studio). Styles are in `css/style.css`.
- Images are in the `images/` folder and are credited in `CREDITS.md`.
- The tag `v1.0-original` marks the first version. Never move or delete it.

## Never commit

- Any personal information, private documents or reports.
- `.vscode/`, local editor settings, or paths that contain my Windows username.
- API keys, tokens or any secret.
- New images unless their licence is confirmed and added to `CREDITS.md` in the same commit.

## Licensing

- My own code and writing: MIT (`LICENSE`).
- The fabric photos keep their own Creative Commons licences. Do not describe the whole repository as MIT.

## Current milestone: publish-ready

Done: git history, tag, credits file, `index.html` rename and link fixes.
To do, in this order:
1. Add `LICENSE` (MIT).
2. Add an "Image credits" link in the footer of every page, pointing to `CREDITS.md`.
3. Write `README.md`: what it is, a screenshot, how to run it, a licence and credits note, known limitations.
4. Enable GitHub Pages (I do this in the repository settings).
5. Check nothing sensitive remains: search for personal information, my Windows username and `HomePage.html`.

## Known issues, for later milestones

- Three colour-contrast failures (breadcrumb, Reset button, one more).
- Quiz focus is lost after answering with the keyboard.
- Design and palette buttons have no `aria-pressed`; the canvas has no `role="img"`.
- An unknown `?fabric=` value silently falls back to Kente.
- The quiz hard-codes five questions.
- Images total about 2.5 MB and need compressing.
- Some cultural claims have no cited source.
- There are no automated tests.

After any accessibility fix, rerun the axe scan and report the numbers.
