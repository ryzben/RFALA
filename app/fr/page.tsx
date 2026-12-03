import { HomePage } from "../components/HomePage";
import { pageMeta } from "../lib/pageMeta";
import frMessages from "../../messages/fr.json";

export const metadata = pageMeta("/", "fr", {
  title: "RFALA | Le conseil des grands cabinets pour les petites entreprises",
  // The hero subhead, so search results and the page say the same thing (149 characters).
  description: frMessages.home.hero.subhead
});

export default function FrenchHome() {
  return <HomePage dictionary={frMessages} locale="fr" />;
}
