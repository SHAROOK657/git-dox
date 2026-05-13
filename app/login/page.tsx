import { redirect } from "next/navigation";
import { appRoutes } from "@/src/navigation/routes";

export default function LoginPage() {
  redirect(`${appRoutes.home}?auth=signIn`);
}
