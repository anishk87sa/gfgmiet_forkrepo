import { Catalog, type CatalogFilters } from "@/components/learning/catalog";
export const metadata = { title: "Free resources" };
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<CatalogFilters>;
}) {
  return <Catalog base="/resources" filters={await searchParams} />;
}
