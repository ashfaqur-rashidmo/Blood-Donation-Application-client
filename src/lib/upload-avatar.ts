// Uploads an image file to /api/upload, which forwards it to ImageBB
// and returns the public URL.
export async function uploadAvatar(file: File): Promise<string> {
  const body = new FormData();
  body.append("image", file);

  const res = await fetch("/api/upload", { method: "POST", body });
  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.message || "Image upload failed");
  }

  return data.url as string;
}
