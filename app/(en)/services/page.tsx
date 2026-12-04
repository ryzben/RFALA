import { ServicesView } from "../../components/site/ServicesView";
import { pageMeta } from "../../lib/pageMeta";
import enMessages from "../../../messages/en.json";

export const metadata = pageMeta("/services", "en", enMessages.servicesPage.meta);

export default function ServicesPage() {
  return <ServicesView dictionary={enMessages} locale="en" />;
}
