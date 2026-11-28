import QualificationResourcePage from "../../../qualification-resource-page";
import { qualificationSubjects } from "../../../exam-groups";

export function generateStaticParams() {
  return qualificationSubjects("dim-year-11").map(({ slug }) => ({ subject: slug }));
}

export default function Page({ params }: { params: Promise<{ subject: string }> }) {
  return <QualificationResourcePage type="past-papers" qualification="dim-year-11" params={params} />;
}
