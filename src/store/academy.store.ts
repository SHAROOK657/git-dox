import { getAcademyPageContent } from "@/src/services/academy-content.service";
import { landingNavigation } from "@/src/navigation/routes";

export function createAcademyLandingPageState() {
  const content = getAcademyPageContent();

  return {
    navigation: landingNavigation.map((item, index) => ({
      ...item,
      active: index === 1,
    })),
    heroMetrics: [
      { label: "Weekly missions", value: "24" },
      { label: "Accuracy trend", value: "+18%" },
      { label: "Solved today", value: "143" },
    ],
    content,
  };
}
