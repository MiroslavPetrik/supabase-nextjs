const getInitial = (value: string) =>
  value.trim().charAt(0).toUpperCase() || "?";

export function Avatar({ title }: { title: string }) {
  return (
    <div className="flex size-12 items-center justify-center rounded-full border bg-muted font-medium">
      {getInitial(title)}
    </div>
  );
}

import { Skeleton } from "@/components/ui/skeleton";

export function SkeletonAvatar() {
  return <Skeleton className="size-12 shrink-0 rounded-full" />;
}
