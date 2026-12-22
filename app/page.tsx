import LandingPage from "./landing-page";
import { getResourceStatistics } from "./resource-statistics";

export default function Page() {
  return <LandingPage statistics={getResourceStatistics()} />;
}
