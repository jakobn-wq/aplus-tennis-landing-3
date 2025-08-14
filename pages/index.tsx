
import Head from "next/head";
import { Check } from "lucide-react";

const CHECKOUT_URL = "https://www.trainerize.me/checkout/livefitacademy/Jakob.Nielsen?planGUID=ad97b1d8e0254e2aacc0c1e734f6c1df";

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Head>
        <title>A Plus Tennis Performance — $35/mo</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Daily tennis-specific training to improve speed, power, endurance, and durability." />
      </Head>

      <header className="sticky top-0 z-40 w-full border-b bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-xl bg-slate-900 text-white grid place-items-center font-bold">A+</div>
            <span className="text-lg font-semibold">A Plus Tennis Performance</span>
          </div>
          <a href="#join" className="rounded-full bg-slate-900 px-4 py-2 text-white hover:bg-slate-800">Join for $35/mo</a>
        </div>
      </header>

      <section className="relative overflow-hidden border-b">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-16 md:grid-cols-2">
          <div>
            <h1 className="text-3xl font-extrabold leading-tight md:text-5xl">
              Get Faster to Every Ball. Hit Heavier. <span className="text-slate-500">Stay Fresh in Set 3.</span>
            </h1>
            <p className="mt-4 text-lg text-slate-600">
              Daily tennis-specific training—strength, power, speed, agility, conditioning, mobility, and recovery.
              Built for real match demands. No fluff—just what moves the needle.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href="#join" className="rounded-2xl bg-slate-900 px-6 py-3 text-white shadow hover:-translate-y-0.5 hover:bg-slate-800 transition">
                Start Now — $35/month
              </a>
              <a href="#details" className="rounded-2xl border px-6 py-3 text-slate-900 hover:bg-slate-50">See What You Get</a>
            </div>
            <div className="mt-4 text-sm text-slate-500">Cancel anytime. 20–60 min sessions. Minimal equipment options.</div>
          </div>
          <div className="relative">
            <div className="aspect-[4/3] w-full rounded-3xl bg-[url('https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=1200&auto=format&fit=crop')] bg-cover bg-center shadow-2xl" />
          </div>
        </div>
      </section>

      <section id="join" className="bg-slate-900 text-white">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2">
            <div>
              <h2 className="text-3xl font-extrabold">Join for $35/month</h2>
              <p className="mt-3 text-slate-300">Daily sessions, coach-built templates, and progress tracking inside the app. Cancel anytime.</p>
              <ul className="mt-6 space-y-2 text-slate-200">
                {[
                  "Daily tennis-specific programming",
                  "Short (20–30) and full (45–60) versions",
                  "Warm-up/cool-down + mobility maps",
                  "Fuel & hydration quick guides",
                  "Benchmarks and PR badges",
                ].map((x) => (
                  <li key={x} className="flex items-start gap-2"><Check className="mt-0.5 h-5 w-5"/>{x}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl bg-white p-6 text-slate-900 shadow-2xl">
              <div className="text-sm font-semibold text-slate-500">Secure Checkout</div>
              <div className="mt-1 text-4xl font-extrabold">$35<span className="text-xl font-semibold text-slate-500">/month</span></div>
              <p className="mt-2 text-slate-600">No contracts. Cancel anytime.</p>
              <a
                href={CHECKOUT_URL}
                className="mt-6 block rounded-2xl bg-slate-900 px-6 py-3 text-center text-white shadow hover:-translate-y-0.5 hover:bg-slate-800 transition"
                aria-label="Checkout"
              >
                Continue to Checkout
              </a>
              <p className="mt-3 text-center text-xs text-slate-500">Replace the button link if you switch plans later.</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-10 md:flex-row">
          <p className="text-sm text-slate-500">© {new Date().getFullYear()} A Plus Fitness. All rights reserved.</p>
          <div className="flex items-center gap-4 text-sm text-slate-500">
            <a href="#" className="hover:text-slate-700">Terms</a>
            <a href="#" className="hover:text-slate-700">Privacy</a>
            <a href="#join" className="rounded-full bg-slate-900 px-4 py-2 text-white">Join Now</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
