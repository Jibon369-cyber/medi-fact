import { headers } from "next/headers";
import { auth } from "./auth";
import { Role } from "./permissions";
import { redirect } from "next/navigation";

export async function requireRole(role?: Role) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/sign-in");
  if (role && session.user.role !== role) redirect("/dashboard");
  return session.user;
}
