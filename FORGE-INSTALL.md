# Forge Installation

## Install the module

1. Open The Forge and launch Foundry Setup for the desired game.
2. Open **Add-on Modules**.
3. Use Forge's custom-module/import option and select the distribution ZIP.
4. Confirm that `crooked-moon-cajun-vagrant-narrator` appears in Add-on Modules.
5. Launch the world and enable **Crooked Moon Cajun Vagrant Narrator** under **Manage Modules**.

## Import the playlists

As the GM, open Foundry's macro hotbar, create a Script macro, and paste:

```js
await CrookedMoonVagrant.importPlaylists({ deleteExisting: true });
```

Run it once. It creates 20 playlists containing 200 narration cues.

## Audio requirement

The cue catalog and playlist metadata are complete. Recorded `.ogg` files are not included yet. Before playback, add files named `cm-cjn-001.ogg` through `cm-cjn-253.ogg` for the cue IDs actually present in the catalog to the module's `audio/` directory, preserving the generated paths.

Missing numbers are intentional because the cue IDs are grouped by category. Do not create recordings for IDs absent from `data/playlists.generated.json`.

## Updating

After replacing or adding audio files, rebuild and re-import the module on Forge. Existing playlists can be replaced by rerunning the macro above with `deleteExisting: true`.

This is unofficial fan-made companion material. The official book remains the campaign authority; custom narrator material is table flavor.
