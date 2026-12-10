import SearchBar from "@/components/Search/SearchBar";
import { Suspense } from "react";

export default function SearchPage() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <SearchBar/>
    </Suspense>
  );
}