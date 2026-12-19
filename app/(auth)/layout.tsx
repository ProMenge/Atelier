import Link from "next/link";

// Sign-in and two-step pages: no site navigation, one narrow column.
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-[calc(100dvh-40px)] flex-col px-page">
      <header className="flex min-h-18 items-center">
        <Link href="/" className="text-ui font-medium no-underline">
          Corbel &amp; Ash
        </Link>
      </header>
      <main id="main" className="mx-auto flex w-full max-w-[440px] flex-1 flex-col justify-center py-16">
        {children}
      </main>
    </div>
  );
}
