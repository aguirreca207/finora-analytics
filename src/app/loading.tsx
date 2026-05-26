export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-background">
      <div className="relative h-24 w-24 rounded-full border border-secondary/30">
        <div className="absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_28px_#EB6E25]" />
      </div>
    </div>
  );
}
