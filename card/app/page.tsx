import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-100 p-6 sm:p-10">
      <main className="mx-auto max-w-5xl">
        <section className="grid grid-cols-1 gap-8 sm:grid-cols-2">
          <article className="relative rounded-[28px] bg-white p-3 shadow-2xl">
            <div className="relative h-[440px] overflow-hidden rounded-2xl">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url(https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&w=1600&q=80)",
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <button
                aria-label="favorite"
                className="absolute right-3 top-3 z-20 grid h-10 w-10 place-items-center rounded-full border border-white/70 bg-white/20 text-white"
              >
                <img src="/icons/heart.svg" className="h-5 w-5" alt="favorite" />
              </button>
              <div className="relative z-10 flex h-full flex-col justify-end p-6">
                <div className="mb-2 text-white">
                  <h2 className="text-3xl font-semibold">New York</h2>
                  <p className="text-sm text-zinc-200">Economy</p>
                </div>
                <div className="mb-6 flex items-center gap-4 text-sm text-zinc-200">
                  <span className="inline-flex items-center gap-2">
                      <img src="/icons/tag.svg" className="h-4 w-4 invert" alt="price tag" />
                    from $120
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <img src="/icons/plane.svg" className="h-4 w-4 invert" alt="airport" />
                    JFK
                  </span>
                </div>
                <Link
                  href="#"
                  className="inline-flex h-12 items-center justify-center rounded-full bg-white px-8 text-sm font-medium text-black shadow/50 shadow-black/50"
                >
                  Search flight
                </Link>
              </div>
            </div>
          </article>
          <article className="relative rounded-[28px] bg-white shadow-2xl">
            <div className="p-3">
              <div
                className="h-64 w-full rounded-2xl bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url(https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1600&q=80)",
                }}
              />
            </div>
            <div className="p-6 pt-4">
              <div className="mb-2">
                <h2 className="text-3xl font-semibold text-zinc-900">San Francisco</h2>
                <p className="text-sm text-zinc-500">Premium economy</p>
              </div>
              <div className="mb-6 flex items-center justify-between text-sm text-zinc-700">
                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center gap-2">
                    <img src="/icons/tag.svg" className="h-4 w-4" alt="price tag" />
                    from $240
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <img src="/icons/plane.svg" className="h-4 w-4" alt="airport" />
                    SFO
                  </span>
                </div>
              </div>
              <div className="mt-2 flex items-center gap-4">
                <Link
                  href="#"
                  className="flex h-12 flex-1 items-center justify-center rounded-full bg-black px-8 text-sm font-medium text-white"
                >
                  Search flight
                </Link>
                <button
                  aria-label="favorite"
                  className="grid h-10 w-10 place-items-center rounded-full border border-zinc-200 bg-white text-rose-500"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    className="h-5 w-5"
                  >
                    <path d="M12 20.5s-6.5-4.1-8.6-7.2C1.6 10.6 2.3 7.5 4.6 6A4.8 4.8 0 0 1 12 7.3 4.8 4.8 0 0 1 19.4 6c2.3 1.5 3 4.6 1.2 7.3-2.1 3.1-8.6 7.2-8.6 7.2z" />
                  </svg>
                </button>
              </div>
            </div>
          </article>
        </section>
      </main>
    </div>
  );
}
