import Link from "next/link";
import { mvpBuild } from "@/config/mvp-build";
import { Icon } from "@/components/ui/icon";

export function MvpBuildPanel() {
  return (
    <div className="release-panel mvp-panel" id="mvp-download">
      <div className="release-panel-heading">
        <span className="icon-box">
          <Icon name="smartphone" />
        </span>
        <span className="tag">Android MVP · Test build</span>
      </div>
      <h2>LIMBUZZ {mvpBuild.version}</h2>
      <p>
        We’re building LIMBUZZ with early testers. Try the MVP in controlled
        tests with contacts who have agreed to take part.
      </p>
      <dl className="release-meta">
        {[
          ["Version / build", `${mvpBuild.version} / ${mvpBuild.versionCode}`],
          ["Requires", `${mvpBuild.android} · ${mvpBuild.architecture}`],
          ["File size", `${(mvpBuild.bytes / 1048576).toFixed(1)} MB`],
        ].map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <p className="mvp-build-note" id="mvp-build-note">
        Debug-signed MVP for testing. Don’t rely on this build during a real
        emergency.
      </p>
      <div className="release-action">
        <a
          className="button"
          href={mvpBuild.url}
          aria-describedby="mvp-build-note"
        >
          <Icon name="download" /> Download MVP test build
        </a>
      </div>
      <details className="checksum">
        <summary>Check the file checksum</summary>
        <strong>SHA-256</strong>
        <code>{mvpBuild.sha256}</code>
      </details>
      <Link href="/releases" className="text-link">
        Test-build details
      </Link>
    </div>
  );
}
