"use client";

import { useActionState } from "react";
import { decideConsent } from "../../action";

import { Row } from "./footer";
import { DenyButton, AllowAccessButton } from "./submit-button";

export function ConsentDecision({
  authorizationId,
}: {
  authorizationId: string;
}) {
  const [state, formAction, isPending] = useActionState(decideConsent, null);

  return (
    <>
      {state?.error && (
        <p role="alert" className="text-sm text-destructive">
          {state.error}
        </p>
      )}
      <Row>
        <form action={formAction}>
          <input type="hidden" name="authorizationId" value={authorizationId} />
          <input type="hidden" name="action" value="deny" />
          <DenyButton disabled={isPending} />
        </form>
        <form action={formAction}>
          <input type="hidden" name="authorizationId" value={authorizationId} />
          <input type="hidden" name="action" value="approve" />
          <AllowAccessButton disabled={isPending} />
        </form>
      </Row>
    </>
  );
}
