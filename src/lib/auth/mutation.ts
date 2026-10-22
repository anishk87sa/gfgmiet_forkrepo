import { siteUrl } from "@/lib/config";
import { validMutationOrigin } from "./policy";
export function requireOrigin(request: Request) {
  if (!validMutationOrigin(request.headers.get("origin"), siteUrl()))
    throw new Error(
      "This request could not be verified. Reload the page and try again.",
    );
}
