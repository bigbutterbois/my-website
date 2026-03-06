export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-6">
      <h1 className="text-3xl font-semibold tracking-tight text-black mb-16">
        Mike Pulsipher
      </h1>
      <nav className="flex flex-col items-center gap-5">
        {[
          { label: "Blog", href: "/blog" },
          { label: "Art", href: "/art" },
          { label: "Tools", href: "/tools" },
        ].map(({ label, href }) => (
          <a
            key={label}
            href={href}
            className="text-lg text-black hover:opacity-50 transition-opacity"
          >
            {label}
          </a>
        ))}
      </nav>
    </main>
  );
}
