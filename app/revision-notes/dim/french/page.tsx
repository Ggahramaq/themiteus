import { redirect } from "next/navigation";
import { basePath, topics } from "./data";

export default function FrenchNotesPage() {
  redirect(`${basePath}/${topics[0].slug}`);
}
