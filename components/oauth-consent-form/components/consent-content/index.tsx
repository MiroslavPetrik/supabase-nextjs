import { ConsentDetails } from "./consent-details";
import { ClientName } from "./client-name-item";
import { RedirectsTo } from "./redirect-to-item";
import { UserEmail } from "./user-email-item";
import { Scopes } from "./scopes-item";

import type { AuthorizationDetailsProps } from "../../cache";

export function ConsentContent({ details }: AuthorizationDetailsProps) {
  return (
    <ConsentDetails>
      <ClientName details={details} />
      <RedirectsTo details={details} />
      <UserEmail details={details} />
      <Scopes details={details} />
    </ConsentDetails>
  );
}
