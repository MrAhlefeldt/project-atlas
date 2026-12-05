
import Link from "next/link";

export default function BrowseWorldsPage() {
  return (
    <main className="section-page">
      <Link href="/">← Back to dashboard</Link>

      <h1>Browse Worlds</h1>

      <p>Discover worlds created by others.</p>

      <p>
        Development preview: public world discovery
        is not yet implemented.
      </p>
    </main>
  );
}
