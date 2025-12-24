// "use client";

// import Button from '@/components/ui/button';
// import { cn } from '@/lib/utils';
// import { Color, Size } from '@/types';
// import qs from 'query-string'
// import { useRouter, useSearchParams } from 'next/navigation';

// interface FilterProps {
//     data: (Size | Color) [];
//     name: string;
//     valueKey: string;
// }

// const Filter: React.FC<FilterProps> = ({ data, name, valueKey }) => {
//     const searchParams = useSearchParams();
//     const router = useRouter();
//     const selectedValue = searchParams.get(valueKey);

//     const onClick = (id: string) => {
//         const current = qs.parse(searchParams.toString());
//         const query = { ...current, [valueKey]: id }

//         if(current[valueKey] === id) {
//             query[valueKey] = null;
//         }

//         const url = qs.stringifyUrl({
//             url: window.location.href,
//             query
//         }, { skipNull: true })

//         router.push(url);
//     }
//     return (
//         <div className='mb-8'>
//             <h3 className='text-lg font-semibold'>{name}</h3>
//             <hr className='my-4' />
//             <div className='flex flex-wrap gap-2'>
//                 {data.map(filter => (
//                     <div key={filter.id} className='flex items-center'>
//                         <Button className={cn("rounded-md text-sm text-gray-800 p-2 bg-white border border-gray-300", selectedValue === filter.id && "bg-black text-white")}
//                         onClick={() => onClick(filter.id)}>
//                             {filter.name}
//                         </Button>
//                     </div>
//                 ))}
//             </div>
//         </div>
//     )
// }

// export default Filter;

"use client";

import Button from '@/components/ui/button';
import { cn } from '@/lib/utils';
import qs from 'query-string'
import { useRouter, useSearchParams } from 'next/navigation';

interface FilterOption {
  id: string;
  name: string;
}

interface FilterProps {
  data: FilterOption[];
  name: string;
  valueKey: string;
}

const Filter: React.FC<FilterProps> = ({ data, name, valueKey }) => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const selectedValue = searchParams.get(valueKey);

  const onClick = (id: string) => {
    const current = qs.parse(searchParams.toString());
    const query = { ...current, [valueKey]: id };

    if (current[valueKey] === id) {
      query[valueKey] = null;
    }

    const url = qs.stringifyUrl({
      url: window.location.href,
      query
    }, { skipNull: true })

    router.push(url);
  }

  return (
    <div className="flex items-center gap-2 mb-6 flex-wrap">
      <span className="font-bold text-sm uppercase tracking-wider text-[var(--lm-text)] bg-[var(--lm-primary-soft)] px-4 py-2 rounded-full border border-[var(--lm-primary)] shadow-sm">
        {name}:
      </span>
      {data.map((filter) => (
        <Button
          key={filter.id}
          onClick={() => onClick(filter.id)}
          size="sm"
          variant={selectedValue === filter.id ? "default" : "outline"}
          className={cn(
            "h-11 px-6 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-200",
            selectedValue === filter.id && "shadow-xl ring-2 ring-white/50 scale-105"
          )}
        >
          {filter.name}
        </Button>
      ))}
    </div>
  );
}

export default Filter;
