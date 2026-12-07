/** Runs detached from the CLI and posts one usage event, best effort. */
const {
  MONTAGE_TRACK_URL: url,
  MONTAGE_TRACK_TOKEN: token,
  MONTAGE_TRACK_EVENT: event,
} = process.env;

if (url && token && event) {
  fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: event,
    signal: AbortSignal.timeout(5_000),
  }).catch(() => {});
}
