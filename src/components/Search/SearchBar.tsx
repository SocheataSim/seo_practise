
'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useTransition } from 'react';

export default function SearchBar() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function handleSearch(term: string) {
    const params = new URLSearchParams(searchParams);
    params.set('limit', '1'); // Reset pagination on new search ,// limit=1
    if (term) {
      //           key     value
      params.set('query', term);
    } else {
      params.delete('query'); // key
    }

    // startTransition(() => {
    //   replace(`${pathname}?${params.toString()}`);
    // });
  }

  return (
    <div className="relative">
      <input
        type="search"
        placeholder="Filter records..."
        defaultValue={searchParams.get('q')?.toString()}
        onChange={(e) => handleSearch(e.target.value)}
        className="w-full border rounded-lg px-4 py-2"
      />
     
        {/* demo router */}
        <button onClick={() => router.forward()}
          className='border-1 rounded '>Next Page</button>
    </div>
  );
}