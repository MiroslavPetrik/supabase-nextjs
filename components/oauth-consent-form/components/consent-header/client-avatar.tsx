import { Suspense } from "react";
import type { AuthorizationDetailsProps } from "../../cache";
import { Avatar, SkeletonAvatar } from "./avatar";

export function ClientAvatar({ details }: AuthorizationDetailsProps) {
  return (
    <Suspense fallback={<SkeletonAvatar />}>
      {details.then(({ client }) => (
        <Avatar title={client.name} />
      ))}
    </Suspense>
  );
}
