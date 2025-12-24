"use client";

import { useState } from "react";
import { Size, Duration, Age, Destination } from "@/types";
import Button from "@/components/ui/button";
import { Plus, X } from "lucide-react";
import { Dialog } from "@headlessui/react";
import IconButton from "@/components/ui/icon-button";
import Filter from "./filter";

interface MobileFiltersProps {
  sizes: Size[];
  durations: Duration[];
  ages: Age[];
  destinations: Destination[];
}

const MobileFilters: React.FC<MobileFiltersProps> = ({
  sizes,
  durations,
  ages,
  destinations,
}) => {
  const [open, setOpen] = useState(true);
  const onOpen = () => setOpen(true);
  const onClose = () => setOpen(false);

  return (
    <>
      <Button className="flex items-center gap-x-2 lg:hidden" onClick={onOpen}>
        Filters
        <Plus size={20} />
      </Button>
      <Dialog open={open} as="div" className="relative z-40 lg:hidden" onClose={onClose}>
        {/* Background */}
        <div className="fixed inset-0 bg-black bg-opacity-25"/>
        {/* Dialog Position */}
        <div className="fixed inset-0 z-40 flex">
          <Dialog.Panel className="relative flex flex-col w-full h-full max-w-xs py-4 pb-6 ml-auto overflow-y-auto bg-white shadow-xl">
            {/* Close Button */}
            <div className="flex items-center justify-end px-4">
              <IconButton icon={<X size={15} onClick={onClose} />} />
            </div>
            {/* Render the filters */}
            <div className="p-4 space-y-4">
              <Filter valueKey="sizeId" name="Travel mode" data={sizes} />
              <Filter valueKey="durationId" name="Duration" data={durations} />
              <Filter valueKey="ageId" name="Age" data={ages} />
              <Filter valueKey="destinationId" name="Destination" data={destinations} />
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </>
  );
}
 
export default MobileFilters;