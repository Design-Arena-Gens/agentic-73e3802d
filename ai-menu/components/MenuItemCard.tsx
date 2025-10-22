"use client";

import Image from "next/image";
import React, { useState } from "react";
import Modal from "@/components/Modal";
import type { MenuItem } from "@/lib/types";

export default function MenuItemCard({ item }: { item: MenuItem }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="group rounded-xl border border-zinc-200 bg-white shadow-sm transition hover:shadow-md">
      <button
        className="block w-full text-left"
        onClick={() => setOpen(true)}
        aria-label={`View details for ${item.translatedName}`}
      >
        <div className="relative h-40 w-full overflow-hidden rounded-t-xl">
          <Image
            src={item.imageUrl}
            alt={item.translatedName}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, 33vw"
          />
        </div>
        <div className="p-4">
          <div className="text-xs uppercase tracking-wide text-emerald-600">
            {item.originalName}
          </div>
          <div className="mt-1 text-base font-semibold text-zinc-900">
            {item.translatedName}
          </div>
          <div className="mt-1 line-clamp-2 text-sm text-zinc-600">
            {item.description}
          </div>
          {item.allergens?.length ? (
            <div className="mt-2 flex flex-wrap gap-1">
              {item.allergens.map((a) => (
                <span
                  key={a}
                  className="rounded-full bg-rose-50 px-2 py-0.5 text-[10px] font-medium text-rose-700 ring-1 ring-rose-200"
                >
                  {a}
                </span>
              ))}
            </div>
          ) : null}
        </div>
      </button>

      <Modal open={open} onClose={() => setOpen(false)} title={item.translatedName}>
        <div className="space-y-3 text-sm text-zinc-700">
          <div className="relative h-40 w-full overflow-hidden rounded-lg">
            <Image src={item.imageUrl} alt={item.translatedName} fill className="object-cover" />
          </div>
          <div>
            <div className="text-xs font-medium uppercase tracking-wide text-zinc-500">
              Original
            </div>
            <div className="text-zinc-900">{item.originalName}</div>
          </div>
          <div>
            <div className="text-xs font-medium uppercase tracking-wide text-zinc-500">
              Description
            </div>
            <p>{item.description}</p>
          </div>
          {item.origin ? (
            <div>
              <div className="text-xs font-medium uppercase tracking-wide text-zinc-500">
                Origin
              </div>
              <p>{item.origin}</p>
            </div>
          ) : null}
          {item.preparation ? (
            <div>
              <div className="text-xs font-medium uppercase tracking-wide text-zinc-500">
                Preparation
              </div>
              <p>{item.preparation}</p>
            </div>
          ) : null}
          {item.allergens?.length ? (
            <div>
              <div className="text-xs font-medium uppercase tracking-wide text-zinc-500">
                Allergens
              </div>
              <div className="mt-1 flex flex-wrap gap-1">
                {item.allergens.map((a) => (
                  <span
                    key={a}
                    className="rounded-full bg-rose-50 px-2 py-0.5 text-[10px] font-medium text-rose-700 ring-1 ring-rose-200"
                  >
                    {a}
                  </span>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </Modal>
    </div>
  );
}
