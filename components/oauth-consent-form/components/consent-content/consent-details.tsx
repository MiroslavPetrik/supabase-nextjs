import type { PropsWithChildren } from "react";
import { CardContent } from "@/components/ui/card";

import { DetailsList } from "./details-item";

export async function ConsentDetails({ children }: PropsWithChildren) {
  "use cache";

  return (
    <CardContent className="space-y-6">
      <DetailsList>{children}</DetailsList>
      <p className="text-muted-foreground text-sm">
        Allow access only if you recognize this application. It can act on your
        behalf only within the requested permissions and the access you already
        have.
      </p>
    </CardContent>
  );
}
