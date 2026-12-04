"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  MessageSquare,
  Phone,
  RotateCcw,
  History,
  MapPin,
} from "lucide-react";
import { emergencyFlow } from "@/content/emergency-flow";

const HOLD_DURATION = 3000;

export function SOSWalkthrough() {
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const frame = useRef<number | null>(null);
  const started = useRef<number | null>(null);
  const nextControl = useRef<HTMLButtonElement | null>(null);
  const focusAfterHold = useRef(false);

  function cancelHold() {
    if (frame.current !== null) cancelAnimationFrame(frame.current);
    frame.current = null;
    started.current = null;
    setProgress(0);
  }

  function selectStep(next: number) {
    cancelHold();
    setStep(next);
  }

  function startHold() {
    if (started.current !== null) return;
    started.current = performance.now();
    function tick(now: number) {
      if (started.current === null) return;
      const next = Math.min((now - started.current) / HOLD_DURATION, 1);
      setProgress(next);
      if (next === 1) {
        frame.current = null;
        started.current = null;
        setProgress(0);
        focusAfterHold.current = true;
        setStep(1);
      } else frame.current = requestAnimationFrame(tick);
    }
    frame.current = requestAnimationFrame(tick);
  }

  useEffect(() => {
    const stop = () => {
      if (frame.current !== null) cancelAnimationFrame(frame.current);
      frame.current = null;
      started.current = null;
      setProgress(0);
    };
    window.addEventListener("blur", stop);
    document.addEventListener("visibilitychange", stop);
    return () => {
      window.removeEventListener("blur", stop);
      document.removeEventListener("visibilitychange", stop);
      if (frame.current !== null) cancelAnimationFrame(frame.current);
    };
  }, []);

  useEffect(() => {
    if (focusAfterHold.current) {
      nextControl.current?.focus({ preventScroll: true });
      focusAfterHold.current = false;
    }
  }, [step]);

  return (
    <div className="walkthrough">
      <div className="walkthrough-guide">
        <h2 id="how-title">
          Start with
          <br />
          <span>three seconds.</span>
        </h2>
        <ol
          className="walkthrough-steps"
          aria-label="Choose a walkthrough step"
        >
          {emergencyFlow.map((item, index) => (
            <li
              key={item.title}
              className={step === index ? "is-current" : undefined}
            >
              <button
                type="button"
                aria-pressed={step === index}
                aria-controls="demo-stage"
                onClick={() => selectStep(index)}
              >
                <span className="step-number">0{index + 1}</span>
                <span>
                  <span className="step-mobile-label">{item.label}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>
        <p className="walkthrough-preparation">
          First, choose your contacts, pick a primary contact and allow
          permissions. Let your people know what an alert means.
        </p>
      </div>
      <noscript>
        <ol className="walkthrough-static">
          {emergencyFlow.map((item) => (
            <li key={item.title}>
              <strong>{item.title}</strong> {item.description}
            </li>
          ))}
        </ol>
      </noscript>
      <div className="device-story">
        <p className="demo-disclaimer" id="demo-disclaimer">
          Interactive concept &middot; Not the app interface
        </p>
        <div className="demo-device">
          <div className="demo-panel">
            <div className="demo-topline" aria-hidden="true">
              <span>LIMBUZZ</span>
              <span>0{step + 1} / 03</span>
            </div>
            <div className="demo-intro">
              <h3 id="demo-step-title">{emergencyFlow[step].title}</h3>
              <p>{emergencyFlow[step].summary}</p>
            </div>
            <div className="demo-stage" id="demo-stage">
              <div className={`demo-scene scene-${step}`} key={step}>
                {step === 0 ? (
                  <div className="hold-demo">
                    <div className="hold-target">
                      <svg viewBox="0 0 240 240" aria-hidden="true">
                        <circle
                          cx="120"
                          cy="120"
                          r="107"
                          className="hold-track"
                          strokeDasharray="210 14.1"
                        />
                        <circle
                          cx="120"
                          cy="120"
                          r="107"
                          className="hold-progress"
                          strokeDasharray={672.3}
                          strokeDashoffset={672.3 * (1 - progress)}
                        />
                      </svg>
                      <button
                        type="button"
                        className="hold-button"
                        aria-label="Hold for three seconds to preview SOS"
                        aria-describedby="demo-disclaimer demo-safety"
                        onPointerDown={(event) => {
                          if (event.button === 0) {
                            event.currentTarget.setPointerCapture(
                              event.pointerId,
                            );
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
                        <span className="sos-asterisk" aria-hidden="true">
                          ✳
                        </span>
                        <strong>
                          {progress > 0
                            ? Math.max(1, Math.ceil(3 * (1 - progress)))
                            : "SOS"}
                        </strong>
                        <span>
                          {progress > 0
                            ? "seconds remaining"
                            : "Hold 3 seconds"}
                        </span>
                      </button>
                    </div>
                    <p className="hold-instruction">
                      Hold with touch, a mouse, Space or Enter.
                      <br />
                      Release early to cancel.
                    </p>
                  </div>
                ) : step === 1 ? (
                  <div className="dispatch-demo">
                    <div className="dispatch-row">
                      <span className="dispatch-icon">
                        <MessageSquare size={27} aria-hidden="true" />
                      </span>
                      <div>
                        <span>First</span>
                        <h4>Alerts your contacts</h4>
                        <p>A text letting them know you need help.</p>
                      </div>
                    </div>
                    <div className="dispatch-connector" aria-hidden="true">
                      <ArrowRight size={20} />
                    </div>
                    <div className="dispatch-row">
                      <span className="dispatch-icon">
                        <Phone size={27} aria-hidden="true" />
                      </span>
                      <div>
                        <span>Then</span>
                        <h4>Calls your main contact</h4>
                        <p>Your chosen primary emergency contact.</p>
                      </div>
                    </div>
                    <div className="demo-location">
                      <MapPin size={19} aria-hidden="true" />
                      <p>
                        <strong>Your location can follow.</strong>
                        If you allow location access and your phone can find
                        your position, LIMBUZZ can send it in another text. The
                        first alert doesn’t wait.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="ending-demo">
                    <History size={64} strokeWidth={1} aria-hidden="true" />
                    <h4>
                      An ending.
                      <br />
                      And a record.
                    </h4>
                    <p>All-clear requested for alerted contacts.</p>
                    <p>
                      Session history and permitted recordings stay on your
                      phone.
                    </p>
                  </div>
                )}
              </div>
            </div>
            <div className="demo-bottomline">
              <button
                type="button"
                className="demo-reset"
                ref={nextControl}
                onClick={() => selectStep(step < 2 ? step + 1 : 0)}
                aria-label={
                  step < 2 ? "Next walkthrough step" : "Replay walkthrough"
                }
              >
                {step < 2 ? (
                  <>
                    {step === 0 ? "Skip hold" : "Next"}
                    <ArrowRight size={16} aria-hidden="true" />
                  </>
                ) : (
                  <>
                    Replay
                    <RotateCcw size={15} aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
        <p className="demo-safety" id="demo-safety">
          Nothing is sent, called or recorded here.
        </p>
        <p className="sr-only" role="status" aria-live="polite">
          Step {step + 1}: {emergencyFlow[step].title}
        </p>
      </div>
    </div>
  );
}
