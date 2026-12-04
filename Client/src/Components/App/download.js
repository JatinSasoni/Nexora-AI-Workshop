// Saves an image to the user's device.
// Browsers ignore <a download> for images on another domain (Cloudinary),
// so we fetch the file and save it from a local object URL instead.

const slug = (text) =>
  (text || "nexora-image")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60) || "nexora-image";

export async function downloadImage(url, name) {
  const filename = slug(name);
  try {
    const res = await fetch(url, { mode: "cors" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const blob = await res.blob();
    const ext = (blob.type.split("/")[1] || "png").replace("jpeg", "jpg").replace("svg+xml", "svg");

    const href = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = href;
    a.download = `${filename}.${ext}`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(href), 1000);
  } catch {
    // Fallback: ask Cloudinary itself to serve the file as a download.
    const forced = url.includes("/upload/")
      ? url.replace("/upload/", `/upload/fl_attachment:${filename}/`)
      : url;
    window.open(forced, "_blank", "noopener");
  }
}
