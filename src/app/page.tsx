const CANONICAL_SITE = "https://firnazluztian.vercel.app";

export default function Home() {
  return (
    <>
      <meta httpEquiv="refresh" content={`0;url=${CANONICAL_SITE}`} />
      <script
        dangerouslySetInnerHTML={{
          __html: `location.replace(${JSON.stringify(CANONICAL_SITE)});`,
        }}
      />
      <main
        style={{
          minHeight: "100vh",
          display: "grid",
          placeItems: "center",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <p>
          Opening the portfolio at{" "}
          <a href={CANONICAL_SITE}>firnazluztian.vercel.app</a>.
        </p>
      </main>
    </>
  );
}
