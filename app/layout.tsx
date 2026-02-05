import "./globals.css";
import ThemeToggle from "./components/ThemeToggle";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                try {
                  const theme = localStorage.getItem('theme');
                  if (theme === 'dark') {
                    document.documentElement.classList.add('dark');
                  }
                } catch (_) {}
              })();
            `,
          }}
        />
      </head>

      <body className="bg-zinc-50 text-zinc-900 dark:bg-black dark:text-zinc-100">
        <header className="border-b border-zinc-200 dark:border-zinc-800">
          <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            <a href="/" className="font-semibold">
              Public API Hub
            </a>
            <div className="flex gap-6 text-sm">
              <a href="/apis">APIs</a>
              <a href="/about">About</a>
              <ThemeToggle />
            </div>
          </nav>
        </header>

        <main className="mx-auto max-w-6xl px-6 py-10">
          {children}
        </main>

        <footer className="border-t border-zinc-200 px-6 py-6 text-center text-sm opacity-60 dark:border-zinc-800">
          Designed and Build by Priyadharshini R
        </footer>
      </body>
    </html>
  );
}
