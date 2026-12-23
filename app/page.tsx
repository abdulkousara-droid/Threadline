import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="text-3xl font-bold">Threadline</h1>
      <p className="mt-3 text-lg">
        See where your clothing materials come from and where their estimated
        impact is highest.
      </p>
      <p className="mt-2 text-sm opacity-70">
        In development. All data shown is demo data.
      </p>
      <Link
        href="/import"
        className="mt-6 inline-block rounded border px-4 py-2 font-medium"
      >
        Import purchases
      </Link>
    </main>
  );
}
