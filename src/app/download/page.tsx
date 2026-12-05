import { canonical } from "@/config/site";
import type { Metadata } from "next";
import { InstallGuide } from "@/components/download/install-guide";
import { ReleasePanel } from "@/components/download/release-panel";
import { InternalApkPanel } from "@/components/download/internal-apk-panel";
import { MvpBuildPanel } from "@/components/download/mvp-build-panel";
import { isPublicRelease, release } from "@/config/release";
export const metadata: Metadata = {
  title: "Android download",
  description:
    "Download the LIMBUZZ Android MVP for controlled testing and review installation guidance.",
  alternates: canonical("/download"),
};
export default function Download() {
  return (
    <>
      <div className="container page-intro">
        <p className="eyebrow">LIMBUZZ FOR ANDROID</p>
        <h1>
          A prepared phone.
          <br />A simpler first step.
        </h1>
        <p className="lead">
          Try the Android MVP and help us improve it through controlled testing.
        </p>
      </div>
      <section className="section">
        <div className="container download-grid">
          {isPublicRelease(release) ? <ReleasePanel /> : <MvpBuildPanel />}
          <InstallGuide />
        </div>
      </section>
      <InternalApkPanel />
    </>
  );
}
