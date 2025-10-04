import { auth } from "@/features/auth/config/server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (session !== null) {
    // TODO: additional-info
    // if (session.user.info === null) redirect("/additional-info");
    redirect("/");
  }
  return children;
}
