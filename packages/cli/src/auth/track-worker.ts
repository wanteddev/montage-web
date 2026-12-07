/**
 * Runs detached from the CLI and posts one usage event, best effort. The
 * request arrives on stdin: an environment variable would expose the token to
 * every process the user runs.
 */
let input = '';

process.stdin.setEncoding('utf-8');
process.stdin.on('data', (chunk) => {
  input += chunk;
});
process.stdin.on('end', () => {
  try {
    const { url, token, event } = JSON.parse(input) as {
      url: string;
      token: string;
      event: unknown;
    };

    fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(event),
      signal: AbortSignal.timeout(5_000),
    }).catch(() => {});
  } catch {
    // A malformed request is dropped; telemetry never surfaces an error.
  }
});
