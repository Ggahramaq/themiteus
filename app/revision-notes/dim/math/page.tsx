import { redirect } from "next/navigation";
import { basePath, topics } from "./data";

export default function MathematicsNotesPage() {
  redirect(`${basePath}/${topics[0].slug}`);
}
