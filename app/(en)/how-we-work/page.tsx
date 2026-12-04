import { MethodView } from "../../components/site/MethodView";
import { pageMeta } from "../../lib/pageMeta";
import enMessages from "../../../messages/en.json";

export const metadata = pageMeta("/how-we-work", "en", enMessages.methodPage.meta);

export default function HowWeWorkPage() {
  return <MethodView dictionary={enMessages} locale="en" />;
}
