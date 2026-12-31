import { Suspense } from "react";
import type { PropsWithChildren } from "react";
import { Skeleton } from "@/components/ui/skeleton";

import { DetailsItem, DetailsLabel, DetailsValue } from "./details-item";
import type { AuthorizationDetailsProps } from "../../cache";

export function RedirectsTo({ details }: AuthorizationDetailsProps) {
  return (
    <RedirectsToItem>
      <Suspense
        fallback={<Skeleton className="h-[20px] w-[100px] rounded-full" />}
      >
        {details.then(({ client }) => client.name)}
      </Suspense>
    </RedirectsToItem>
  );
}

export async function RedirectsToItem({ children }: PropsWithChildren) {
  "use cache";

  return (
    <DetailsItem>
      <DetailsLabel>Redirects to</DetailsLabel>
      <DetailsValue>{children}</DetailsValue>
    </DetailsItem>
  );
}
