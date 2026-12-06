export const emergencyFlow = [
  {
    title: "Hold SOS.",
    summary: "Hold for three seconds. Release sooner and nothing starts.",
    description:
      "Hold SOS for three seconds. Release sooner and nothing starts.",
    label: "Hold",
  },
  {
    title: "SMS, then a call.",
    summary:
      "LIMBUZZ tries to text your contacts, then calls your main contact.",
    description:
      "LIMBUZZ tries to text your chosen contacts, then call your main contact. If you allow location access and your phone can find your position, a separate text can follow. The first alert doesn’t wait for location.",
    label: "Contact",
  },
  {
    title: "End the session.",
    summary: "Your phone asks contacts to send an all-clear.",
    description:
      "Ending asks your phone to send an all-clear to contacts it tried to reach. The message may not arrive. Session history and available recordings stay on your phone.",
    label: "Finish",
  },
] as const;
