import { canonical } from "@/config/site";
import type { Metadata } from "next";
import Link from "next/link";
import { DocumentPage } from "@/components/layout/document-page";
import { release, isPublicRelease } from "@/config/release";
import { mvpBuild } from "@/config/mvp-build";
export const metadata: Metadata = {
  title: "Release notes",
  alternates: canonical("/releases"),
};
export default function Releases() {
  const available = isPublicRelease(release);
  return (
    <DocumentPage
      label="ANDROID RELEASES"
      title="Release notes."
      intro={
        available
          ? `Version ${release.version} · ${release.publishedAt}`
          : `Android MVP test build ${mvpBuild.version} · ${mvpBuild.publishedAt}`
      }
    >
      {available ? (
        <ul>
          {release.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      ) : (
        <>
          <h2>For controlled testing</h2>
          <p>
            LIMBUZZ {mvpBuild.version} (build {mvpBuild.versionCode}) is an
            early, debug-signed Android MVP. It is offered for controlled
            testing with consenting contacts. Don’t rely on it during a real
            emergency.
          </p>
          <p>
            Requires {mvpBuild.android} and an {mvpBuild.architecture} device.
            Download details and the file checksum are on the Android download
            page. A verified public release will be listed separately when
            ready.
          </p>
        </>
      )}
      <Link href="/download" className="text-link">
        View Android download status
      </Link>
    </DocumentPage>
  );
}
