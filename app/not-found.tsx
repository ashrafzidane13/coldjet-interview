import Link from "next/link";
import { Header } from "../components/header";
import { Footer } from "../components/footer";

export default function NotFound() {
  return (
    <>
      <div className="flex min-h-screen flex-col bg-white text-gray-900">
        <Header />
        <main className="flex flex-1 flex-col items-center justify-center px-6">
          <div className="mx-auto w-full max-w-6xl text-center">
            <h1 className="text-6xl font-bold text-gray-900 sm:text-8xl">
              404
            </h1>
            <h2 className="mt-4 text-2xl font-semibold text-gray-900 sm:text-3xl">
              Page Not Found
            </h2>
            <p className="mt-4 max-w-xl mx-auto text-sm text-gray-600 sm:text-base">
              The page you&apos;re looking for doesn&apos;t exist or has been
              moved. Let&apos;s get you back on track.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-500/40 transition hover:bg-blue-700"
              >
                Go to Homepage
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
