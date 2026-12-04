import { ServicesView } from "../../components/site/ServicesView";
import { pageMeta } from "../../lib/pageMeta";
import frMessages from "../../../messages/fr.json";

export const metadata = pageMeta("/services", "fr", frMessages.servicesPage.meta);

export default function ServicesPage() {
  return <ServicesView dictionary={frMessages} locale="fr" />;
}
