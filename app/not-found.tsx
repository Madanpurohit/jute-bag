import Link from "next/link";
import { ArrowIcon } from "@/components/icons";

export default function NotFound() {
  return (
    <div className="container-edge flex min-h-[60vh] flex-col items-center justify-center py-section text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 text-h2 text-ink">This page wandered off.</h1>
      <p className="mt-4 max-w-md text-lg leading-relaxed text-ink-soft">
        The page you are looking for isn&rsquo;t here. Let&rsquo;s get you back
        to something woven and lovely.
      </p>
      <Link href="/" className="btn-primary mt-8">
        Return home
        <ArrowIcon className="h-4 w-4" />
      </Link>
    </div>
  );
}
