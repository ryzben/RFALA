import { MethodView } from "../../components/site/MethodView";
import { pageMeta } from "../../lib/pageMeta";
import frMessages from "../../../messages/fr.json";

export const metadata = pageMeta("/how-we-work", "fr", frMessages.methodPage.meta);

export default function HowWeWorkPage() {
  return <MethodView dictionary={frMessages} locale="fr" />;
}
