"use client";

import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";
import { createPortal } from "react-dom";
import { useId, useRef, useSyncExternalStore } from "react";
import { mvpBuild } from "@/config/mvp-build";

const subscribeToNothing = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

type DownloadAppTriggerProps = {
  className: string;
  mobileArrow?: boolean;
  onActivate?: () => void;
  showAndroidMark?: boolean;
};

export function DownloadAppTrigger({
  className,
  mobileArrow = false,
  onActivate,
  showAndroidMark = true,
}: DownloadAppTriggerProps) {
  const mounted = useSyncExternalStore(
    subscribeToNothing,
    getClientSnapshot,
    getServerSnapshot,
  );
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  const closeDialog = () => dialog.current?.close();

  return (
    <>
      <button
        type="button"
        className={className}
        aria-haspopup="dialog"
        onClick={() => {
          onActivate?.();
          dialog.current?.showModal();
        }}
      >
        {showAndroidMark && (
          <Image
            className="android-mark"
            src="/brand/android-head-outline.svg"
            width={24}
            height={20}
            alt=""
            aria-hidden="true"
          />
        )}
        <span>Download App</span>
        {mobileArrow && (
          <ArrowUpRight
            className="mobile-download-arrow"
            size={18}
            aria-hidden="true"
          />
        )}
      </button>

      {mounted &&
        createPortal(
          <dialog
            ref={dialog}
            className="download-dialog"
            aria-labelledby={titleId}
            onClick={(event) => {
              if (event.target === event.currentTarget) closeDialog();
            }}
          >
            <div className="download-dialog-panel">
              <div className="download-dialog-heading">
                <h2 id={titleId}>Choose your platform</h2>
                <button
                  className="download-dialog-close"
                  type="button"
                  aria-label="Close platform chooser"
                  onClick={closeDialog}
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>

              <div className="download-platform-list">
                <a
                  className="download-platform download-platform-android"
                  href={mvpBuild.url}
                  onClick={closeDialog}
                >
                  <Image
                    className="download-platform-icon android-mark"
                    src="/brand/android-head-outline.svg"
                    width={30}
                    height={26}
                    alt=""
                    aria-hidden="true"
                  />
                  <span className="download-platform-label">For Android</span>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>

                <div
                  className="download-platform download-platform-ios"
                  aria-disabled="true"
                >
                  <Image
                    className="download-platform-icon"
                    src="/brand/apple.svg"
                    width={26}
                    height={26}
                    alt=""
                    aria-hidden="true"
                  />
                  <span className="download-platform-label">For iOS</span>
                  <span className="download-coming-soon">Coming soon</span>
                </div>
              </div>
            </div>
          </dialog>,
          document.body,
        )}
    </>
  );
}
