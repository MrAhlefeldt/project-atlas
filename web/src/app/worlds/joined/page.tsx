
import Link from "next/link";

export default function JoinedWorldsPage() {
  return (
    <main className="section-page">
      <Link href="/">← Back to dashboard</Link>

      <h1>Joined Worlds</h1>

      <p>Explore worlds shared with you.</p>

      <p>
        Development preview: accounts and world
        membership are not yet implemented.
      </p>
    </main>
  );
}
