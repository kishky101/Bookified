import Image from "next/image";
import Link from "next/link";
import { Plus } from "lucide-react";

const steps = [
  { title: "Upload PDF", description: "Add your book file" },
  { title: "AI Processing", description: "We analyze the content" },
  { title: "Voice Chat", description: "Discuss with AI" },
];

function LibraryCopy() {
  return (
    <div className="library-copy">
      <h1 id="library-title">Your Library</h1>
      <p>
        Convert your books into interactive AI conversations.
        <br className="library-description-break" />
        Listen, learn, and discuss your favorite reads.
      </p>
      <Link className="library-add-button" href="/book/new">
        <Plus aria-hidden="true" size={19} strokeWidth={2} />
        <span>Add new book</span>
      </Link>
    </div>
  );
}

function LibraryArtwork() {
  return (
    <div className="library-art">
      <Image
        src="/assets/hero-illustration.png"
        alt="Vintage books, an open book, a globe, and a reading lamp"
        fill
        sizes="(max-width: 520px) 90vw, (max-width: 760px) 45vw, 320px"
        preload
      />
    </div>
  );
}

function LibrarySteps() {
  return (
    <ol className="library-steps" aria-label="How it works">
      {steps.map(({ title, description }, index) => (
        <li className="library-step" key={title}>
          <span className="library-step-number" aria-hidden="true">
            {index + 1}
          </span>
          <div>
            <h2>{title}</h2>
            <p>{description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function LibraryHero() {
  return (
    <section className="library-hero mb-10 md:mb-16" aria-labelledby="library-title">
      <LibraryCopy />
      <LibraryArtwork />
      <LibrarySteps />
    </section>
  );
}