# Basement Planner 2

A much more detailed 3D basement you can walk around in: https://yclen.github.io/basement-planner/2/

- **Phone:** drag on the right to look around, drag on the lower left to walk.
- **Computer:** click to start, move the mouse to look, W A S D or the arrow keys to walk, Shift to run, scroll to zoom, Esc to get the mouse back.
- **Move things:** press Move things, then press on a piece of furniture and drag it. Turn it with the buttons (or Q and E). Put away hides it. Where things are is kept in your browser.
- **Layouts:** ready-made arrangements, the same ones as the first version: Today, Cleaned up, Empty, Gym by window, Gym by whiteboard, Desk by stairs, Desk by window and Gym only. Things that went to the other half of the basement in the first version are put away here. A link can open one directly, for example `?layout=gym-by-window`.

There are two graphics levels. **Light** (the default on phones) has its light and shadows worked out beforehand, so it runs smoothly. **High** (the default on computers) lights the room live. On a phone, High is a sharper, more detailed copy of Light instead, because the computer version needs too much memory.

Every object is built by code in `src/objects`. The finished models are saved in `assets` so the page loads quickly. After changing an object, run `python tools/serve.py`, then open `http://localhost:8124/pack.html` and `http://localhost:8124/pack.html?light&rays=64&error=0.06` and `http://localhost:8124/pack.html?fine` to save them again.

The wall pictures are drawn versions. Sizes are estimates from photos.
