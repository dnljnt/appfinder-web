import Link from "next/link";
import { Footer } from "@/components/Footer";

export default function PrivasiPage() {
  return (
    <div className="min-h-full flex flex-col">
      <header className="w-full max-w-[720px] mx-auto px-4 sm:px-6 pt-8 pb-4">
        <Link
          href="/"
          className="inline-block text-[16px] leading-[24px] font-semibold tracking-[-0.02em] text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring rounded-[3px]"
        >
          AppFinder
        </Link>
      </header>

      <main className="flex-1 w-full max-w-[720px] mx-auto px-4 sm:px-6 pt-8 pb-16">
        <h1 className="text-[24px] leading-[30px] font-semibold tracking-[-0.02em] text-foreground mb-6">
          Kebijakan privasi
        </h1>

        <div className="flex flex-col gap-6 text-[15px] leading-[24px] text-foreground max-w-[65ch]">
          <section className="flex flex-col gap-2">
            <h2 className="text-[17px] leading-[24px] font-semibold text-foreground">
              Data yang dikumpulkan
            </h2>
            <p className="text-muted-foreground">
              TODO: Isi dari pemilik produk mengenai apakah kata kunci pencarian
              atau log akses disimpan, serta tujuan penggunaannya.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="text-[17px] leading-[24px] font-semibold text-foreground">
              Cookie dan pelacakan
            </h2>
            <p className="text-muted-foreground">
              TODO: Isi dari pemilik produk mengenai penggunaan cookie, sesi,
              atau analitik pada layanan ini.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="text-[17px] leading-[24px] font-semibold text-foreground">
              Tautan ke toko aplikasi
            </h2>
            <p className="text-muted-foreground">
              TODO: Isi dari pemilik produk mengenai pengalihan pengguna ke
              Google Play Store dan Apple App Store beserta kebijakan privasi
              masing-masing pihak ketiga.
            </p>
          </section>

          <section className="flex flex-col gap-2">
            <h2 className="text-[17px] leading-[24px] font-semibold text-foreground">
              Kontak
            </h2>
            <p className="text-muted-foreground">
              TODO: Tambahkan alamat email atau kontak resmi pengelola AppFinder.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
