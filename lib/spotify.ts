/** Matches the link Spotify's Share button copies, with or without its "?si=" ending. */
export const SPOTIFY_PLAYLIST = /^https:\/\/open\.spotify\.com\/playlist\/([A-Za-z0-9]{22})(\?.*)?$/;

/** "https://open.spotify.com/playlist/ID?si=..." to "spotify:playlist:ID" */
export function playlistUri(url: string): string {
  const id = SPOTIFY_PLAYLIST.exec(url)?.[1];
  if (!id) throw new Error(`Not a Spotify playlist link: ${url}`);
  return `spotify:playlist:${id}`;
}

/** The parts of Spotify's iFrame API we use. They publish no types. */
export type SpotifyController = {
  play(): void;
  togglePlay(): void;
  destroy(): void;
  addListener(event: "ready", listener: () => void): void;
  addListener(
    event: "playback_update",
    listener: (event: { data: { isPaused: boolean } }) => void,
  ): void;
};

type SpotifyIframeApi = {
  createController(
    element: HTMLElement,
    options: { uri: string; width: string; height: number },
    callback: (controller: SpotifyController) => void,
  ): void;
};

declare global {
  interface Window {
    onSpotifyIframeApiReady?: (api: SpotifyIframeApi) => void;
  }
}

let api: Promise<SpotifyIframeApi> | undefined;

/** Adds Spotify's script the first time it is needed. A failed load can be retried. */
export function loadSpotifyApi(): Promise<SpotifyIframeApi> {
  api ??= new Promise((resolve, reject) => {
    window.onSpotifyIframeApiReady = resolve;
    const script = document.createElement("script");
    script.src = "https://open.spotify.com/embed/iframe-api/v1";
    script.async = true;
    script.onerror = () => {
      script.remove();
      api = undefined;
      reject(new Error("Spotify did not load"));
    };
    document.body.append(script);
  });
  return api;
}
