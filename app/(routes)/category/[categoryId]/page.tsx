// import getCategory from "@/actions/get-category";
// import getColors from "@/actions/get-colors";
// import getProducts from "@/actions/get-products";
// import getSizes from "@/actions/get-sizes";
// import Billboard from "@/components/billboard";
// import Container from "@/components/ui/container";
// import Filter from "./components/filter";
// import NoResults from "@/components/ui/no-results";
// import ProductCard from "@/components/ui/product-card";
// import MobileFilters from "./components/mobile-filters";

// export const revalidate = 0;


// type Params = Promise<{ categoryId: string }>
// type SearchParams = Promise<{ colorId: string, sizeId: string }>

// const CategoryPage = async ({ params, searchParams }: { params: Params, searchParams: SearchParams }) => {
//     const { categoryId } = await params;
//     const { colorId, sizeId } = await searchParams;
//     const products = await getProducts({ categoryId: categoryId, colorId: colorId, sizeId: sizeId })
//     const sizes = await getSizes();
//     const colors = await getColors();
//     const category = await getCategory(categoryId)
//     console.log(category);
//     return ( 
//         <div className="bg-white">
//             <Container>
//                 <Billboard data={category?.billboard} />
//                 <div className="px-4 pb-24 sm:px-6 lg:px-8">
//                     <div className="lg:grid lg:grid-cols-5 lg:gap-x-8">
//                         {/*Add Mobile Filters*/}
//                         <MobileFilters sizes={sizes} colors={colors} />
//                         {/*Add Computer Filters*/}
//                         <div className="hidden lg:block">
//                             <Filter
//                                 valueKey="sizeId"
//                                 name="Sizes"
//                                 data={sizes}
//                             />
//                             <Filter
//                                 valueKey="colorId"
//                                 name="Colors"
//                                 data={colors}
//                             />
//                         </div>
//                         <div className="mt-6 lg:col-span-4 lg:mt-0">
//                             {products?.length === 0 && <NoResults /> }
//                             <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
//                                 {products?.map(item => (
//                                     <ProductCard key={item.id} data={item} />
//                                 ))}
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </Container>
//         </div>
//     );
// }

// export default CategoryPage;

import getCategory from "@/actions/get-category";
import getProducts from "@/actions/get-products";
import getSizes from "@/actions/get-sizes";
import getDurations from "@/actions/get-durations";
import getAges from "@/actions/get-ages";
import getDestinations from "@/actions/get-destinations";
import Image from "next/image";

import Billboard from "@/components/billboard";
import Container from "@/components/ui/container";
import Filter from "./components/filter";
import NoResults from "@/components/ui/no-results";
import ProductCard from "@/components/ui/product-card";
import MobileFilters from "./components/mobile-filters";

export const revalidate = 0;

type Params = Promise<{ categoryId: string }>
type SearchParams = Promise<{
  sizeId?: string;
  durationId?: string;
  ageId?: string;
  destinationId?: string;
}>

const CategoryPage = async ({
  params,
  searchParams
}: {
  params: Params,
  searchParams: SearchParams
}) => {
  const { categoryId } = await params;
  const { sizeId, durationId, ageId, destinationId } = await searchParams;

  const products = await getProducts({
    categoryId,
    sizeId,
    durationId,
    ageId,
    destinationId,
  });
  const sizes = await getSizes();
  const durations = await getDurations();
  const ages = await getAges();
  const destinations = await getDestinations();
  const category = await getCategory(categoryId)

  return (
    <div className="min-h-[calc(100vh-80px)]">
      <Container>
        {/* 🚀 DYNAMIC BILLBOARD HERO */}
        <div className="mb-12 overflow-hidden rounded-3xl bg-gradient-to-r from-[var(--lm-primary)] via-[var(--lm-accent)] to-[var(--lm-primary)] p-8 md:p-12 text-white relative shadow-2xl">
          {/* Animated background blobs */}
          <div className="absolute inset-0">
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-white/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute -bottom-20 -left-20 w-32 h-32 bg-white/30 rounded-full blur-2xl animate-bounce [animation-delay:1s]" />
            <div className="absolute top-10 left-10 w-24 h-24 bg-white/10 rounded-full blur-xl animate-ping" />
          </div>
          
          <div className="relative z-10">
            {/* YOUR ADMIN BILLBOARD - Fullscreen */}
            {category?.billboard && (
              <div className="w-full h-64 md:h-80 mb-8 rounded-2xl overflow-hidden animate-slide-up relative">
                <Image 
                  src={category.billboard.imageUrl} 
                  alt={category.billboard.label}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <h1 className="text-3xl md:text-5xl font-black bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent drop-shadow-2xl">
                    {category.name}
                  </h1>
                  <p className="text-lg md:text-xl opacity-95 mt-2 font-semibold animate-pulse">
                    {category.billboard.label}
                  </p>
                </div>
              </div>
            )}
            
            {/* FALLBACK if no billboard */}
            {!category?.billboard && (
              <div className="max-w-4xl mx-auto text-center py-20">
                <h1 className="text-4xl md:text-6xl font-black mb-6 bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent drop-shadow-2xl animate-float">
                  {category?.name || "Travel Kits"}
                </h1>
                <p className="text-xl md:text-2xl opacity-95 leading-relaxed max-w-2xl mx-auto">
                  Adventure-ready kits for little explorers. 
                  <span className="block font-bold text-2xl md:text-3xl mt-2 animate-pulse">
                    Everything they need for epic journeys!
                  </span>
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col lg:flex-row gap-6 lg:items-center mb-12">
          <MobileFilters
            sizes={sizes}
            durations={durations}
            ages={ages}
            destinations={destinations}
          />
          <div className="flex flex-wrap gap-4 lg:ml-auto">
            <Filter 
              valueKey="sizeId" 
              data={sizes} 
              name="Travel mode"
            />
            <Filter 
              valueKey="durationId" 
              data={durations} 
              name="Duration"
            />
            <Filter 
              valueKey="ageId" 
              data={ages} 
              name="Age"
            />
            <Filter 
              valueKey="destinationId" 
              data={destinations} 
              name="Destination"
            />
          </div>
        </div>

        {/* Products */}
        {products.length === 0 ? (
          <NoResults />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} data={product} />
            ))}
          </div>
        )}
      </Container>
    </div>
  );
}

export default CategoryPage;
