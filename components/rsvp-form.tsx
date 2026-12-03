"use client";

import { sendRsvp } from "@/app/actions";
import { RobotTrap } from "./robot-trap";
import { useSendForm } from "./use-send-form";

const FIELD = "mt-2 block min-h-12 w-full border-2 border-ink bg-cream px-3.5 text-base font-medium tracking-normal";
const LABEL = "text-label font-bold uppercase";

export function RsvpForm() {
  const { state, isSending, formProps } = useSendForm(sendRsvp);

  if (state.status === "sent") {
    return (
      <p
        role="status"
        className="w-full max-w-xl -rotate-1 border-2 border-ink bg-green p-6 font-display text-ticket leading-marks wrap-break-word text-cream uppercase shadow-poster"
      >
        {state.message}
      </p>
    );
  }

  return (
    // overflow-x-clip keeps the robot trap from widening the page.
    <form {...formProps} className="group relative grid w-full max-w-xl gap-5 overflow-x-clip">
      <RobotTrap />
      <fieldset className="grid grid-cols-2 gap-3">
        <legend className="sr-only">Are you coming?</legend>
        {[
          { value: "yes", label: "I’m coming" },
          { value: "no", label: "I can’t" },
        ].map(({ value, label }) => (
          <label
            key={value}
            className="grid min-h-14.5 cursor-pointer place-items-center border-2 border-ink bg-cream font-display text-xl tracking-wider uppercase has-checked:bg-ink has-checked:text-yellow has-focus-visible:outline-3 has-focus-visible:outline-offset-3"
          >
            <input type="radio" name="attending" value={value} required className="sr-only" />
            {label}
          </label>
        ))}
      </fieldset>
      <label className={LABEL}>
        Your name
        <input name="name" required maxLength={100} autoComplete="name" className={FIELD} />
      </label>
      {/* Hidden with CSS once "I can't" is picked, so it needs no state. */}
      <label className={`${LABEL} group-has-[[value=no]:checked]:hidden`}>
        How many of you?
        <select name="partySize" defaultValue="1" className={FIELD}>
          {Array.from({ length: 10 }, (_, i) => (
            <option key={i}>{i + 1}</option>
          ))}
        </select>
      </label>
      <label className={LABEL}>
        Message (optional)
        <textarea name="message" rows={2} maxLength={500} className={`${FIELD} py-2.5`} />
      </label>
      <button
        type="submit"
        disabled={isSending}
        className="min-h-14.5 cursor-pointer bg-ink font-display text-xl tracking-wider text-yellow uppercase transition-colors hover:bg-green disabled:opacity-60"
      >
        {isSending ? "Sending" : "Send"}
      </button>
      <p role="alert" className="font-bold empty:hidden">
        {state.status === "error" && !isSending && state.message}
      </p>
    </form>
  );
}
