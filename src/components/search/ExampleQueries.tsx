import Link from "next/link";
import { HOME_EXAMPLE_QUERIES } from "./constants";

type ExampleQueriesProps = {
  queries?: readonly string[];
  title?: string;
};

export function ExampleQueries({
  queries = HOME_EXAMPLE_QUERIES,
  title = "Contoh kebutuhan",
}: ExampleQueriesProps) {
  return (
    <section aria-label={title} className="w-full">
      <h2 className="text-[14px] leading-[20px] font-medium text-muted-foreground mb-3">
        {title}
      </h2>
      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5">
        {queries.map((q) => (
          <li key={q}>
            <Link
              href={`/cari?q=${encodeURIComponent(q)}`}
              className="inline-block text-[15px] leading-[22px] text-muted-foreground hover:text-primary hover:underline underline-offset-4 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring rounded-[3px]"
            >
              {q}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
