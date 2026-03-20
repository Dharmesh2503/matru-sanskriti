import { useState, useCallback } from "react";
import { AnimatePresence } from "framer-motion";
import HeroSection from "../components/HeroSection";
import LoadingAnimation from "../components/LoadingAnimation";
import SanskarTimeline from "../components/SanskarTimeline";
import DailyMantrasSection from "../components/DailyMantrasSection";
import SocialShareSection from "../components/SocialShareSection";
import ConsultVidwanSection from "../components/ConsultVidwanSection";
import Footer from "../components/Footer";
import ResultNavHeader from "../components/ResultNavHeader";

type AppState = "hero" | "loading" | "result";

interface UserData {
  name: string;
  city: string;
  date: string;
}

const Index = () => {
  const [state, setState] = useState<AppState>("hero");
  const [userData, setUserData] = useState<UserData | null>(null);

  const handleFormSubmit = (data: UserData) => {
    setUserData(data);
    setState("loading");
  };

  const handleLoadingComplete = useCallback(() => {
    setState("result");
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <AnimatePresence mode="wait">
        {state === "hero" && <HeroSection key="hero" onSubmit={handleFormSubmit} />}
        {state === "loading" && (
          <LoadingAnimation key="loading" onComplete={handleLoadingComplete} />
        )}
      </AnimatePresence>

      {state === "result" && userData && (
        <>
          <ResultNavHeader />
          <SanskarTimeline
            userName={userData.name}
            firstMonthEndDate={new Date(userData.date)}
          />
          <DailyMantrasSection />
          <ConsultVidwanSection />
          <SocialShareSection />
        </>
      )}

      <Footer />
    </div>
  );
};

export default Index;
