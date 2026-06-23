"use client";

import Home from "@/app/page";
import { Button } from "@/components/ui/button";
import { galleryItemsById } from "@/lib/gallery";
import { X } from "lucide-react";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";

export default function PurePhotoPage() {
  const router = useRouter();
  const param: { id: string } = useParams();
  const product = galleryItemsById[param.id];

  if (!product) {
    return null;
  }

  return (
    <>
      <Home />

      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
        <div className="relative w-full max-w-4xl overflow-hidden rounded-[2rem] border border-border bg-card shadow-2xl">
          <button
            type="button"
            onClick={() => router.push("/")}
            className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="grid gap-6 p-6 sm:grid-cols-[1.3fr_0.9fr]">
            <div className="overflow-hidden rounded-[1.5rem] border border-border bg-background">
              <Image
                src={product.image}
                alt={product.alt}
                width={960}
                height={720}
                sizes="100vw"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-between gap-6">
              <div>
                <p className="mb-3 text-sm uppercase tracking-[0.35em] text-secondary-foreground">
                  {product.section}
                </p>
                <h3 className="text-3xl font-semibold text-foreground">
                  {product.title}
                </h3>
              </div>
              <div className="rounded-3xl border border-border bg-background/80 p-4 text-sm leading-7 text-muted-foreground">
                Share this item with the current URL or close the modal to
                return to the gallery.
              </div>
              <Button variant="default" onClick={() => router.push("/")}>
                Close Preview
              </Button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
