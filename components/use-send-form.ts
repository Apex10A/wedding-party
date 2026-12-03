"use client";

import { startTransition, useActionState, useEffect, useRef, type FormEvent } from "react";
import type { FormState } from "@/app/actions";

/**
 * Connects a form to a server action. With JavaScript, onSubmit sends it, because React
 * empties a form after `action` runs and a guest should not retype everything after an
 * error. Without JavaScript, `action` alone still saves it, but shows no reply.
 */
export function useSendForm(send: (previous: FormState, form: FormData) => Promise<FormState>) {
  const [state, action, isSending] = useActionState(send, { status: "idle" });

  const ref = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (state.status === "sent") ref.current?.reset();
  }, [state]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    startTransition(() => action(form));
  }

  return { state, isSending, formProps: { ref, action, onSubmit } };
}
