import { NextResponse } from "next/server";
import { auth, getSession } from "@/lib/auth";
import { isDevelopmentEnvironment } from "@/lib/constants";
import { getUser } from "@/lib/db/queries";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const redirectUrl = searchParams.get("redirectUrl") || "/";

  const session = await getSession()

  const token = session?.session.token;

  if (token) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  // check guest user
  const guestUser = await getUser("larry@gmail.com");

  if (guestUser.length > 0) {
    return await auth.api.signInEmail({
      body: {
        email: "larry@gmail.com",
        password: "password1234",
        callbackURL: redirectUrl,
      },
      asResponse: true,
    });
  }

  return await auth.api.signUpEmail({
    body: {
      name: "Larry", // required
      email: "larry@gmail.com", // required
      password: "password1234", // required
      callbackURL: redirectUrl,
    },
    asResponse: true,
  });
}
