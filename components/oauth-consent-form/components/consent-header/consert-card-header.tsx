import type { ReactNode } from "react";
import { CardDescription, CardHeader } from "@/components/ui/card";
import { Avatar } from "./avatar";

export async function ConsentCardHeader({
  productName,
  clientAvatar,
  title,
}: {
  productName: string;
  clientAvatar: ReactNode;
  title: ReactNode;
}) {
  "use cache";

  return (
    <CardHeader className="items-center space-y-4 text-center">
      <div className="flex items-center justify-center">
        {clientAvatar}
        <div className="h-px w-8 bg-border" aria-hidden="true" />
        <Avatar title={productName} />
      </div>
      <div className="space-y-1.5">
        {title}
        <CardDescription>
          Review what this client gets access to.
        </CardDescription>
      </div>
    </CardHeader>
  );
}
