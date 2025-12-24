// import Container from "@/components/ui/container";
// import Link from "next/link";
// import { MainNav } from "@/components";
// import getCategories from "@/actions/get-categories";
// import NavbarActions from "./navbar-actions";

// export const revalidate = 0;

// const Navbar = async () => {
//     const categories = await getCategories();

//     return (
//         <div className="border-b">
//             <Container>
//                 <div className="relative flex items-center h-16 px-4 sm:px-6 lg:px-8">
//                     <Link href="/" className="flex ml-4 lg:ml-0 gap-x-2">
//                         <p className="text-xl font-bold">Little Monsters</p>
//                     </Link>
//                     <MainNav data={categories || []} />
//                     <NavbarActions />
//                 </div>
//             </Container>
//         </div>
//     )
// }
// export default Navbar;

import Container from "@/components/ui/container";
import Link from "next/link";
import Image from "next/image";

import { MainNav } from "@/components";
import getCategories from "@/actions/get-categories";
import NavbarActions from "./navbar-actions";

export const revalidate = 0;

const TRAVEL_KITS_CATEGORY_ID = "e85f3e13-1a1a-417f-b735-c439c4330534";

const Navbar = async () => {
  const categories = await getCategories();

  return (
    <div className="border-b border-[var(--lm-primary-soft)] bg-white/90 backdrop-blur-xl sticky top-0 z-50">
      <Container>
        <div className="relative flex h-16 items-center justify-between gap-6">
          {/* Logo → Travel Kits */}
          <Link
            href={`/category/${TRAVEL_KITS_CATEGORY_ID}`}
            className="flex items-center gap-3 group"
          >
            <div className="relative h-12 w-32 md:h-14 md:w-40">
              <Image
                src="/Logo.jpg"
                alt="Little Monsters"
                fill
                priority
                className="object-contain drop-shadow-sm transition-transform duration-200 group-hover:scale-105 group-hover:-translate-y-0.5"
              />
            </div>
          </Link>

          {/* Dynamic categories from admin */}
          <div className="flex-1 hidden md:flex">
            <MainNav data={categories} />
          </div>

          <NavbarActions />
        </div>
      </Container>
    </div>
  );
};

export default Navbar;
