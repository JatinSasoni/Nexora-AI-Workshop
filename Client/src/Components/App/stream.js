// Reads a streamed AI response from the server (newline-delimited JSON).
// `onText(fullTextSoFar)` is called every time new text arrives.
// Resolves with the complete text; throws an Error with a readable message.

export async function streamRequest(path, { token, body, onText, signal }) {
  const isForm = body instanceof FormData;
  const base = (import.meta.env.VITE_BASE_URL || "").replace(/\/$/, "");

  const res = await fetch(`${base}${path}?stream=1`, {
    method: "POST",
    signal,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(isForm ? {} : { "Content-Type": "application/json" }),
    },
    body: isForm ? body : JSON.stringify(body),
  });

  // Errors before streaming starts (limits, validation, auth) come back as JSON.
  if (!(res.headers.get("content-type") || "").includes("ndjson")) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.message || `Request failed (${res.status})`);
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let text = "";

  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });

    let newline;
    while ((newline = buffer.indexOf("\n")) >= 0) {
      const line = buffer.slice(0, newline).trim();
      buffer = buffer.slice(newline + 1);
      if (!line) continue;

      const event = JSON.parse(line);
      if (event.type === "delta") {
        text += event.text;
        onText(text);
      } else if (event.type === "error") {
        throw new Error(event.message || "Generation failed");
      }
    }
  }

  return text;
}
