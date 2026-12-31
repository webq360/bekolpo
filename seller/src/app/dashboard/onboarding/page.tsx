"use client";

import { useRouter } from "next/navigation";
import OnboardingDashboard from "@/components/OnboardingDashboard";

export default function OnboardingPage() {
  const router = useRouter();

  const handleComplete = () => {
    if (typeof window !== "undefined") {
      localStorage.setItem("bekolpo_seller_onboarded", "true");
    }
    router.push("/dashboard");
  };

  return <OnboardingDashboard onComplete={handleComplete} />;
}
