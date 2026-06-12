import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="relative min-h-screen bg-background text-on-surface flex items-center justify-center px-6">
      <div className="bg-noise" aria-hidden="true" />
      <div className="text-center relative z-10">
        <div className="text-8xl md:text-[12rem] font-bold text-primary/10 leading-none mb-4">
          404
        </div>
        <h1 className="text-2xl md:text-4xl font-bold text-on-surface mb-4">
          Project Not Found
        </h1>
        <p className="text-on-surface-variant text-lg mb-8 max-w-md mx-auto">
          The project you&apos;re looking for doesn&apos;t exist or has been removed.
        </p>
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 bg-primary-container text-on-primary-container px-6 py-3 rounded text-sm uppercase tracking-wider font-semibold hover:bg-primary transition-colors"
        >
          <ArrowLeft size={16} />
          Back to Projects
        </Link>
      </div>
    </div>
  );
}
