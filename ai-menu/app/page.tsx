import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-dvh bg-gradient-to-b from-white to-zinc-100 text-zinc-900">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <div className="flex items-center gap-2">
          <div className="relative h-8 w-8">
            <Image src="/logo.svg" alt="LinguaMenu" fill className="object-contain" />
          </div>
          <span className="text-lg font-semibold">LinguaMenu</span>
        </div>
        <nav className="hidden gap-6 sm:flex">
          <Link href="#features" className="text-sm text-zinc-600 hover:text-zinc-900">Features</Link>
          <Link href="#how" className="text-sm text-zinc-600 hover:text-zinc-900">How it works</Link>
          <Link href="/demo" className="text-sm font-medium text-zinc-900 hover:opacity-80">Try a Demo</Link>
        </nav>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-10 px-4 pb-24 pt-8 sm:gap-16 sm:pt-16">
        <section className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-12">
          <div className="flex-1">
            <h1 className="text-balance text-4xl font-bold leading-tight sm:text-5xl">
              Translate any menu instantly. Understand every dish with AI.
            </h1>
            <p className="mt-3 max-w-prose text-pretty text-base text-zinc-600 sm:text-lg">
              Snap or upload a menu to get translations, ingredient breakdowns, origins, allergens, and more.
            </p>
            <div className="mt-6 flex w-full flex-col gap-3 sm:flex-row">
              <Link
                href="/demo"
                className="inline-flex items-center justify-center rounded-lg bg-zinc-900 px-5 py-3 text-sm font-medium text-white shadow-sm ring-1 ring-zinc-900/5 hover:bg-zinc-800"
              >
                Try a Demo
              </Link>
              <a
                href="#features"
                className="inline-flex items-center justify-center rounded-lg bg-white px-5 py-3 text-sm font-medium text-zinc-900 shadow-sm ring-1 ring-zinc-900/10 hover:bg-zinc-50"
              >
                See features
              </a>
            </div>
          </div>
          <div className="relative h-56 w-full flex-1 overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm sm:h-80">
            <Image
              src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1200&auto=format&fit=crop"
              alt="Food collage"
              fill
              className="object-cover"
              priority
            />
          </div>
        </section>

        <section id="features" className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
            <h3 className="font-semibold">Visual translation</h3>
            <p className="mt-1 text-sm text-zinc-600">Upload or scan a photo and get instant translations mapped to items.</p>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
            <h3 className="font-semibold">Deep explanations</h3>
            <p className="mt-1 text-sm text-zinc-600">Ingredients, preparation, origin, and taste profiles for each dish.</p>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
            <h3 className="font-semibold">Allergy awareness</h3>
            <p className="mt-1 text-sm text-zinc-600">Clear allergen labels for safer, smarter choices on the go.</p>
          </div>
        </section>

        <section id="how" className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-semibold">How it works</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-zinc-600">
            <li>Tap “Try a Demo” and upload a menu photo (or use camera).</li>
            <li>We process it with AI to detect items, translate, and enrich details.</li>
            <li>Browse interactive cards; tap for full descriptions and allergy info.</li>
          </ol>
        </section>
      </main>

      <footer className="mx-auto max-w-6xl px-4 pb-12 text-center text-xs text-zinc-500">
        © {new Date().getFullYear()} LinguaMenu. Bon appétit!
      </footer>
    </div>
  );
}
