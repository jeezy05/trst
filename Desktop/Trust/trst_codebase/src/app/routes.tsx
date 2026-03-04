import { createBrowserRouter } from "react-router";
import { LandingPage } from "./pages/LandingPage";
import { AuthFlow } from "./components/auth/AuthFlow";
import { Login } from "./components/auth/Login";
import { OTPVerification } from "./components/auth/OTPVerification";
import { AccountLocked } from "./components/auth/AccountLocked";
import { VaultWrapper } from "./pages/VaultWrapper";
import { OrganisationOnboarding } from "./pages/OrganisationOnboarding";
import { AddSealTypeSelect } from "./components/vault/AddSealTypeSelect";
import { PhotoCapture } from "./components/vault/PhotoCapture";
import { AudioRecording } from "./components/vault/AudioRecording";
import { VideoRecording } from "./components/vault/VideoRecording";
import { SealConfirmation } from "./components/vault/SealConfirmation";
import { SealView } from "./components/vault/SealView";
import { OrgWelcome } from "./components/auth/org/OrgWelcome";
import { OrgIdentityAdmin } from "./components/auth/org/OrgIdentityAdmin";
import { OrgInviteTeam } from "./components/auth/org/OrgInviteTeam";
import { OrgSecurityPolicy } from "./components/auth/org/OrgSecurityPolicy";
import { OrgReviewLaunch } from "./components/auth/org/OrgReviewLaunch";
import { OrgVaultEntry } from "./components/auth/org/OrgVaultEntry";
import { SealViewerPhoto } from "./components/seal-viewer/SealViewerPhoto";
import { SealViewerAudio } from "./components/seal-viewer/SealViewerAudio";
import { SealViewerVideo } from "./components/seal-viewer/SealViewerVideo";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: LandingPage,
  },
  {
    path: "/auth",
    Component: AuthFlow,
  },
  {
    path: "/auth/login",
    Component: Login,
  },
  {
    path: "/auth/otp",
    Component: OTPVerification,
  },
  {
    path: "/auth/locked",
    Component: AccountLocked,
  },
  {
    path: "/auth/org/welcome",
    Component: OrgWelcome,
  },
  {
    path: "/auth/org/setup",
    Component: OrgIdentityAdmin,
  },
  {
    path: "/auth/org/invite",
    Component: OrgInviteTeam,
  },
  {
    path: "/auth/org/security",
    Component: OrgSecurityPolicy,
  },
  {
    path: "/auth/org/review",
    Component: OrgReviewLaunch,
  },
  {
    path: "/auth/org/complete",
    Component: OrgVaultEntry,
  },
  {
    path: "/vault",
    Component: VaultWrapper,
  },
  {
    path: "/vault/add",
    Component: AddSealTypeSelect,
  },
  {
    path: "/vault/capture/photo",
    Component: PhotoCapture,
  },
  {
    path: "/vault/capture/audio",
    Component: AudioRecording,
  },
  {
    path: "/vault/capture/video",
    Component: VideoRecording,
  },
  {
    path: "/vault/confirm",
    Component: SealConfirmation,
  },
  {
    path: "/vault/seal/:id",
    Component: SealView,
  },
  {
    path: "/dashboard/personal",
    Component: VaultWrapper,
  },
  {
    path: "/dashboard/organisation",
    Component: OrganisationOnboarding,
  },
  {
    path: "/viewer/photo",
    Component: SealViewerPhoto,
  },
  {
    path: "/viewer/audio",
    Component: SealViewerAudio,
  },
  {
    path: "/viewer/video",
    Component: SealViewerVideo,
  },
]);