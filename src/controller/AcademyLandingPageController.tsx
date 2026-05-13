"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { appRoutes } from "@/src/navigation/routes";
import {
  clearAuthFlowDraft,
  readAuthFlowDraft,
  subscribeToAuthFlowDraft,
  type AuthFlowDraft,
} from "@/src/lib/auth-flow-storage";
import { createAcademyLandingPageState } from "@/src/store/academy.store";
import { SiteFooter } from "@/src/UI/layout/SiteFooter";
import { LandingHeader } from "@/src/UI/layout/LandingHeader";
import { CtaSection } from "@/src/UI/sections/CtaSection";
import { HeroSection } from "@/src/UI/sections/HeroSection";
import { StatsSection } from "@/src/UI/sections/StatsSection";
import { AuthModal, type AuthMode } from "@/src/UI/shared/AuthModal";

export function AcademyLandingPageController() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const state = createAcademyLandingPageState();
  const { content, navigation, heroMetrics } = state;
  const redirectAuthMode = searchParams.get("auth");
  const redirectStep = searchParams.get("step");
  const redirectSource = searchParams.get("source");
  const shouldOpenSignUp = redirectAuthMode === "signUp" && redirectStep !== "3";
  const shouldOpenSignIn = redirectAuthMode === "signIn";
  const shouldOpenStudentDetails =
    redirectAuthMode === "signUp" && redirectStep === "3";
  const storedDraft = useSyncExternalStore<AuthFlowDraft | null>(
    subscribeToAuthFlowDraft,
    readAuthFlowDraft,
    () => null,
  );
  const restoredAuthMode: AuthMode | null = shouldOpenStudentDetails
    ? "signUp"
    : shouldOpenSignUp
      ? "signUp"
    : shouldOpenSignIn
      ? "signIn"
    : storedDraft?.mode ?? null;
  const restoredModalStep: 1 | 2 | 3 = shouldOpenStudentDetails
    ? 3
    : storedDraft?.signUpStep ?? 1;
  const restoredSuccessMessage =
    shouldOpenStudentDetails && redirectSource === "google"
      ? "Google account verified successfully. Please complete your student details."
      : storedDraft?.successMessage ?? "";

  const [authModeOverride, setAuthModeOverride] = useState<AuthMode | null>(
    shouldOpenStudentDetails
      ? "signUp"
      : shouldOpenSignUp
        ? "signUp"
      : shouldOpenSignIn
        ? "signIn"
      : null,
  );
  const [modalStepOverride, setModalStepOverride] = useState<1 | 2 | 3>(
    shouldOpenStudentDetails ? 3 : 1,
  );
  const [modalSuccessMessageOverride, setModalSuccessMessageOverride] = useState(
    shouldOpenStudentDetails && redirectSource === "google"
      ? "Google account verified successfully. Please complete your student details."
      : "",
  );
  const authMode = authModeOverride ?? restoredAuthMode;
  const modalStep = authModeOverride ? modalStepOverride : restoredModalStep;
  const modalSuccessMessage = authModeOverride
    ? modalSuccessMessageOverride
    : restoredSuccessMessage;

  useEffect(() => {
    if (!shouldOpenStudentDetails && !shouldOpenSignIn && !shouldOpenSignUp) {
      return;
    }

    router.replace(appRoutes.home, { scroll: false });
  }, [router, shouldOpenSignIn, shouldOpenSignUp, shouldOpenStudentDetails]);

  const openSignUp = () => {
    clearAuthFlowDraft();
    setModalStepOverride(1);
    setModalSuccessMessageOverride("");
    setAuthModeOverride("signUp");
  };

  const closeModal = () => {
    clearAuthFlowDraft();
    setModalStepOverride(1);
    setModalSuccessMessageOverride("");
    setAuthModeOverride(null);
  };

  return (
    <main className="academy-landing-page min-h-screen !bg-[linear-gradient(180deg,#ddd6ff_0%,#f7f4ff_42%,#ffffff_100%)] !text-slate-950">
      <div
        className={`transition duration-300 ${
          authMode ? "pointer-events-none select-none blur-md" : ""
        }`}
      >
        <LandingHeader
          navigation={navigation}
          onAuthActionClick={openSignUp}
        />

        <HeroSection
          badge={content.badge}
          title={content.title}
          description={content.description}
          primaryAction={content.primaryAction}
          secondaryAction={content.secondaryAction}
          heroCardTitle={content.heroCardTitle}
          heroCardItems={content.heroCardItems}
          featureHighlights={content.features.slice(0, 6)}
          heroMetrics={heroMetrics}
          onPrimaryActionClick={openSignUp}
        />

        <StatsSection stats={content.stats} />
        <CtaSection
          primaryAction={content.primaryAction}
          secondaryAction={content.secondaryAction}
          onPrimaryActionClick={openSignUp}
        />
        <SiteFooter links={content.footerLinks} />
      </div>

      {authMode ? (
        <AuthModal
          initialDraft={storedDraft}
          initialSignUpStep={modalStep}
          initialSuccessMessage={modalSuccessMessage}
          mode={authMode}
          onClose={closeModal}
        />
      ) : null}
    </main>
  );
}
