import QualificationResourcePage from "../../../qualification-resource-page";
import { qualificationSubjects } from "../../../exam-groups";

export function generateStaticParams() {
  return qualificationSubjects("dim").map(({ slug }) => ({ subject: slug }));
}

export default function Page({ params }: { params: Promise<{ subject: string }> }) {
  return <QualificationResourcePage type="past-papers" qualification="dim" params={params} />;
}
