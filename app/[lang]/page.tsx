/** Placeholder — the real Home is built in Phase 3. */
export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return (
    <main style={{ padding: "var(--space-120) var(--gutter)", maxWidth: "var(--container-max)", margin: "0 auto" }}>
      <p className="overline">Sandeep Real Estate · {lang}</p>
      <h1>Tokens render.</h1>
    </main>
  );
}
