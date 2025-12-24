import { Destination } from "@/types";

const URL = `${process.env.NEXT_PUBLIC_API_URL}/destinations`;

const getDestinations = async (): Promise<Destination[]> => {
  const res = await fetch(URL);
  const destinations: Destination[] = await res.json();

  return destinations.sort((a, b) => a.name.localeCompare(b.name));
};

export default getDestinations;

