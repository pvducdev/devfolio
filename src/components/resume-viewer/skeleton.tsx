import { Skeleton } from "@/components/ui/skeleton";

export default function ResumeViewerSkeleton() {
  return (
    <div className="space-y-3 px-5">
      <Skeleton className="h-48 rounded-xl bg-muted-foreground" />
      <Skeleton className="h-48 rounded-xl bg-muted-foreground" />
      <div className="space-y-2">
        <Skeleton className="h-4 bg-muted-foreground" />
        <Skeleton className="h-4 bg-muted-foreground" />
      </div>
    </div>
  );
}
