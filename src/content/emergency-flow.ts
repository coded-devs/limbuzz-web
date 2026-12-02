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
    summary: "Attempts to reach your people, never delivery confirmations.",
    description:
      "Your phone starts text alerts to your chosen contacts, then a call to your primary contact. These are attempts to reach them, not delivery confirmations.",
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
