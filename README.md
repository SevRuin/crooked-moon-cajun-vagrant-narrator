# Crooked Moon Cajun Vagrant Narrator Foundry Module

Generated scaffold for the Cajun Vagrant narrator cue pack.

## Contents

- `module.json` - Foundry module manifest scaffold.
- `scripts/import-playlists.js` - Foundry-side importer exposed as `CrookedMoonVagrant.importPlaylists()`.
- `scripts/macro-import-playlists.js` - optional GM macro snippet.
- `data/playlists.generated.json` - playlist-style cue groups generated from `voice_lines.csv`.
- `data/chapter-cues.generated.json` - chapter-oriented cue index generated from `voice_lines.csv`.
- `audio/` - target folder for future `.ogg` voice files.

## Import In Foundry

1. Copy `crooked-moon-cajun-vagrant-narrator` into Foundry's `Data/modules/` folder.
2. Enable the module in your world.
3. Log in as GM.
4. Run this in a macro or browser console:

```js
await CrookedMoonVagrant.importPlaylists();
```

To rebuild generated playlists after changing CSV/audio paths:

```js
await CrookedMoonVagrant.importPlaylists({ deleteExisting: true });
```

## Current State

The playlist data uses placeholder audio paths. Add matching `.ogg` files to `audio/` before expecting sounds to play.

This is unofficial fan-made companion material. The Vagrant lines are original narrator flavor and should sit around the book, not replace official text.
