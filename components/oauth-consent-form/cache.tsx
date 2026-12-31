import { isAuthSessionMissingError } from "@supabase/supabase-js";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { OAuthAuthorizationDetails } from "@supabase/supabase-js";

export type AuthorizationDetailsProps = {
  details: Promise<OAuthAuthorizationDetails>;
};

export async function getAuthorizationDetails(
  authorizationIdParam: Promise<string>,
) {
  const authorizationId = await authorizationIdParam;

  const mock = {
    authorization_id: authorizationId,
    redirect_uri: "localhost:3000",
    client: {
      name: "Mock",
      id: "1",
      uri: "localhost",
      logo_uri: "localhost",
    },
    user: { email: "mock@user.com", id: "2" },
    scope: "the scope",
  } satisfies OAuthAuthorizationDetails;

  if (mock) {
    await new Promise((resolve) => setTimeout(resolve, 2000));
    return mock;
  }

  const supabase = await createClient();
  const { data, error } =
    await supabase.auth.oauth.getAuthorizationDetails(authorizationId);

  if (error) {
    if (isAuthSessionMissingError(error)) {
      redirect(
        withSearchParams("/auth/login", {
          next: getConsentUrl(authorizationId),
        }),
      );
    }

    throw error;
  }

  if (!("authorization_id" in data)) {
    redirect(data.redirect_url);
  }

  return data;
}

function getConsentUrl(authorization_id: string) {
  return withSearchParams("/oauth/consent", { authorization_id });
}

const withSearchParams = (path: string, params: Record<string, string>) => {
  const searchParams = new URLSearchParams(Object.entries(params));
  const queryString = searchParams.toString();
  return `${path}?${queryString}`;
};
