export default function SalonNotFound() {
  return (
    <main style={{ minHeight: "100dvh", display: "grid", placeContent: "center", gap: 12, padding: 24, fontFamily: "system-ui, sans-serif", color: "#1b1b1c" }}>
      <meta name="robots" content="noindex" />
      <h1 style={{ fontSize: 28, margin: 0 }}>Bu sayfa yayında değil</h1>
      <p style={{ margin: 0 }}>Adresi kontrol edin ya da salonu arayın.</p>
      <p lang="en" style={{ margin: 0, color: "#5c5c60" }}>This page isn’t live. Check the address or call the salon.</p>
    </main>
  );
}
