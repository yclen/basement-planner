# Basement planner

**New: [Basement Planner 2](https://yclen.github.io/basement-planner/2/)**, a much more detailed version to walk around in. It lives in the `2` folder.

A 3D model of a basement you can walk around in, with different ways to arrange it.

Open the page and it starts in the walkthrough:

- **Phone:** drag to look around, use the stick to walk, and swipe the bottom row to change the room.
- **Computer:** click to look with the mouse, W A S D to walk, N and B to change the room. P flips to the planner.

Flip the switch at the top to **Planner** to see the room from above and drag things around, then flip back to walk through it. Changes are saved in your own browser. **Share** makes a link that opens the room the way you arranged it.

Add `#movie-den` (or `#guest-room`, `#gym-by-window`, `#empty` and so on) to the address to link straight to one version. The address updates as you switch.

Everything is in `index.html`. It has no dependencies and nothing to build. Sizes are estimates from photos.

Visitors can like rooms and publish their own designs. Names, likes and designs are public and stored in Firebase; `firestore.rules` is a copy of the rules that control what visitors can do.
