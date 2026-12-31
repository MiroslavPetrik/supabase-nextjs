import type { PropsWithChildren } from "react";
import { Suspense } from "react";
import { CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { AuthorizationDetailsProps } from "../../cache";

export function Title({ details }: AuthorizationDetailsProps) {
  return (
    <ClientTitle>
      <Suspense
        fallback={
          <Skeleton className="h-[20px] w-[100px] inline-block rounded-full" />
        }
      >
        {details.then(({ client }) => client.name)}
      </Suspense>
    </ClientTitle>
  );
}

export async function ClientTitle({ children }: PropsWithChildren) {
  "use cache";

  return (
    <CardTitle className="font-medium text-lg tracking-normal">
      Authorize {children}
    </CardTitle>
  );
}
