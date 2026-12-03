/**
 * Embed link that starts with one song and queues the rest after it, looping round.
 * The first song is in `playlist` too: YouTube plays that list INSTEAD of the video
 * in the path, so without it the song the guest tapped would be skipped.
 */
export function playerUrl(youtubeIds: string[], start: number): string {
  const queue = [...youtubeIds.slice(start), ...youtubeIds.slice(0, start)];
  return `https://www.youtube-nocookie.com/embed/${queue[0]}?playsinline=1&playlist=${queue.join(",")}`;
}
