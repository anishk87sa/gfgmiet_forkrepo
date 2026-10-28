import { isAuthApiError, isAuthSessionMissingError, type AuthError } from "@supabase/supabase-js";

export class MembershipUnavailableError extends Error {
  constructor() {
    super("Membership service is temporarily unavailable.");
    this.name = "MembershipUnavailableError";
  }
}

export function assertAuthServiceAvailable(error: AuthError | null) {
  if (error && !isAuthSessionMissingError(error) &&
      !(isAuthApiError(error) && [400, 401, 403].includes(error.status))) {
    throw new MembershipUnavailableError();
  }
}
