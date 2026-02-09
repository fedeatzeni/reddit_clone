"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useMemo } from "react";

function debounce<T>(callback: (value: T) => void, delay: number) {
  let timer: ReturnType<typeof setTimeout>;
  return (value: T) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      callback(value);
    }, delay);
  };
}

export default function SearchBar() {
  const searchParams = useSearchParams();

  const { push } = useRouter();

  const debouncedSearch = useMemo(() => {
    return debounce((term: string) => {
      const params = new URLSearchParams(searchParams);
      if (term) {
        params.set("q", term);
        push(`/posts?${params.toString()}`);
      } else {
        params.delete("q");
        push("/");
      }
    }, 300);
  }, [searchParams, push]);

  return (
    <div className="flex-1 max-w-xl mx-4">
      <input
        type="text"
        className="w-full bg-gray-50 border border-transparent focus:bg-white focus:border-orange-500 rounded-full px-4 py-1.5 text-sm transition-all outline-none"
        placeholder="Search Reddit..."
        defaultValue={searchParams.get("q")?.toString()}
        onChange={(e) => debouncedSearch(e.target.value)}
      />
    </div>
  );
}
