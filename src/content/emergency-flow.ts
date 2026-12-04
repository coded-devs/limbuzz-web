export const emergencyFlow = [
  {
    title: "One deliberate hold.",
    summary: "Three seconds to start. Let go early and nothing starts.",
    description:
      "Hold SOS for three seconds to begin an emergency session. Let go early and nothing starts.",
    label: "Activate",
  },
  {
    title: "Text first. Then call.",
    summary:
      "LIMBUZZ sends the alert, then makes the call. Getting through isn’t guaranteed.",
    description:
      "LIMBUZZ uses your phone to send an emergency text to your chosen contacts, then call your main emergency contact. Messages may not arrive and calls may go unanswered. If you allow location access and your phone can find your position, LIMBUZZ can send it in another text. The first alert doesn’t wait for your location.",
    label: "Reach out",
  },
  {
    title: "Close the loop.",
    summary:
      "End the session when you choose. An all-clear is not proof of safety.",
    description:
      "Ending asks your phone to send an all-clear to alerted contacts. Session history and available recordings are kept on your phone.",
    label: "End & review",
  },
] as const;
