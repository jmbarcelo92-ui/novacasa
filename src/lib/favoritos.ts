"use client";
import { useSyncExternalStore } from "react";

// Favoritos ficam no navegador do visitante (localStorage). Na versão com CRM,
// o visitante identificado também terá a lista salva no banco.
const KEY = "novacasa:favoritos";
const listeners = new Set<() => void>();
let cache: string[] | null = null;

function read(): string[] {
  if (cache) return cache;
  try {
    cache = JSON.parse(localStorage.getItem(KEY) ?? "[]");
  } catch {
    cache = [];
  }
  return cache!;
}

function write(refs: string[]) {
  cache = refs;
  try {
    localStorage.setItem(KEY, JSON.stringify(refs));
  } catch {}
  listeners.forEach((l) => l());
}

const EMPTY: string[] = [];

export function useFavoritos() {
  const refs = useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    read,
    () => EMPTY,
  );
  return {
    refs,
    has: (ref: string) => refs.includes(ref),
    toggle: (ref: string) => write(refs.includes(ref) ? refs.filter((r) => r !== ref) : [...refs, ref]),
    clear: () => write([]),
  };
}
