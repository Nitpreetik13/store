import { Duration } from "@/types";

const URL = `${process.env.NEXT_PUBLIC_API_URL}/durations`;

const getDurations = async (): Promise<Duration[]> => {
  const res = await fetch(URL);
  const durations: Duration[] = await res.json();

  return durations.sort((a, b) => a.name.localeCompare(b.name));
};

export default getDurations;

