// "use client";

// import { Product } from "@/types";
// import Image from "next/image";
// import IconButton from "@/components/ui/icon-button";
// import { Expand, ShoppingCart } from "lucide-react";
// import Currency from "@/components/ui/currency";
// import { useRouter } from "next/navigation";
// import PreviewModal from "./../preview-modal";
// import usePreviewModal from "@/hooks/use-preview-modal";
// import { MouseEventHandler } from "react";
// import useCart from "@/hooks/use-cart";

// interface ProductCard {
//   data: Product;
// }

// const ProductCard: React.FC<ProductCard> = ({ data }) => {
//   const cart = useCart();
//   const previewModal = usePreviewModal();
//   const router = useRouter();
//   const handleClick = () => {
//     router.push(`/product/${data?.id}`);
//   };

//   const onPreview: MouseEventHandler<HTMLButtonElement> = (event) => {
//     event.stopPropagation();
//     previewModal.onOpen(data);
//   };

//   const onAddToCart: MouseEventHandler<HTMLButtonElement> = (event) => {
//     event.stopPropagation();
//     cart.addItem(data);
//   };

//   return (
//     <div
//       onClick={handleClick}
//       className="p-3 space-y-4 bg-white border cursor-pointer group rounded-xl"
//     >
//       {/* Images and Actions */}
//       <div className="relative bg-gray-100 aspect-square rounded-xl">
//         <Image
//           fill
//           src={data.images?.[0]?.url}
//           alt="Images"
//           className="object-cover rounded-md aspect-square"
//         />
//         <div className="absolute w-full px-6 transition opacity-0 group-hover:opacity-100 bottom-5">
//           <div className="flex justify-center gap-x-6">
//             <IconButton
//               onClick={onPreview}
//               icon={<Expand size={20} className="text-gray-600" />}
//             />
//             <IconButton
//               onClick={onAddToCart}
//               icon={<ShoppingCart size={20} className="text-gray-600" />}
//             />
//           </div>
//         </div>
//       </div>
//       {/* Description */}
//       <div>
//         <p className="text-lg font-semibold">{data?.name}</p>
//         <p className="text-sm text-gray-500">{data.category.name}</p>
//       </div>
//       {/* Price */}
//       <div className="flex items-center justify-between">
//         <Currency value={data?.price} />
//       </div>
//     </div>
//   );
// };

// export default ProductCard;

"use client";

import { Product } from "@/types";
import Image from "next/image";
import IconButton from "@/components/ui/icon-button";
import { Expand, ShoppingCart } from "lucide-react";
import Currency from "@/components/ui/currency";
import { useRouter } from "next/navigation";
import PreviewModal from "./../preview-modal";
import usePreviewModal from "@/hooks/use-preview-modal";
import { MouseEventHandler } from "react";
import useCart from "@/hooks/use-cart";

interface ProductCardProps {
  data: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ data }) => {
  const cart = useCart();
  const previewModal = usePreviewModal();
  const router = useRouter();

  const handleClick = () => {
    router.push(`/product/${data?.id}`);
  };

  const onPreview: MouseEventHandler<HTMLDivElement> = (event) => {
    event.stopPropagation();
    previewModal.onOpen(data);
  };

  const onAddToCart: MouseEventHandler<HTMLDivElement> = (event) => {
    event.stopPropagation();
    cart.addItem(data);
  };

  return (
    <div 
      onClick={handleClick}
      className="group cursor-pointer rounded-3xl bg-white/95 backdrop-blur-sm border border-[var(--lm-primary-soft)] shadow-lg hover:shadow-2xl hover:border-[var(--lm-primary)] transition-all duration-300 hover:-translate-y-3 hover:scale-[1.02] overflow-hidden h-full flex flex-col"
    >
      {/* Images and Actions */}
      <div className="relative aspect-square bg-gradient-to-br from-[var(--lm-primary-soft)] to-[var(--lm-accent-soft)] p-3">
        <div className="h-full w-full overflow-hidden rounded-2xl bg-white/60 group-hover:bg-white/90 transition-all duration-300">
          <Image
            src={data.images?.[0]?.url}
            alt={data.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>
        
        <IconButton 
          onClick={onPreview as any}
          className="absolute right-3 top-3 h-10 w-10 rounded-full bg-white/95 hover:bg-white shadow-lg backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-200 group-hover:scale-110 border border-white/50"
          icon={<Expand size={20} />}
        />
        
        <IconButton 
          onClick={onAddToCart as any}
          className="absolute right-3 bottom-3 left-3 h-12 rounded-2xl bg-[var(--lm-primary)] hover:bg-[var(--lm-accent)] shadow-xl opacity-0 group-hover:opacity-100 transition-all duration-200 group-hover:scale-110 text-white border-2 border-white/30"
          icon={<ShoppingCart size={20} />}
        />
      </div>

      {/* Description */}
      <div className="p-5 flex flex-col flex-1 justify-between">
        <div>
          <p className="font-bold text-lg leading-6 text-[var(--lm-text)] group-hover:text-[var(--lm-primary)] transition-all duration-200 line-clamp-2 mb-2">
            {data?.name}
          </p>
          <p className="text-sm text-muted-foreground font-medium">
            {data.category?.name}
          </p>
        </div>
        
        {/* Price */}
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-[var(--lm-primary-soft)]">
          <Currency value={data?.price} />
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
