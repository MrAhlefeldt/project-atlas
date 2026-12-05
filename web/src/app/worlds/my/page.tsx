
import Link from "next/link";

export default function MyWorldsPage() {
  return (
    <main className="section-page">
      <Link href="/">← Back to dashboard</Link>

      <h1>My Worlds</h1>

      <p>Create and manage your own worlds.</p>

      <p>
        Development preview: world creation and
        persistent storage are not yet implemented.
      </p>
    </main>
  );
}
