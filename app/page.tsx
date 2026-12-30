import LibraryHero from "@/components/LibraryHero";
import {sampleBooks} from "@/lib/constants";
import BookCard from "@/components/BookCard";


export default function Page() {
  return (
    <main className="library-main">
      <LibraryHero />

        <div className={"library-books-grid"}>
            {sampleBooks.map((book) => (
                <BookCard key={book._id} title={book.title} author={book.author} coverURL={book.coverURL} slug={book.slug} />
            ))}
        </div>
    </main>
  );
}
