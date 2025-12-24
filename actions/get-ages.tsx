import { Age } from "@/types";

const URL = `${process.env.NEXT_PUBLIC_API_URL}/ages`;

const getAges = async (): Promise<Age[]> => {
  const res = await fetch(URL);
  const ages: Age[] = await res.json();

  return ages.sort((a, b) => a.name.localeCompare(b.name));
};

export default getAges;

