import { ThemeToggle } from "@/components/theme-toggle";
import { gallerySections } from "@/lib/gallery";
import { ExternalLink, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="relative mb-12 overflow-hidden rounded-[2.5rem] border border-border bg-card/70 p-6 shadow-2xl sm:p-8">
          <video
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            src="video/hardware.mov"
          />

          <div className="absolute inset-0 bg-linear-to-br from-slate-950/75 via-slate-950/10 to-slate-950/75" />

          <div className="relative grid gap-8 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center">
            <div className="space-y-6">
              <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">
                Our Shop Gallery
              </p>
              <h1 className="max-w-3xl text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
                Hamza And Hashir Electric, Hardware, Sanitary, Paint and
                Security Gallery
              </h1>
              <p className="max-w-3xl text-sm leading-7 text-slate-100/90 sm:text-base">
                Hamza &amp; Hashir Electric, Hardware, Sanitary, Paint Store
                &amp; Home Security Systems. Your one-stop shop for home
                improvement, construction, and maintenance needs.
              </p>
              <p>
                I-10/1, Islamabad
                <br />
                online order on some products also available
              </p>

              <div className="grid gap-3 sm:grid-cols-2">
                <a
                  href="tel:03135355008"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm text-white transition hover:border-white/30 hover:bg-white/20"
                >
                  <Phone className="h-4 w-4" />
                  03135355008 / 03321904093
                </a>
                <a
                  href="https://share.google/GeSvUyeIJTBK0GUv8"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm text-white transition hover:border-white/30 hover:bg-white/20"
                >
                  <MapPin className="h-4 w-4" />
                  View Location
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>

            <div className="space-y-4 text-right">
              <p className="rounded-3xl border border-white/10 bg-white/10 px-4 py-3 text-xs uppercase tracking-[0.25em] text-white/70">
                Gallery Preview
              </p>
              <div className="rounded-[2rem] border border-white/10 bg-white/10 p-6 shadow-xl backdrop-blur-xl">
                <p className="text-sm text-slate-100/80">
                  Tap any image below to view an enlarged preview with title.
                </p>
                <ThemeToggle />
              </div>
            </div>
          </div>
        </header>

        <section className="mt-12 space-y-14">
          {gallerySections.map((section) => (
            <div
              key={section.id}
              className="rounded-3xl border border-border bg-card/80 p-6 shadow-sm sm:p-8"
            >
              <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-muted-foreground">
                    {section.title}
                  </p>
                  <h2 className="text-2xl font-semibold text-foreground">
                    {section.title} Collection
                  </h2>
                </div>
                <p className="max-w-2xl text-sm leading-7 text-muted-foreground sm:text-right">
                  {section.description}
                </p>
              </div>

              <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7">
                {section.items.map((item) => (
                  <Link
                    key={item.id}
                    href={`/photos/${item.id}`}
                    className="group overflow-hidden rounded-3xl border border-border bg-background shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    <div className="relative overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.alt}
                        width={800}
                        height={600}
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="aspect-4/3 w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-x-0 bottom-0 rounded-b-3xl bg-linear-to-t from-slate-950/80 to-transparent p-3 opacity-0 transition duration-300 group-hover:opacity-100">
                        <p className="text-sm font-medium text-white">
                          {item.title}
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
