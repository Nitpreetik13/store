import Container from "@/components/ui/container";
import Billboard from "@/components/billboard";
import getBillboard from "@/actions/get-billboard";
import getProducts from "@/actions/get-products";
import ProductList from "@/components/product-list";

export const revalidate = 0;
import { redirect } from "next/navigation";



// const HomePage = async () => {
//     const billboard = await getBillboard('1ed54d58-f16f-420e-8750-9c9cccdeedb3');
//     const products = await getProducts({ isFeatured: true })
//     return (
//         <Container>
//             <div className="pb-10 space-y-10">
//                 <Billboard data={billboard} />
//                 <div className="flex flex-col px-4 gap-y-8 sm:px-6 lg:px-8">
//                     <ProductList title="Featured Products" items={products} />
//                 </div>
//             </div>
//         </Container>
//     )
// }

// export default HomePage;

// import { redirect } from "next/navigation";

export default function HomePage() {
  // CHANGE "travel-kits" to your actual Travel Kits categoryId from admin
  redirect("/category/e85f3e13-1a1a-417f-b735-c439c4330534");
}
