export function InstallGuide() {
  return (
    <div className="install-guide">
      <p className="eyebrow">When the public release is ready</p>
      <h2>
        From download
        <br />
        to ready for SOS.
      </h2>

      <ol>
        {[
          [
            "Download & verify",
            "Get the APK here and compare its SHA-256 checksum with the published value before installing.",
          ],
          [
            "Allow this installation",
            "In Android settings, allow installation from the browser or file manager you used. Menu names vary by device. Keep Android security checks enabled.",
          ],
          [
            "Install, then prepare",
            "Open the APK, install LIMBUZZ, then turn off that installation permission. Add your contacts and review the app’s permissions.",
          ],
        ].map(([title, text]) => (
          <li key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
      <p className="small-copy">
        Stop if Android reports a harmful app or an unexpected signing/update
        conflict. Do not bypass a security warning.
      </p>
    </div>
  );
}
