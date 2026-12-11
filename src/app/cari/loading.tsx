import { CariLoadingSkeleton } from "@/components/search/ResultStates";
import { Footer } from "@/components/Footer";

export default function CariLoading() {
  return (
    <div className="min-h-full flex flex-col">
      <div className="flex-1">
        <CariLoadingSkeleton />
      </div>
      <Footer />
    </div>
  );
}
