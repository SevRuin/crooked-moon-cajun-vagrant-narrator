const MODULE_ID = "crooked-moon-cajun-vagrant-narrator";
const DATA_PATH = `modules/${MODULE_ID}/data/playlists.generated.json`;
const FLAG_SCOPE = MODULE_ID;

async function loadGeneratedPlaylists() {
  const response = await fetch(DATA_PATH);
  if (!response.ok) {
    throw new Error(`Unable to load ${DATA_PATH}: ${response.status} ${response.statusText}`);
  }
  return response.json();
}

function soundToDocument(sound) {
  return {
    name: sound.name,
    path: sound.path,
    playing: false,
    pausedTime: 0,
    repeat: false,
    volume: 0.8,
    flags: {
      [FLAG_SCOPE]: {
        cueId: sound.id,
        chapter: sound.chapter,
        scene: sound.scene,
        trigger: sound.trigger,
        intensity: sound.intensity,
        sourceType: sound.source_type,
        narratorText: sound.text
      }
    }
  };
}

async function deleteGeneratedPlaylist(name) {
  const existing = game.playlists.find((playlist) => playlist.name === name);
  if (existing) await existing.delete();
}

async function createPlaylist(group) {
  const playlist = await Playlist.create({
    name: group.name,
    description: group.description,
    mode: CONST.PLAYLIST_MODES.DISABLED,
    playing: false,
    flags: {
      [FLAG_SCOPE]: {
        generated: true,
        category: group.category,
        source: "voice_lines.csv"
      }
    }
  });

  const sounds = group.sounds.map(soundToDocument);
  if (sounds.length) await playlist.createEmbeddedDocuments("PlaylistSound", sounds);
  return playlist;
}

async function importPlaylists({ deleteExisting = false } = {}) {
  if (!game.user?.isGM) {
    ui.notifications?.warn("Only a GM can import Crooked Moon Vagrant playlists.");
    return { created: 0, skipped: 0, sounds: 0 };
  }

  const groups = await loadGeneratedPlaylists();
  let created = 0;
  let skipped = 0;
  let sounds = 0;

  for (const group of groups) {
    const existing = game.playlists.find((playlist) => playlist.name === group.name);
    if (existing && !deleteExisting) {
      skipped += 1;
      continue;
    }

    if (existing && deleteExisting) await deleteGeneratedPlaylist(group.name);
    await createPlaylist(group);
    created += 1;
    sounds += group.sounds.length;
  }

  const message = `Crooked Moon Vagrant import complete: ${created} playlists created, ${skipped} skipped, ${sounds} sounds added.`;
  ui.notifications?.info(message);
  console.log(`${MODULE_ID} | ${message}`);
  return { created, skipped, sounds };
}

Hooks.once("ready", () => {
  globalThis.CrookedMoonVagrant = {
    importPlaylists,
    loadGeneratedPlaylists
  };

  if (game.user?.isGM) {
    console.log(`${MODULE_ID} | Ready. Run CrookedMoonVagrant.importPlaylists() to create playlists.`);
  }
});
