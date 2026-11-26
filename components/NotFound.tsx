import Link from "next/link";
import { Home } from "lucide-react";
import Logo from "@/components/Logo";

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-page px-6 text-center">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/4 h-96 w-96 -translate-x-1/2 rounded-full bg-[var(--brand)]/15 blur-[120px]" />
      </div>

      <div className="relative z-10">
        <Logo className="justify-center" />
        <p className="gradient-text mt-10 font-heading text-7xl font-extrabold sm:text-8xl">404</p>
        <h1 className="mt-4 font-heading text-2xl font-bold text-ink sm:text-3xl">
          Cette page n&apos;existe pas.
        </h1>
        <p className="mx-auto mt-3 max-w-md text-muted-ink">
          Retournez à l&apos;accueil pour continuer votre visite.
        </p>
        <Link href="/" className="btn btn-brand mt-8">
          <Home size={18} />
          Retour à l&apos;accueil
        </Link>
      </div>
    </div>
  );
}
