import { Card } from "@/components/ui/card";
import { AuthorizationErrorBoundary } from "./components/error-boundary";
import { ConsentHeader } from "./components/consent-header";
import { ConsentContent } from "./components/consent-content";
import { ConsentFooter } from "./components/consent-footer";
import { getAuthorizationDetails } from "./cache";

type Props = {
  authorizationId: Promise<string>;
};

export function AuthorizationDetailsForm({ authorizationId }: Props) {
  return (
    <AuthorizationErrorBoundary>
      <AuthorizationDetails authorizationId={authorizationId} />
    </AuthorizationErrorBoundary>
  );
}

async function AuthorizationDetails({ authorizationId }: Props) {
  const details = getAuthorizationDetails(authorizationId);

  return (
    <Card>
      <ConsentHeader details={details} />
      <ConsentContent details={details} />
      <ConsentFooter details={details} />
    </Card>
  );
}
