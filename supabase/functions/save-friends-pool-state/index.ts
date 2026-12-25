import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "https://arebekay.github.io",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Vary": "Origin",
};

function response(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

function constantTimeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function sha256Hex(value: string) {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }
  if (req.method !== "POST") {
    return response({ error: "Method not allowed" }, 405);
  }
  const origin = req.headers.get("origin");
  if (origin && origin !== "https://arebekay.github.io") {
    return response({ error: "Origin not allowed" }, 403);
  }

  try {
    const body = await req.json();
    const adminPin = typeof body.admin_pin === "string" ? body.admin_pin : "";
    const action = body.action ?? "save";

    if (adminPin.length < 12 || adminPin.length > 128) {
      return response({ error: "Incorrect administrator PIN" }, 401);
    }

    const url = Deno.env.get("SUPABASE_URL");
    const secretKeysRaw = Deno.env.get("SUPABASE_SECRET_KEYS");
    if (!url || !secretKeysRaw) {
      return response({ error: "Server database credentials are not configured" }, 500);
    }
    const secretKeys = JSON.parse(secretKeysRaw);
    const secretKey = secretKeys.default;
    if (!secretKey) {
      return response({ error: "Server database credentials are not configured" }, 500);
    }

    const admin = createClient(url, secretKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const { data: adminRow, error: adminError } = await admin
      .from("friends_pool_admin")
      .select("pin_hash")
      .eq("id", 1)
      .single();
    if (adminError || !adminRow?.pin_hash) {
      return response({ error: "Administrator credentials are not configured" }, 500);
    }

    const candidate = await sha256Hex(adminPin + "ken-st-b-bowl-pool-admin-v1");
    if (!constantTimeEqual(candidate, adminRow.pin_hash)) {
      return response({ error: "Incorrect administrator PIN" }, 401);
    }

    if (action === "verify") {
      return response({ ok: true });
    }
    if (action !== "save") {
      return response({ error: "Unknown action" }, 400);
    }

    const results = body.results;
    const actualTiebreaker = body.actual_tiebreaker ?? null;
    const winnerCode = body.championship_winner_code ?? null;

    if (!results || typeof results !== "object" || Array.isArray(results)) {
      return response({ error: "Results must be an object" }, 400);
    }
    if (actualTiebreaker !== null &&
        (!Number.isInteger(actualTiebreaker) || actualTiebreaker < 0)) {
      return response({ error: "Championship total must be a non-negative integer" }, 400);
    }
    if (winnerCode !== null && !["W", "I", "G", "N"].includes(winnerCode)) {
      return response({ error: "Unknown championship winner code" }, 400);
    }

    const { error: updateError } = await admin
      .from("friends_pool_state")
      .update({
        results,
        actual_tiebreaker: actualTiebreaker,
        championship_winner_code: winnerCode,
        updated_at: new Date().toISOString(),
      })
      .eq("id", 1);

    if (updateError) {
      return response({ error: "Could not save shared pool results" }, 500);
    }
    return response({ ok: true });
  } catch {
    return response({ error: "Invalid request" }, 400);
  }
});
