import { EcosystemView } from "../../components/site/EcosystemView";
import { pageMeta } from "../../lib/pageMeta";
import frMessages from "../../../messages/fr.json";

export const metadata = pageMeta("/ecosystem", "fr", frMessages.ecosystemPage.meta);

export default function EcosystemPage() {
  return <EcosystemView dictionary={frMessages} locale="fr" />;
}
