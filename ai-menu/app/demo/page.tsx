"use client";

import React, { useCallback, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Progress from "@/components/Progress";
import MenuItemCard from "@/components/MenuItemCard";
import type { ProcessResponse } from "@/lib/types";

export default function DemoPage() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [progress, setProgress] = useState<number>(0);
  const [result, setResult] = useState<ProcessResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const onPick = useCallback((f: File | null) => {
    if (!f) return;
    setError(null);
    setResult(null);
    setFile(f);
    const url = URL.createObjectURL(f);
    setPreview(url);
  }, []);

  const onUpload = useCallback(async () => {
    if (!file) return;
    try {
      setProgress(5);
      const body = new FormData();
      body.append("image", file);

      const res = await fetch("/api/process", {
        method: "POST",
        body,
      });

      if (!res.ok) throw new Error(`Request failed: ${res.status}`);

      // Simulate progressive updates
      for (let v of [25, 45, 65, 85, 100]) {
        setProgress(v);
        await new Promise((r) => setTimeout(r, 200));
      }

      const data = (await res.json()) as ProcessResponse;
      setResult(data);
    } catch (e: any) {
      setError(e.message ?? "Something went wrong");
    }
  }, [file]);

  const reset = useCallback(() => {
    setFile(null);
    setPreview(null);
    setProgress(0);
    setResult(null);
    setError(null);
    inputRef.current?.focus();
  }, []);

  const sampleHint = useMemo(
    () =>
      "Tip: You can upload any photo of a menu. We’ll run a demo AI pass.",
    []
  );

  return (
    <div className="min-h-dvh bg-white">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="text-sm text-zinc-600 hover:text-zinc-900">
          ← Home
        </Link>
        <div className="text-sm font-medium">Demo: Scan or Upload</div>
        <div />
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-20">
        <section className="mx-auto max-w-2xl rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
          <h1 className="text-lg font-semibold">Upload or scan a menu</h1>
          <p className="mt-1 text-sm text-zinc-600">
            {sampleHint}
          </p>

          <div className="mt-4 grid gap-4 sm:grid-cols-[1.2fr,1fr]">
            <div className="rounded-lg border border-dashed border-zinc-300 p-4">
              <input
                ref={inputRef}
                type="file"
                accept="image/*"
                capture="environment"
                className="hidden"
                id="menu-file"
                onChange={(e) => onPick(e.target.files?.[0] ?? null)}
              />
              <label htmlFor="menu-file" className="block cursor-pointer">
                {!preview ? (
                  <div className="flex h-56 items-center justify-center text-center text-sm text-zinc-500">
                    Tap to upload or use camera
                  </div>
                ) : (
                  <div className="relative h-56 w-full overflow-hidden rounded-md">
                    <Image
                      src={preview}
                      alt="Preview"
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
              </label>
              <div className="mt-3 flex gap-2">
                <button
                  className="inline-flex items-center justify-center rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
                  onClick={onUpload}
                  disabled={!file}
                >
                  Process with AI
                </button>
                {file ? (
                  <button
                    className="inline-flex items-center justify-center rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-900"
                    onClick={reset}
                  >
                    Reset
                  </button>
                ) : null}
              </div>
              {progress > 0 && progress < 100 ? (
                <div className="mt-3">
                  <Progress value={progress} label="Analyzing image" />
                </div>
              ) : null}
              {error ? (
                <div className="mt-3 rounded-md bg-rose-50 p-3 text-sm text-rose-700 ring-1 ring-rose-200">
                  {error}
                </div>
              ) : null}
            </div>
            <div className="rounded-lg border border-zinc-200 p-4">
              <div className="text-sm font-medium">Instructions</div>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-zinc-600">
                <li>Ensure text is readable and well-lit</li>
                <li>Try to include the whole page for best results</li>
                <li>We don’t store your photo in this demo</li>
              </ul>
            </div>
          </div>
        </section>

        {result ? (
          <section className="mt-8">
            <div className="mb-3 text-sm font-medium text-zinc-700">
              Results
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {result.items.map((item) => (
                <MenuItemCard key={item.id} item={item} />
              ))}
            </div>
          </section>
        ) : null}
      </main>
    </div>
  );
}
