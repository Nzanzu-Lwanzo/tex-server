import type { IncomingMessage } from 'node:http';

export function getRawHeaders(req: IncomingMessage): Record<string, string> {
  const headers: Record<string, string> = {};

  for (let i = 0; i < req.rawHeaders.length; i += 2) {
    const name = req.rawHeaders[i];
    const value = req.rawHeaders[i + 1];

    headers[name] = value;
  }

  return headers;
}
