import { type NextRequest, NextResponse } from "next/server";
import { getSession } from "./lib/auth";

export async function proxy(request: NextRequest) {
  const session = await getSession();
  const { pathname } = request.nextUrl;

  /*
   * Playwright starts the dev server and requires a 200 status to
   * begin the tests, so this ensures that the tests can start
   */
  if (pathname.startsWith("/ping")) {
    return new Response("pong", { status: 200 });
  }

  console.log("session", session?.session);

  if (!session?.session.token) {
    return NextResponse.redirect(new URL("/auth/sign-in", request.url));
  }

  if (
    session.session.token &&
    ["/auth/sign-in", "/auth/sign-up"].includes(pathname)
  ) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/chat/:id", "/auth"],
};
