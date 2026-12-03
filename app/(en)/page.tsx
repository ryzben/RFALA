import { HomePage } from "../components/HomePage";
import { pageMeta } from "../lib/pageMeta";
import enMessages from "../../messages/en.json";

export const metadata = pageMeta("/", "en", {
  title: "RFALA | Big-firm consulting for small businesses",
  // The hero subhead, so search results and the page say the same thing (136 characters).
  description: enMessages.home.hero.subhead
});

export default function Home() {
  return <HomePage dictionary={enMessages} locale="en" />;
}
