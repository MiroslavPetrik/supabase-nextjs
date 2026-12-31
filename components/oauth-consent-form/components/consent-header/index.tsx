import type { AuthorizationDetailsProps } from "../../cache";
import { ClientAvatar } from "./client-avatar";
import { ConsentCardHeader } from "./consert-card-header";
import { Title } from "./title";

export function ConsentHeader({ details }: AuthorizationDetailsProps) {
  return (
    <ConsentCardHeader
      productName="Supa App"
      clientAvatar={<ClientAvatar key="a" details={details} />}
      title={<Title key="b" details={details} />}
    />
  );
}
