import { Suspense } from "react";
import type { PropsWithChildren } from "react";
import { Skeleton } from "@/components/ui/skeleton";

import { DetailsItem, DetailsLabel, DetailsValue } from "./details-item";
import { AuthorizationDetailsProps } from "../../cache";

export function UserEmail({ details }: AuthorizationDetailsProps) {
  return (
    <UserEmailItem>
      <Suspense
        fallback={<Skeleton className="h-[20px] w-[100px] rounded-full" />}
      >
        {details.then(({ user }) => user.email)}
      </Suspense>
    </UserEmailItem>
  );
}

export async function UserEmailItem({ children }: PropsWithChildren) {
  "use cache";

  return (
    <DetailsItem>
      <DetailsLabel>Signed in as</DetailsLabel>
      <DetailsValue>{children}</DetailsValue>
    </DetailsItem>
  );
}
