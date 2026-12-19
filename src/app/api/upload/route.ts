
const MAX_SIZE = 2 * 1024 * 1024; // 2 MB
const ALLOWED = ["image/jpeg", "image/png"];

// Receives an image from the browser and uploads it to ImageBB.
// The API key stays on the server (never sent to the client).
// Public on purpose: the register page uploads the avatar before the user exists.
export async function POST(req: Request) {
  const apiKey = process.env.IMGBB_API_KEY;
  if (!apiKey) {
    return Response.json(
      { message: "IMGBB_API_KEY is not configured" },
      { status: 500 },
    );
  }

  const form = await req.formData();
  const file = form.get("image");

  if (!(file instanceof File)) {
    return Response.json({ message: "No image provided" }, { status: 400 });
  }

  if (!ALLOWED.includes(file.type)) {
    return Response.json(
      { message: "Only JPG or PNG images are allowed" },
      { status: 400 },
    );
  }

  if (file.size > MAX_SIZE) {
    return Response.json(
      { message: "Image must be 2 MB or smaller" },
      { status: 400 },
    );
  }

  const base64 = Buffer.from(await file.arrayBuffer()).toString("base64");
  const body = new URLSearchParams({ image: base64, name: file.name });

  const res = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
    method: "POST",
    body,
  });
  const data = await res.json().catch(() => null);

  if (!res.ok || !data?.success) {
    return Response.json(
      { message: data?.error?.message || "Image upload failed" },
      { status: 502 },
    );
  }

  return Response.json({ url: data.data.url });
}
