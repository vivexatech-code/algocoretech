import { Container } from "@/components/ui/Container";
import { Skeleton } from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <div className="flex flex-1 flex-col">
      <div className="surface-dark py-16 sm:py-20">
        <Container>
          <Skeleton className="h-4 w-24 bg-white/10" />
          <Skeleton className="mt-6 h-12 w-full max-w-xl bg-white/10" />
          <Skeleton className="mt-4 h-12 w-full max-w-lg bg-white/10" />
          <Skeleton className="mt-6 h-5 w-full max-w-2xl bg-white/10" />
        </Container>
      </div>

      <section className="section-pad">
        <Container wide>
          <div className="grid gap-8 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="space-y-4 rounded-2xl border border-border bg-surface p-6">
                <Skeleton className="aspect-[16/10] w-full rounded-xl" />
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
              </div>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
