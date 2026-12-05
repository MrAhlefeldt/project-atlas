
import Link from "next/link";
import styles from "./page.module.css";

const worldSections = [
  {
    title: "My Worlds",
    description: "Create and manage your own worlds.",
    href: "/worlds/my",
  },
  {
    title: "Joined Worlds",
    description: "Explore worlds shared with you.",
    href: "/worlds/joined",
  },
  {
    title: "Browse Worlds",
    description: "Discover worlds created by others.",
    href: "/worlds/browse",
  },
];

export default function Home() {
  return (
    <main className={styles.dashboard}>
      <header className={styles.header}>
        <span className={styles.brand}>Project Atlas</span>
        <span className={styles.preview}>Development preview</span>
      </header>

      <section className={styles.intro}>
        <p className={styles.eyebrow}>Your worlds. Your stories.</p>
        <h1>Welcome to Project Atlas</h1>
        <p>Create, explore and share extraordinary worlds.</p>
      </section>

      <nav aria-label="World navigation">
        <ul className={styles.cards}>
          {worldSections.map((section) => (
            <li key={section.href}>
              <Link
                href={section.href}
                className={styles.card}
              >
                <h2>{section.title}</h2>
                <p>{section.description}</p>
                <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <footer className={styles.notice}>
        Application preview — accounts and persistent
        world data are not yet implemented.
      </footer>
    </main>
  );
}
