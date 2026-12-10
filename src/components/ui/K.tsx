import { kashida, type KashidaOptions } from "@/lib/kashida";

/** Renders text with kashida for sighted readers, plain text for screen readers. */
export function K({ children, ...opts }: { children: string } & KashidaOptions) {
  return (
    <>
      <span aria-hidden="true">{kashida(children, opts)}</span>
      <span className="sr-only">{children}</span>
    </>
  );
}
