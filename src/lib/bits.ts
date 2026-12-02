// "Every Bit of the Way" (/studio/bits/): loads the owner's files from src/assets/studio/ and
// checks the message before anything is published. Files that haven't been added yet come back
// as null, so the page can be built (and previewed) while they're on their way.
//   transmission.txt                    the 2,231 binary digits
//   transmission.wav (or .m4a / .mp3)   the audio: 440 Hz = 0, 660 Hz = 1, 10 bits/s
//   pictogram_color.svg, pictogram_mono.svg
export const BITS_WIDTH = 23;
export const BITS_ROWS = 97;
export const BITS_TOTAL = BITS_WIDTH * BITS_ROWS; // 2,231

const raw = import.meta.glob<string>('../assets/studio/transmission.txt', { query: '?raw', import: 'default', eager: true });
// no-inline: always publish real files (small ones would otherwise become data: URIs).
const urls = import.meta.glob<string>('../assets/studio/*.{txt,wav,m4a,mp3,svg}', { query: '?url&no-inline', import: 'default', eager: true });
const url = (name: string) => urls[`../assets/studio/${name}`] ?? null;

const text = Object.values(raw)[0];
// Keep only the digits (the file may contain line breaks or spaces).
export const digits: string | null = text ? text.replace(/[^01]/g, '') : null;

if (text) {
  const stray = text.replace(/[01\s]/g, '');
  if (stray.length) throw new Error(`transmission.txt has characters other than 0, 1 and whitespace: "${stray.slice(0, 20)}"`);
  if (digits!.length !== BITS_TOTAL)
    throw new Error(`transmission.txt has ${digits!.length} digits; expected ${BITS_TOTAL} (${BITS_WIDTH} × ${BITS_ROWS}).`);
}

export const txtUrl = url('transmission.txt');
// Prefer a compressed copy for the player when one exists; fall back to the WAV.
export const audio = ['transmission.m4a', 'transmission.mp3', 'transmission.wav']
  .map((name) => ({ src: url(name), type: name.endsWith('m4a') ? 'audio/mp4' : name.endsWith('mp3') ? 'audio/mpeg' : 'audio/wav' }))
  .filter((a) => a.src) as { src: string; type: string }[];
export const pictogramColor = url('pictogram_color.svg');
export const pictogramMono = url('pictogram_mono.svg');
