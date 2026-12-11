import Link from "next/link";

type FooterProps = {
  withBorder?: boolean;
};

export function Footer({ withBorder = true }: FooterProps) {
  return (
    <footer
      className={[
        "w-full py-6 mt-auto",
        withBorder ? "border-t border-border" : "",
      ].join(" ")}
    >
      <div className="max-w-[1120px] mx-auto px-4 sm:px-6 flex justify-center">
        <Link
          href="/privasi"
          className="text-[13px] leading-[18px] text-muted-foreground hover:text-primary hover:underline underline-offset-4 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring rounded-[4px]"
        >
          Kebijakan privasi
        </Link>
      </div>
    </footer>
  );
}
