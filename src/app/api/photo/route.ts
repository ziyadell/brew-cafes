import { NextResponse, type NextRequest } from "next/server";
import { PHOTO_NAME, placesKey } from "@/lib/places";

/**
 * GET /api/photo?name=places/…/photos/…
 * Resolves a Places photo to Google's own image URL on the server (so the key
 * stays here) and redirects the browser to it. The image is never stored.
 */
export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const key = placesKey();
  if (!key) return new NextResponse(null, { status: 501 });
  const name = req.nextUrl.searchParams.get("name") ?? "";
  if (!PHOTO_NAME.test(name)) return new NextResponse(null, { status: 400 });

  const res = await fetch(`https://places.googleapis.com/v1/${name}/media?maxWidthPx=1200&skipHttpRedirect=true`, {
    headers: { "X-Goog-Api-Key": key },
    cache: "no-store",
  });
  if (!res.ok) return new NextResponse(null, { status: 502 });
  const { photoUri } = (await res.json()) as { photoUri?: string };
  if (!photoUri) return new NextResponse(null, { status: 404 });
  return NextResponse.redirect(photoUri, { status: 302, headers: { "Cache-Control": "no-store" } });
}
