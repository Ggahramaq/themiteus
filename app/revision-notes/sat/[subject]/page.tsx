import QualificationResourcePage from "../../../qualification-resource-page";
import { qualificationSubjects } from "../../../exam-groups";

export function generateStaticParams() {
  return qualificationSubjects("sat").map(({ slug }) => ({ subject: slug }));
}

export default function Page({ params }: { params: Promise<{ subject: string }> }) {
  return <QualificationResourcePage type="revision-notes" qualification="sat" params={params} />;
}
