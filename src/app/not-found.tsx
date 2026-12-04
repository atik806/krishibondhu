import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center bg-cream p-6 text-center">
      <div>
        <p lang="bn" className="text-5xl font-bold text-forest-700">৪০৪</p>
        <h1 className="mt-2 text-xl font-bold text-forest-900">Page not found · পাতাটি পাওয়া যায়নি</h1>
        <Link href="/" className="mt-6 inline-flex min-h-12 items-center rounded-xl bg-forest-700 px-5 font-semibold text-white">
          Back to KrishiBondhu
        </Link>
      </div>
    </main>
  );
}
