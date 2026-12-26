import { useMemo } from "react";
import { getGetSponsorsQueryKey, useGetSponsors } from "@workspace/api-client-react";

export function useSponsors() {
  const { data, isLoading } = useGetSponsors({
    query: { queryKey: getGetSponsorsQueryKey(), staleTime: 60_000, retry: 1 },
  });

  return useMemo(() => {
    const sponsors = data?.sponsors ?? [];
    const headline = sponsors.filter((s) => s.tier === "headline");
    const featured = sponsors.filter((s) => s.tier === "featured" || s.tier === "quarterly");
    const strip = [...headline, ...featured];
    return {
      overview: data,
      isLoading,
      strip,
      gridFirst: strip[0],
      gridSecond: strip[1],
      forCategory: (slug: string) => sponsors.find((s) => s.tier === "category" && s.categorySlug === slug),
    };
  }, [data, isLoading]);
}
