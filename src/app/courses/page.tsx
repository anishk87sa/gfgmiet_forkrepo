import { Catalog, type CatalogFilters } from "@/components/learning/catalog";
export const metadata = { title: "Free courses & resources" };
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<CatalogFilters>;
}) {
  return <Catalog filters={await searchParams} />;
}
