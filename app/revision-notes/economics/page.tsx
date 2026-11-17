import { redirect } from "next/navigation";
import { basePath, topics } from "./data";

export default function Page() {
  redirect(`${basePath}/${topics[0].slug}`);
}
