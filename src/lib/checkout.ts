import { supabaseConfig } from "@/lib/site";

/**
 * Starts a Stripe Checkout session through Just Fight's existing Supabase
 * `create-checkout` function and returns the Stripe-hosted checkout URL.
 * Works in the browser and on the server.
 */
export async function createSupabaseCheckout(priceId: string, mode: "subscription" | "payment") {
  const response = await fetch(`${supabaseConfig.url}/functions/v1/${supabaseConfig.checkoutFunction}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: supabaseConfig.anonKey,
      Authorization: `Bearer ${supabaseConfig.anonKey}`,
    },
    body: JSON.stringify({ priceId, mode }),
  });
  const data = (await response.json().catch(() => null)) as { url?: string; error?: string } | null;
  if (response.ok && data?.url) return data.url;
  throw new Error(data?.error || "Checkout failed.");
}
