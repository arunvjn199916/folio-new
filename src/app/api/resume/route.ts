import { NextResponse, type NextRequest } from "next/server";

/*
  One Resume link, two versions, chosen explicitly: `?v=international` (the default) or
  `?v=india`. The site links both, so a recruiter in India hiring for a role abroad is never
  sent the wrong one by a location guess.
*/
const FILES = {
  international: "/resume/Arun-Vijayan-Product-Designer-Resume-International.pdf",
  india: "/resume/Arun-Vijayan-Product-Designer-Resume-India.pdf",
} as const;

type Version = keyof typeof FILES;
const isVersion = (v: string | null): v is Version => v !== null && v in FILES;

export function GET(request: NextRequest) {
  const v = request.nextUrl.searchParams.get("v");
  const pick: Version = isVersion(v) ? v : "international";
  const res = NextResponse.redirect(new URL(FILES[pick], request.url), 302);
  res.headers.set("Cache-Control", "public, max-age=3600");
  return res;
}
