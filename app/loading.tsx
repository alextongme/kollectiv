// Shown at once while a page's database queries run, in place of a blank wait.
export default function Loading() {
  return (
    <div className="min-h-[85vh]">
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24">
        <p role="status" className="text-muted">
          Loading…
        </p>
      </div>
    </div>
  );
}
