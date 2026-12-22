import { NextResponse } from "next/server";

export const runtime = "nodejs";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB
const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
]);

export async function POST(request: Request) {
  const apiKey = process.env.IMGBB_API_KEY ?? process.env.IMAGEBB_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: "Image upload is not configured (missing IMGBB_API_KEY)." },
      { status: 500 },
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { error: "Invalid upload request." },
      { status: 400 },
    );
  }

  const file = formData.get("image");

  if (!(file instanceof File)) {
    return NextResponse.json(
      { error: "No image file was provided." },
      { status: 400 },
    );
  }

  if (!ALLOWED_TYPES.has(file.type)) {
    return NextResponse.json(
      { error: "Unsupported image type. Please use JPG, PNG, WEBP or GIF." },
      { status: 400 },
    );
  }

  if (file.size > MAX_FILE_SIZE) {
    return NextResponse.json(
      { error: "Image is too large. Maximum size is 5 MB." },
      { status: 400 },
    );
  }

  try {
    const base64 = Buffer.from(await file.arrayBuffer()).toString("base64");
    const imgbbForm = new FormData();
    imgbbForm.append("key", apiKey);
    imgbbForm.append("image", base64);
    imgbbForm.append("name", file.name.replace(/\.[^.]+$/, "") || "profile");

    const response = await fetch("https://api.imgbb.com/1/upload", {
      method: "POST",
      body: imgbbForm,
      signal: AbortSignal.timeout(30_000),
    });

    const payload = await response.json().catch(() => null);

    if (!response.ok || !payload?.success || !payload?.data?.url) {
      console.error("ImgBB upload failed:", payload);
      return NextResponse.json(
        {
          error:
            payload?.error?.message ??
            "Image upload failed. Please try again.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({
      url: payload.data.url as string,
      deleteUrl: (payload.data.delete_url as string | undefined) ?? null,
    });
  } catch (error) {
    console.error("ImgBB upload error:", error);
    return NextResponse.json(
      { error: "Could not reach the image service. Please try again." },
      { status: 502 },
    );
  }
}
