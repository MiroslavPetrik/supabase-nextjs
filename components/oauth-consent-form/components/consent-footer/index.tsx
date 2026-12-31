import { Suspense } from "react";
import type { AuthorizationDetailsProps } from "../../cache";
import { Footer } from "./footer";

import { ConsentDecision } from "./consent-decision";
import { FooterSkeleton } from "./skeleton";

export function ConsentFooter({ details }: AuthorizationDetailsProps) {
  return (
    <Footer>
      <Suspense fallback={<FooterSkeleton />}>
        {details.then(({ authorization_id }) => (
          <ConsentDecision authorizationId={authorization_id} />
        ))}
      </Suspense>
    </Footer>
  );
}
