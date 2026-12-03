"use client";

import { useId, useRef, useState } from "react";
import { orderAsoEbi } from "@/app/actions";
import { FIELD, LABEL } from "./form-field";
import { RobotTrap } from "./robot-trap";
import { SentCard } from "./sent-card";
import { useSendForm } from "./use-send-form";

type Props = { groupName: string; colourName: string; fabricNote: string };

function OrderForm({ groupName }: { groupName: string }) {
  const { state, isSending, formProps } = useSendForm(orderAsoEbi);

  if (state.status === "sent") return <SentCard {...state} />;

  return (
    <form {...formProps} className="relative grid gap-4 overflow-x-clip">
      <RobotTrap />
      <input type="hidden" name="group" value={groupName} />
      <label className={LABEL}>
        Your name
        <input name="name" required maxLength={100} autoComplete="name" className={FIELD} />
      </label>
      <label className={LABEL}>
        Phone
        <input name="phone" type="tel" required maxLength={25} autoComplete="tel" className={FIELD} />
      </label>
      <label className={LABEL}>
        How many sets?
        <select name="quantity" defaultValue="1" className={FIELD}>
          {Array.from({ length: 20 }, (_, i) => (
            <option key={i}>{i + 1}</option>
          ))}
        </select>
      </label>
      <button
        type="submit"
        disabled={isSending}
        className="mt-1 min-h-14.5 cursor-pointer bg-ink font-display text-xl tracking-wider text-yellow uppercase transition-colors hover:bg-green disabled:opacity-60"
      >
        {isSending ? "Sending" : "Place order"}
      </button>
      <p role="alert" className="font-bold empty:hidden">
        {state.status === "error" && !isSending && state.message}
      </p>
    </form>
  );
}

/** Opens the order form in a pop-up. <dialog> handles focus, Escape and the backdrop. */
export function OrderButton({ groupName, colourName, fabricNote }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  // A new key per opening gives a fresh form, so a guest can order for someone else too.
  const [openings, setOpenings] = useState(0);

  return (
    <>
      <button
        type="button"
        aria-label={`Order ${colourName} for ${groupName}`}
        onClick={() => {
          setOpenings(openings + 1);
          dialogRef.current?.showModal();
        }}
        className="inline-flex min-h-11 cursor-pointer items-center bg-ink px-5 font-display tracking-wider text-yellow uppercase transition-colors hover:bg-green"
      >
        Order
      </button>
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        // A click on the dialog itself, not on its contents, is a click on the backdrop.
        onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
        className="m-auto w-[min(26rem,calc(100vw-2rem))] overflow-x-clip border-2 border-ink bg-yellow text-ink backdrop:bg-ink/80 open:motion-safe:animate-slam"
      >
        <div className="p-5">
          <div className="mb-5 flex items-start justify-between gap-4">
            <div>
              <h3 id={titleId} className="font-display text-ticket uppercase">
                {colourName}
              </h3>
              <p>{fabricNote}</p>
            </div>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="min-h-11 cursor-pointer font-bold underline underline-offset-4"
            >
              Close
            </button>
          </div>
          {openings > 0 && <OrderForm key={openings} groupName={groupName} />}
        </div>
      </dialog>
    </>
  );
}
