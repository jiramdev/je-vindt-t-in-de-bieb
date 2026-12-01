import { redirect } from "next/navigation";

/**
 * In the intended user journey, QR codes route visitors directly to
 * /scenes/[slug] without a generic selection page in between.
 * Visiting the root domain redirects directly to the first scene.
 */
export default function HomePage() {
  redirect("/scenes/gaming");
}
