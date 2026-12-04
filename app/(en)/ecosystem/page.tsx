import { EcosystemView } from "../../components/site/EcosystemView";
import { pageMeta } from "../../lib/pageMeta";
import enMessages from "../../../messages/en.json";

export const metadata = pageMeta("/ecosystem", "en", enMessages.ecosystemPage.meta);

export default function EcosystemPage() {
  return <EcosystemView dictionary={enMessages} locale="en" />;
}
