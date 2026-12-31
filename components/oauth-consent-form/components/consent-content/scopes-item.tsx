import { Suspense } from "react";
import type { PropsWithChildren } from "react";
import { Skeleton } from "@/components/ui/skeleton";

import { DetailsItem, DetailsLabel, DetailsValue } from "./details-item";
import type { AuthorizationDetailsProps } from "../../cache";

export function Scopes({ details }: AuthorizationDetailsProps) {
  return (
    <ScopesItem>
      <Suspense
        fallback={<Skeleton className="h-[20px] w-[100px] rounded-full" />}
      >
        {details.then(({ scope }) => scope.split(" ").join(", "))}
      </Suspense>
    </ScopesItem>
  );
}

export async function ScopesItem({ children }: PropsWithChildren) {
  "use cache";

  return (
    <DetailsItem>
      <DetailsLabel>Scopes</DetailsLabel>
      <DetailsValue>{children}</DetailsValue>
    </DetailsItem>
  );
}
