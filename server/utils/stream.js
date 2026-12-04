// Streaming helpers for AI text responses.
//
// Protocol: newline-delimited JSON (application/x-ndjson), one event per line:
//   {"type":"delta","text":"..."}   a piece of generated text
//   {"type":"done"}                 generation finished and was saved
//   {"type":"error","message":"..."} something failed after streaming began
// Errors that happen before the first byte are sent as normal JSON responses
// with a proper status code, exactly like the non-streaming endpoints.

/** Clients opt in with `?stream=1`; everything else keeps the old JSON response. */
export const wantsStream = (req) => req.query.stream === "1";

const send = (res, event) => res.write(JSON.stringify(event) + "\n");

/**
 * Runs a streaming chat completion and forwards each chunk to the client.
 * Resolves with the full text, or `aborted: true` if the client went away
 * (in which case nothing should be saved or charged).
 */
export const streamCompletion = async (res, AI, params) => {
  // Create the stream before sending headers, so auth/quota errors from the
  // AI provider still reach the client as a normal JSON error.
  const stream = await AI.chat.completions.create({ ...params, stream: true });

  let aborted = false;
  res.on("close", () => {
    if (!res.writableEnded) {
      aborted = true;
      stream.controller?.abort();
    }
  });

  res.status(200);
  res.setHeader("Content-Type", "application/x-ndjson; charset=utf-8");
  res.setHeader("Cache-Control", "no-cache, no-transform");
  res.setHeader("X-Accel-Buffering", "no"); // stop proxies from buffering the stream
  res.flushHeaders?.();

  let content = "";
  try {
    for await (const chunk of stream) {
      const text = chunk.choices?.[0]?.delta?.content;
      if (text) {
        content += text;
        send(res, { type: "delta", text });
      }
    }
  } catch (error) {
    if (aborted) return { content, aborted: true };
    throw error;
  }

  return { content, aborted };
};

export const endStream = (res) => {
  send(res, { type: "done" });
  res.end();
};

/** Reports an error whether or not streaming had already started. */
export const failRequest = (res, message) => {
  if (!res.headersSent) {
    return res.status(500).json({ success: false, message });
  }
  if (!res.writableEnded) {
    send(res, { type: "error", message });
    res.end();
  }
};
