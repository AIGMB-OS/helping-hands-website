import { redirect } from "next/navigation";

export default function AboutRedirectPage() {
  redirect("/who-we-are");
}