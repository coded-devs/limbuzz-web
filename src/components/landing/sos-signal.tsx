"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { MapPin, MessageSquare, Mic, Phone, RotateCcw } from "lucide-react";

type Phase = 0 | 1 | 2 | 3 | 4 | 5;
const HOLD_MS = 3000;
const sequence: { delay: number; phase: Phase }[] = [
  { delay: 600, phase: 2 },
  { delay: 2100, phase: 3 },
  { delay: 3600, phase: 4 },
  { delay: 5100, phase: 5 },
];
const desktopPaths = [
  "M510 355 C405 290 335 235 196 206",
  "M690 355 C800 290 865 235 1004 204",
  "M510 385 C405 475 335 470 196 469",
  "M984 594 C865 570 800 475 690 385",
];
const mobilePaths = [
  "M190 390 C160 455 115 475 72 500",
  "M200 390 C235 455 275 475 318 500",
  "M190 410 C155 555 115 625 72 650",
  "M318 720 C275 650 235 555 200 410",
];

function Routes({
  phase,
  reduced,
  mobile,
}: {
  phase: Phase;
  reduced: boolean;
  mobile: boolean;
}) {
  const paths = mobile ? mobilePaths : desktopPaths;
  return (
    <svg
      className={
        mobile
          ? "signal-routes signal-routes-mobile"
          : "signal-routes signal-routes-desktop"
      }
      viewBox={mobile ? "0 0 390 850" : "0 0 1200 700"}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {paths.map((path, index) => {
        const shown = phase >= (index === 3 ? 4 : 2);
        return (
          <g key={path} className={shown ? "route-visible" : ""}>
            <path d={path} className="signal-route" pathLength="1" />
            {shown && !reduced && phase <= 3 && index < 3 && (
              <g className="signal-envelope">
                <rect x="-8" y="-6" width="16" height="12" rx="2" />
                <path d="M-7-5 0 0 7-5" />
                <animateMotion
                  path={path}
                  dur="1.3s"
                  repeatCount="1"
                  fill="freeze"
                />
              </g>
            )}
            {phase === 4 && !reduced && index < 3 && (
              <g className="location-traveller">
                <path d="M0-8c4 0 7 3 7 7 0 5-7 10-7 10S-7 4-7-1c0-4 3-7 7-7Z" />
                <circle cy="-1" r="2.2" />
                <animateMotion
                  path={path}
                  dur="1.3s"
                  repeatCount="1"
                  fill="freeze"
                />
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
}

function ActionIllustration({
  action,
  position,
  phase,
}: {
  action: "call" | "sms" | "recording" | "location";
  position: number;
  phase: Phase;
}) {
  const Icon =
    action === "call"
      ? Phone
      : action === "sms"
        ? MessageSquare
        : action === "recording"
          ? Mic
          : MapPin;
  const label = {
    call: "Calling Amina",
    sms: "SMS sent",
    recording: "Recording voice",
    location: "Location sent",
  }[action];
  const visible = phase >= 2;
  const current =
    action === "call"
      ? phase >= 3
      : action === "sms"
        ? phase >= 2
        : action === "recording"
          ? phase >= 3
          : phase >= 4;
  const mobilePosition =
    position === 1
      ? "action-top-left"
      : position === 2
        ? "action-top-right"
        : position === 3
          ? "action-bottom-left"
          : "action-bottom-right";
  return (
    <div
      className={`signal-action ${mobilePosition} ${visible ? "is-visible" : ""} ${current ? "is-current" : ""} ${action === "call" && current ? "is-calling" : ""}`}
      aria-hidden={!visible}
    >
      <span className="action-rings" aria-hidden="true">
        <i />
        <i />
      </span>
      <span className="action-icon">
        <Icon size={27} strokeWidth={1.8} />
      </span>
      {action === "recording" && (
        <span className="recording-wave" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <i />
        </span>
      )}
      {action === "location" && (
        <span className="location-sent-dot" aria-hidden="true" />
      )}
      <span className="action-label">{label}</span>
    </div>
  );
}

export function SOSSignal() {
  const [phase, setPhase] = useState<Phase>(0);
  const [reduced, setReduced] = useState(false);
  const progressCircle = useRef<SVGCircleElement | null>(null);
  const started = useRef<number | null>(null);
  const frame = useRef<number | null>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const phaseRef = useRef<Phase>(0);
  const active = phase > 0;

  function cancelHold() {
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = null;
    started.current = null;
    if (progressCircle.current)
      progressCircle.current.style.strokeDashoffset = "1";
  }
  function clearSequence() {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }
  function activate() {
    if (phaseRef.current !== 0) return;
    phaseRef.current = reduced ? 5 : 1;
    cancelHold();
    setPhase(phaseRef.current);
    if (!reduced)
      sequence.forEach(({ delay, phase: next }) => {
        timers.current.push(
          setTimeout(() => {
            phaseRef.current = next;
            setPhase(next);
          }, delay),
        );
      });
  }
  function startHold() {
    if (phaseRef.current !== 0 || started.current !== null) return;
    started.current = performance.now();
    const tick = (now: number) => {
      if (started.current === null) return;
      const next = Math.min((now - started.current) / HOLD_MS, 1);
      if (progressCircle.current)
        progressCircle.current.style.strokeDashoffset = String(1 - next);
      if (next >= 1) activate();
      else frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  }
  function replay() {
    clearSequence();
    cancelHold();
    phaseRef.current = 0;
    setPhase(0);
  }
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      setReduced(media.matches);
      if (media.matches && phaseRef.current > 0 && phaseRef.current < 5) {
        timers.current.forEach(clearTimeout);
        timers.current = [];
        phaseRef.current = 5;
        setPhase(5);
      }
    };
    sync();
    media.addEventListener("change", sync);
    const cancel = () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
      frame.current = null;
      started.current = null;
      if (progressCircle.current)
        progressCircle.current.style.strokeDashoffset = "1";
    };
    window.addEventListener("blur", cancel);
    document.addEventListener("visibilitychange", cancel);
    return () => {
      media.removeEventListener("change", sync);
      window.removeEventListener("blur", cancel);
      document.removeEventListener("visibilitychange", cancel);
      if (frame.current !== null) cancelAnimationFrame(frame.current);
      timers.current.forEach(clearTimeout);
    };
  }, []);

  return (
    <div
      className={`sos-experience phase-${phase} ${reduced ? "reduced-motion" : ""}`}
    >
      <h2 id="how-title" className="sr-only">
        The SOS Signal
      </h2>
      <p className="sos-instruction">
        {phase === 0
          ? "Hold for 3 seconds."
          : phase === 5
            ? "Simulation complete."
            : "Simulated SOS active."}
      </p>
      <div className="signal-canvas">
        <Routes phase={phase} reduced={reduced} mobile={false} />
        <Routes phase={phase} reduced={reduced} mobile />
        {phase >= 1 && <span className="signal-pulse" aria-hidden="true" />}
        <ActionIllustration action="call" position={1} phase={phase} />
        <ActionIllustration action="sms" position={2} phase={phase} />
        <ActionIllustration action="recording" position={3} phase={phase} />
        {phase >= 4 && (
          <ActionIllustration action="location" position={4} phase={phase} />
        )}
        <p className="signal-safety" id="sos-safety">
          Simulation only. No alerts or calls are made.
        </p>
        <div className="signal-phone">
          <div className="signal-screen">
            <div className="signal-status">
              <span>9:41</span>
              <span>●●● ▰</span>
            </div>
            <div className="signal-brand">
              <Image
                src="/brand/limbuzz-wordmark.svg"
                alt="Limbuzz"
                width={108}
                height={25}
              />
            </div>
            <div className="signal-screen-rule" />
            <div className="signal-screen-body">
              <span className={`signal-state ${active ? "is-active" : ""}`}>
                {active ? "Emergency active" : "Ready"}
              </span>
              <h3>{active ? "Emergency active" : "Emergency SOS"}</h3>
              {active && <p>Reaching your emergency contacts</p>}
              <div className="signal-hold">
                <svg viewBox="0 0 220 220" aria-hidden="true">
                  <circle
                    cx="110"
                    cy="110"
                    r="98"
                    className="signal-hold-track"
                  />
                  <circle
                    ref={progressCircle}
                    cx="110"
                    cy="110"
                    r="98"
                    className="signal-hold-progress"
                    pathLength="1"
                    style={{ strokeDashoffset: 1 }}
                  />
                </svg>
                <button
                  type="button"
                  className="signal-sos-button"
                  disabled={active}
                  aria-label="Hold SOS for three seconds to play the simulated sequence"
                  aria-describedby="sos-safety"
                  onPointerDown={(event) => {
                    if (event.button === 0) {
                      event.currentTarget.setPointerCapture(event.pointerId);
                      startHold();
                    }
                  }}
                  onPointerUp={cancelHold}
                  onPointerCancel={cancelHold}
                  onLostPointerCapture={cancelHold}
                  onKeyDown={(event) => {
                    if (event.key === " " || event.key === "Enter") {
                      event.preventDefault();
                      if (!event.repeat) startHold();
                    }
                  }}
                  onKeyUp={(event) => {
                    if (event.key === " " || event.key === "Enter") {
                      event.preventDefault();
                      cancelHold();
                    }
                  }}
                  onBlur={cancelHold}
                  onContextMenu={(event) => event.preventDefault()}
                >
                  <span>✳</span>
                  <strong>{active ? "SOS ACTIVE" : "SOS"}</strong>
                </button>
              </div>
              <div className={`signal-activity ${active ? "is-visible" : ""}`}>
                <span className={phase >= 2 ? "is-on" : ""}>
                  <MessageSquare size={15} /> SMS sent
                </span>
                <span className={phase >= 3 ? "is-on" : ""}>
                  <Phone size={15} /> Calling Amina
                </span>
                <span className={phase >= 3 ? "is-on" : ""}>
                  <Mic size={15} /> Recording voice
                </span>
                <span className={phase >= 4 ? "is-on" : ""}>
                  <MapPin size={15} /> Location sent
                </span>
              </div>
              {!active && (
                <button
                  type="button"
                  className="signal-alternative"
                  onClick={activate}
                >
                  Play without holding
                </button>
              )}
            </div>
            <div className="signal-android-nav" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
          </div>
        </div>
      </div>
      {active && (
        <button type="button" className="signal-replay" onClick={replay}>
          <RotateCcw size={15} /> {phase === 5 ? "Replay" : "Reset"}
        </button>
      )}
      <p className="sr-only" role="status" aria-live="polite">
        {
          [
            "Ready to preview SOS.",
            "SOS activated.",
            "SMS sent.",
            "Calling Amina. Recording voice.",
            "Location sent.",
            "The simulated SOS sequence is complete.",
          ][phase]
        }
      </p>
    </div>
  );
}
