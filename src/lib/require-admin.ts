import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";

export const getAdminSession = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  if (!session?.user || session.user.role !== "admin") {
    return null;
  }
  return session;
};

/** Para páginas: redireciona quem não é admin. */
export const requireAdminPage = async () => {
  const session = await getAdminSession();
  if (!session) {
    redirect("/");
  }
  return session;
};

/** Para server actions: lança erro se não for admin. */
export const requireAdminAction = async () => {
  const session = await getAdminSession();
  if (!session) {
    throw new Error("Unauthorized");
  }
  return session;
};
