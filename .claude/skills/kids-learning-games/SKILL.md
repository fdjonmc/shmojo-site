---
name: "kids-learning-games"
description: "Use when creating, revising, reviewing or fixing an educational game or interactive learning activity for a child or preteen, in any subject, such as math, reading, grammar or spelling."
---

# Kids' learning games

Guidelines for building and revising games that teach any subject. They are defaults: if the user asks for something different, follow the user.

## Start here: new game or revision?

- **New game:** follow "Before building a new game", then rules 1 to 34, then the delivery checklist.
- **Revision, fix or review:** follow "Revising an existing game" first. Apply the numbered rules to what is being changed, and don't rebuild the rest.
- **Any game for shmojo.com, new or revised:** also follow "Games for shmojo.com" (rules 35 to 42). Where those rules differ from rules 1 to 34, they win. If it isn't clear whether a game is for the site, ask.

## Before building a new game

Ask the user what look and feel they want for this game. Never assume it, and don't carry it over from an earlier game. Skip the question only if they have already said.

Offer about four suggestions that suit the topic and the child, and make clear that they can mix them or describe their own. For example:

- Cute and cozy: soft shapes, friendly characters
- Cool and sporty: bold color, energy, scores to beat
- Adventure or quest: maps, treasure, places to unlock
- Silly and funny: jokes, odd characters, surprises
- Mystery or detective: clues and cases to solve
- Space or science fiction: missions, planets, gadgets
- Retro arcade: pixel art, levels, high scores
- Nature and animals: habitats, creatures to help

For a shmojo.com game, still ask. The answer sets the game's theme, story, characters, wording and sound, plus its own design, which is what players see in the "cute" look. Don't offer the site's other looks, such as modern or glass, as answers. Players choose those themselves, for the whole site (rule 35).

In the same set of questions, ask for the topic or the child's age or level if either is missing. Assume a preteen if the user doesn't say.

Then write a short learning plan: what the child should be able to do by the end, and the one skill each level adds. Share it with the user in a few lines before building.

## Revising an existing game

- Read the current file and play it before changing anything. Work from the newest version, and ask which one if it isn't clear.
- Keep the game's existing look and feel unless the user asks to change it. Don't ask the look and feel question again for a small fix.
- Change only what was asked. If you notice other gaps against these rules, list them briefly and let the user choose.
- Save the result as a new version with a clear name, such as `game-name-v2.html`, and leave the original unchanged.
- Make sure the game follows rule 34 (ask before progress is lost). Add it in every revision, even if the user didn't mention it.
- Keep old progress working. Save codes and saved progress from the earlier version should still load. If that isn't possible, tell the user before building.
- Retest what changed and the levels around it, then say what changed in a few plain lines.

## Purpose and audience

1. Make every game entertaining as well as educational.
2. Give each game a playful theme that helps teach the idea, not just decorate it.
3. Match the look and feel the user chose, consistently across art, wording, sound and rewards. Whatever the style, don't talk down to the child.

## Lessons and practice

4. Build a series of lessons that build on each other, from basic to complex.
5. Include hands-on challenges where the child fixes, sorts or builds something, not only multiple choice.
6. At each level, include practice in recognizing the key idea and telling it apart from similar ones.
7. Give each level a large bank of questions, and mix them differently each time it is played. Show the least-seen questions first.
8. Always offer a clear "play again with new questions" option, even after a level is passed.
9. Include a short refresher that opens and closes with one tap or click from any lesson.
10. Explain why an answer is right or wrong, in a kind tone.
11. End with a "boss" level that mixes everything.

## Progress and rewards

12. Show clearly which lessons are done and which remain.
13. Reward finished lessons with badges, stars or bonuses.
14. At the end of every level, show a "resume from here" code, whether or not the child did well. Put it where it won't be missed, and never leave it only in Settings.
15. Put a way to enter the code on the home screen.
16. Make codes short enough to write down, forgiving of typing slips, and usable on any device. Loading a code must never erase progress.

## Look, feel and ease of use

17. Treat user experience as a top priority. Consider color, typography, animation, white space, images and transitions together.
18. Limit the text on screen at any one time. The child should be able to scan the screen easily and never feel overwhelmed. Show one idea or task at a time, keep instructions to a sentence or two, split longer explanations into short cards, and use a picture, icon or example in place of words where it is just as clear. Put extra detail behind a tap. If a screen looks crowded, cut words before shrinking type.
19. Give each color one consistent meaning, and never rely on color alone.
20. Keep the main task and its buttons visible without scrolling where possible, especially on phones.
21. Use animation that teaches or rewards, and make it easy to skip or turn off.
22. Use a friendly guide character for instructions and feedback, in a style that fits the chosen look.

## Devices and accessibility

23. Work well on laptops, tablets and phones, using responsive design.
24. Support both taps (finger) and clicks (mouse or pointer). Don't require dragging.
25. Follow current web standards, UI best practices and accessibility guidelines (WCAG 2.2 AA).
26. Also support keyboard and screen readers, large tap targets (about 44 pixels), reduced motion, light and dark modes, and adjustable text size.

## Privacy and setup

27. Never track users: no cookies, no analytics, no accounts, no network requests, and no personal data collected. The one exception is that a shmojo.com game loads the site's own shared files (rule 36).
28. Keep saved progress on the child's device only. Save codes hold progress, never anything personal. The game must still run if the browser blocks storage.
29. Deliver each game as one downloadable file that is easy to set up and works offline, with fonts, images and code built in. A shmojo.com game also links to the site's shared files, but must still work without them (rule 36). Give setup steps for each device. An iPhone or iPad may not run a game opened from the Files app, so say that a hosted link may be needed there.

## Working with the user

30. For big design changes, present options first, then mockups, then build.
31. Build major redesigns as a separate version and leave the original unchanged.
32. Don't change what already works. If a review finds no problem, make no edits.
33. Before delivering, complete the delivery checklist below and tell the user what was tested and what wasn't, such as real devices or a screen reader.

## Leaving a level

34. When leaving would lose progress, ask first. Show a short message inside the game, such as "Leave this level?", that says what is kept and what is lost, with "Keep playing" as the first choice and "Leave" as the second. Ask for every control in the game that leaves the level, including the links to the site's home page and the game's start screen. Never ask when nothing would be lost, such as on the start screen, before the first answer, or after the level is finished and saved.

## Games for shmojo.com

The site's files are in the `shmojo-site` folder, and everything in `public/` gets published. Before building, read the notes at the top of `public/looks/look.js`, `looks.css` and `art.js`, and play the newest game. If the site's code differs from these rules, follow the code and tell the user. If you can't open the folder, ask for access. If that isn't possible, build the game to work on its own and list which of these rules are still to do.

35. Make every game work in every look on the site, each in light and dark. The looks are listed at the top of `public/looks/look.js`, and the list can grow, so read it each time. It started with:
    - **Cute:** the game's own design, built into its file. New players start here.
    - **Modern:** cobalt blue, white and pale yellow, with pictures in those colors only.
    - **Glass:** true black and white, glossy tiles, small color accents, and pictures in natural color.

    Players choose the look, with the look button beside the sun/moon button on the home page or in any game's Settings. The latest choice applies to the whole site and is saved only on their device. Light and dark work the same way.
36. Connect the game to the looks:
    - Put `data-game="file-name"` on `<html>`, using the file's name without `.html`.
    - In the head, before the game's own styles, add `<script src="../looks/look.js"></script>` and then `<link rel="stylesheet" href="../looks/looks.css">`.
    - Never copy the shared files into a game. A game opened without them, such as a downloaded copy, must still work, in cute.
    - In "For grown-ups" notes, don't say the game is a single file or makes no network requests. Say that it sends nothing about the player anywhere.
    - Offer both choices in the game's Settings: Look, and light, dark or automatic. Build the Look choice from `shmojoLook.list`, never from names typed into the game, using one of the controls described in `look.js`. That file fills in, saves and applies the choice. Hide the Look choice when the shared files are missing.
    - Save light or dark under `shmojo-theme`, as the newest game does with `siteTheme()`, so that the latest choice wins across the site. Read it again when the player comes back to the page.
    - A look changes in place, without reloading. Changing it in the middle of a level must never lose the player's place, answers or timer.
37. Write the game's styles so that the looks can change them:
    - Set colors as variables on `:root`, using the names that part 3 of `looks.css` already fills in, such as `--bg`, `--card`, `--ink`, `--muted`, `--border`, `--primary`, `--primary-ink`, `--good`, `--good-soft`, `--bad`, `--bad-soft` and `--focus`. Don't write colors directly into other rules.
    - Give corners, shadows and fonts a shared value with the cute one as the fallback, such as `border-radius:var(--lk-r-m,12px)`. The shared values are `--lk-r-s`, `--lk-r-m`, `--lk-r-l`, `--lk-r-pill`, `--lk-press`, `--lk-press-down`, `--lk-raise`, `--lk-font-head` and `--lk-font-body`.
    - Reuse the shared class names in part 4 of `looks.css`, such as `.btn`, `.btn.primary`, `.opt`, `.card` and `.badge`, and mark a chosen item with `aria-pressed="true"`.
    - If a game still needs its own adjustments, add them to part 7 of `looks.css`, limited to that game's `data-game` name. Never change a shared rule to fix one game.
38. Keep teaching colors the same in every look: right and wrong, stop and go, parts of speech, and any color the child must name or match. Add `data-lk-keep` to a drawing whose colors must not change.
39. Make pictures that suit every look. Draw characters and scenes as inline SVG with plain hex colors in `fill` and `stroke`, because `art.js` repaints those by itself. Avoid emoji for important pictures: each device draws them differently, and a look can only tint them, not redraw them. For confetti drawn on a canvas, use the colors from `shmojoLook.confetti()` when it returns any.
40. Use the shared Shmojo header, and keep it in view on every screen (the shared code lets it scroll away on a phone held sideways). Copy the whole block (styles, markup and script) from the newest game, and change only its words, its `--sb-*` colors and its `shBar.setup()` actions.
    - **Left:** the Shmojo mark with "All games", which opens the home page, then the game's name, which opens the game's start screen. The name matches the home page exactly.
    - **Right, always in this order:** Levels (only during a level), Guide, Badges, Settings. Levels and Guide can use the game's own words, such as "Cases" or "Field guide", but the icons and order never change. Leave Guide out only if the game has no refresher.
    - **During a level:** a thin strip under the header shows the level's name and progress. It replaces any separate Exit, Quit or Back button. It can hold one more thing that is part of play, such as coins. Star totals go on the start screen.
    - Guide, Badges and Settings open over the game, so the child keeps their place. Timers wait while they are open.
    - Rule 34's question comes from `risk()` in `shBar.setup()`.
41. Use the approved branding. The logo, the axolotl mark and the icons are in `public/brand/`. Link to them, never redraw or recolor them, and let the shared header swap the mark for each look.
42. Add a new game to the site:
    - Put the file in its subject's folder, with a tile in that section of `public/index.html`. Set the tile's `data-updated`, and a `data-line` of two or three words, which modern shows under the name.
    - Draw the tile's picture twice: a cute one in `index.html`, and one in `art.js` made with its named paints, so that the other looks can each color it. Add the second one to the `O`, `plain` and `GAMES` lists there. Without it, the other looks show the cute picture.
    - A new version has a new file name, so update the same places for it, copy across any part 7 styles, and move the old version to Classics. Keep the old version working in every look.

To see a look while testing, choose it with the look button or in Settings. To add a look, which is only for when the user asks, follow the notes at the top of `look.js`. The button and every game's Settings pick it up from the list. Then check the home page and every game in it.

## Delivery checklist

For a new game, check everything. For a revision, check what changed, the levels around it, and save codes.

- Every level has been played at phone and laptop sizes.
- Every answer in the question bank is correct, and no question has a second answer that is also right but marked wrong.
- Facts about real people, places and events have been checked against a reliable source.
- Replays bring new questions.
- Every way out of a level asks first when progress would be lost, and doesn't ask when nothing would be lost.
- Save codes restore progress in a fresh browser, and codes from the earlier version still load.
- No screen is crowded with text.
- Nothing is sent over the network.

For a shmojo.com game, also check:

- Every kind of screen has been seen in every look, each in light and dark, at phone and laptop sizes. That includes questions, right and wrong feedback, results, badges, settings and the "Leave this level?" message.
- Text is easy to read in every look, light and dark, and teaching colors haven't changed.
- The header stays in place on every screen, and each of its links and buttons works.
- Settings offers every look, plus light, dark and automatic. A choice made in the game shows on the home page, and a choice made there shows in the game.
- Changing the look in the middle of a level keeps the player's place and answers.
- The home page tile looks right in every look, and links to the game.
- The game still works, in cute and with no Look choice, when opened without the shared files.
- The only outside files the game loads are the site's own.