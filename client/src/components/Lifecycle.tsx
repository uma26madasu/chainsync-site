import useIncidentSequence from "@/hooks/useIncidentSequence";
export const phases = [
  ["Detection", "Receive an event from existing monitoring infrastructure."],
  ["Analysis", "Assess the incident and identify response needs."],
  ["Notification", "Notify the appropriate personnel through agreed channels."],
  ["Coordination", "Organize ownership, availability, and response activity."],
  ["State Tracking", "Maintain a shared record as the incident changes."],
  [
    "Compliance Documentation",
    "Prepare supporting documentation for human review.",
  ],
  ["Closure", "Record the outcome and retain the incident history."],
];
export default function Lifecycle() {
  const { step, setStep, playing, setIsPlaying, ref } = useIncidentSequence();
  return (
    <div ref={ref} className="cs-incident-sequence">
      <p className="cs-note">
        Illustrative seven-phase workflow. Playback is an explanation, not
        measured incident timing. Human review is required before closure.
      </p>
      <div className="cta-row">
        <button
          type="button"
          className="cs-button secondary"
          onClick={() => {
            if (step === 6) setStep(0);
            setIsPlaying(!playing);
          }}
          aria-pressed={playing}
        >
          {playing ? "Pause sequence" : "Play sequence"}
        </button>
        <button
          type="button"
          className="cs-button secondary"
          onClick={() => {
            setIsPlaying(false);
            setStep(0);
          }}
        >
          Reset
        </button>
      </div>
      <ol className="cs-lifecycle">
        {phases.map(([name, body], i) => (
          <li key={name} data-active={step === i} data-complete={step > i}>
            <button
              type="button"
              aria-current={step === i ? "step" : undefined}
              onClick={() => {
                setIsPlaying(false);
                setStep(i);
              }}
            >
              <h3>{name}</h3>
            </button>
            <p>{body}</p>
          </li>
        ))}
      </ol>
      <p role="status" aria-live={playing ? "off" : "polite"}>
        Phase {step + 1} of 7: {phases[step][0]}.{" "}
        {step === 6
          ? "Record reviewed outcomes to inform the next detection cycle."
          : phases[step][1]}
      </p>
    </div>
  );
}
