import ResourcePage from "../../resource-page";
import { subjects } from "../../subjects";

export function generateStaticParams() {
  return subjects.map(({ slug }) => ({ slug }));
}

export default function Page({ params }: { params: Promise<{ slug: string }> }) {
  return <ResourcePage type="revision-notes" params={params} />;
}
