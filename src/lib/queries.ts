import { queryOptions } from "@tanstack/react-query";
import { listPrograms } from "./site.functions";

export const programsQuery = queryOptions({
  queryKey: ["support-programs"],
  queryFn: () => listPrograms(),
  staleTime: 1000 * 60 * 30,
});
