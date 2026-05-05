import type { ReactNode } from "react";

import Challenge02ProfileCard from "@/challenges/implementations/Challenge02ProfileCard";
import Challenge03ReusableUi from "@/challenges/implementations/Challenge03ReusableUi";
import Challenge14Counter from "@/challenges/implementations/Challenge14Counter";
import Challenge15ContactForm from "@/challenges/implementations/Challenge15ContactForm";
import Challenge16SearchQueryString from "@/challenges/implementations/Challenge16SearchQueryString";
import Challenge17ServerFetch from "@/challenges/implementations/Challenge17ServerFetch";
import { AllChallengesDemos } from "@/challenges/implementations/allDemos";

export function getDemoNode(id: number): ReactNode {
  // Keep “quality” implementations for some challenges,
  // and fallback to the generic demos for the rest (no extra text).
  switch (id) {
    case 2:
      return <Challenge02ProfileCard />;
    case 3:
      return <Challenge03ReusableUi />;
    case 14:
      return <Challenge14Counter />;
    case 15:
      return <Challenge15ContactForm />;
    case 16:
      return <Challenge16SearchQueryString />;
    case 17:
      return <Challenge17ServerFetch />;
    default:
      return <AllChallengesDemos id={id} />;
  }
}

