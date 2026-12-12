# Basement Planner 2

A much more detailed 3D basement you can walk around in: https://yclen.github.io/basement-planner/2/

- **Phone:** drag on the right to look around, drag on the lower left to walk.
- **Computer:** drag to look, W A S D or the arrow keys to walk, scroll to zoom.

There are two graphics levels. **Light** (the default on phones) has its light and shadows worked out beforehand, so it runs smoothly. **High** (the default on computers) lights the room live.

Every object is built by code in `src/objects`. The finished models are saved in `assets` so the page loads quickly. After changing an object, run `python tools/serve.py`, then open `http://localhost:8124/pack.html` and `http://localhost:8124/pack.html?light&rays=64&error=0.06` to save them again.

The wall pictures are drawn versions. Sizes are estimates from photos.
