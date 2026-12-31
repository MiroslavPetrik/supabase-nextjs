import { Suspense } from "react";
import type { PropsWithChildren } from "react";
import { Skeleton } from "@/components/ui/skeleton";

import { DetailsItem, DetailsLabel, DetailsValue } from "./details-item";
import type { AuthorizationDetailsProps } from "../../cache";

export function ClientName({ details }: AuthorizationDetailsProps) {
  return (
    <ClientNameItem>
      <Suspense
        fallback={<Skeleton className="h-[20px] w-[100px] rounded-full" />}
      >
        {details.then(({ redirect_uri }) => redirect_uri)}
      </Suspense>
    </ClientNameItem>
  );
}

export async function ClientNameItem({ children }: PropsWithChildren) {
  "use cache";

  return (
    <DetailsItem>
      <DetailsLabel>Client</DetailsLabel>
      <DetailsValue>{children}</DetailsValue>
    </DetailsItem>
  );
}
