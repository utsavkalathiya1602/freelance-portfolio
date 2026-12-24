/** Static wireframe of a website layout — an illustration, not a real project. */
export function WebsiteIllustration() {
  return (
    <figure className="relative">
      <div aria-hidden="true" className="rounded-[var(--radius-panel)] bg-lime p-5 sm:p-8">
        <div className="overflow-hidden rounded-2xl border border-ink/15 bg-white">
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <span className="font-display text-sm font-extrabold tracking-[-0.03em]">Your Brand</span>
            <span className="flex gap-2">
              <span className="h-2 w-8 rounded-full bg-stone" />
              <span className="h-2 w-8 rounded-full bg-stone" />
              <span className="h-2 w-8 rounded-full bg-stone" />
            </span>
          </div>
          <div className="grid gap-4 p-5 sm:grid-cols-[1.3fr_1fr] sm:p-6">
            <div className="space-y-3">
              <span className="block h-3 w-3/4 rounded-full bg-ink" />
              <span className="block h-3 w-1/2 rounded-full bg-ink" />
              <span className="block h-2 w-full rounded-full bg-stone" />
              <span className="block h-2 w-5/6 rounded-full bg-stone" />
              <span className="mt-2 inline-block h-7 w-24 rounded-full bg-lime" />
            </div>
            <div className="aspect-[4/3] rounded-xl bg-peach" />
          </div>
          <div className="grid grid-cols-3 gap-3 border-t border-line p-5 sm:p-6">
            <span className="h-14 rounded-lg bg-ivory" />
            <span className="h-14 rounded-lg bg-lavender" />
            <span className="h-14 rounded-lg bg-ivory" />
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-center text-xs text-muted">Illustration of a typical business website layout</figcaption>
    </figure>
  );
}

/** Static wireframe of two phone screens — an illustration, not a real app. */
export function AppIllustration() {
  return (
    <figure className="relative">
      <div aria-hidden="true" className="flex items-end justify-center gap-5 rounded-[var(--radius-panel)] bg-peach p-6 sm:gap-8 sm:p-10">
        {[0, 1].map((phone) => (
          <div
            key={phone}
            className={`w-[44%] max-w-[190px] rounded-[2rem] border-[6px] border-ink bg-white p-3 ${phone === 1 ? "mb-8" : ""}`}
          >
            <span className="mx-auto mb-4 block h-1.5 w-12 rounded-full bg-ink" />
            {phone === 0 ? (
              <div className="space-y-3">
                <span className="block h-3 w-3/4 rounded-full bg-ink" />
                <span className="block h-2 w-1/2 rounded-full bg-stone" />
                <span className="block aspect-[4/3] rounded-xl bg-lavender" />
                <span className="block h-2 w-full rounded-full bg-stone" />
                <span className="block h-2 w-5/6 rounded-full bg-stone" />
                <span className="block h-8 rounded-full bg-lime" />
              </div>
            ) : (
              <div className="space-y-2.5">
                <span className="block h-3 w-2/3 rounded-full bg-ink" />
                {[0, 1, 2, 3].map((row) => (
                  <span key={row} className="flex items-center gap-2 rounded-lg bg-ivory p-2">
                    <span className="h-6 w-6 shrink-0 rounded-full bg-lime" />
                    <span className="h-2 flex-1 rounded-full bg-stone" />
                  </span>
                ))}
                <span className="flex justify-around border-t border-line pt-2">
                  <span className="h-3 w-3 rounded-full bg-ink" />
                  <span className="h-3 w-3 rounded-full bg-stone" />
                  <span className="h-3 w-3 rounded-full bg-stone" />
                </span>
              </div>
            )}
          </div>
        ))}
      </div>
      <figcaption className="mt-3 text-center text-xs text-muted">Illustration of a typical mobile app layout</figcaption>
    </figure>
  );
}

/** Static wireframe of an online store's product grid — an illustration, not a real store. */
export function StoreIllustration() {
  return (
    <figure className="relative">
      <div aria-hidden="true" className="rounded-[var(--radius-panel)] bg-sky p-5 sm:p-8">
        <div className="overflow-hidden rounded-2xl border border-ink/15 bg-white">
          <div className="flex items-center justify-between border-b border-line px-4 py-3">
            <span className="font-display text-sm font-extrabold tracking-[-0.03em]">Your Store</span>
            <span className="flex items-center gap-2">
              <span className="h-2 w-8 rounded-full bg-stone" />
              <span className="h-2 w-8 rounded-full bg-stone" />
              <span className="inline-flex h-6 items-center rounded-full bg-ink px-2.5 text-[0.65rem] font-semibold text-white">
                Cart 2
              </span>
            </span>
          </div>
          <div className="flex gap-2 px-5 pt-5">
            <span className="h-6 w-16 rounded-full bg-ink" />
            <span className="h-6 w-14 rounded-full bg-stone" />
            <span className="h-6 w-20 rounded-full bg-stone" />
          </div>
          <div className="grid grid-cols-3 gap-3 p-5">
            {["bg-peach", "bg-lavender", "bg-lime", "bg-lavender", "bg-lime", "bg-peach"].map((tone, index) => (
              <span key={index} className="block">
                <span className={`block aspect-[4/5] rounded-xl ${tone}`} />
                <span className="mt-2 block h-2 w-4/5 rounded-full bg-stone" />
                <span className="mt-1.5 block h-2 w-2/5 rounded-full bg-ink" />
              </span>
            ))}
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-center text-xs text-muted">Illustration of a typical online store layout</figcaption>
    </figure>
  );
}
