import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "https://arebekay.github.io",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Vary": "Origin",
};
const SCHEDULE = [
  {
    "id": 0,
    "date": "2026-12-15",
    "favorite": "Tulsa",
    "dog": "Kennesaw St"
  },
  {
    "id": 1,
    "date": "2026-12-15",
    "favorite": "North Texas",
    "dog": "Buffalo"
  },
  {
    "id": 2,
    "date": "2026-12-16",
    "favorite": "Fresno St",
    "dog": "Southern Ala"
  },
  {
    "id": 3,
    "date": "2026-12-18",
    "favorite": "UConn",
    "dog": "Florida Atl"
  },
  {
    "id": 4,
    "date": "2026-12-18",
    "favorite": "Alabama",
    "dog": "Cincinnati"
  },
  {
    "id": 5,
    "date": "2026-12-18",
    "favorite": "Indiana",
    "dog": "BYU"
  },
  {
    "id": 6,
    "date": "2026-12-19",
    "favorite": "Tennessee",
    "dog": "Iowa"
  },
  {
    "id": 7,
    "date": "2026-12-19",
    "favorite": "Texas",
    "dog": "Boise St"
  },
  {
    "id": 8,
    "date": "2026-12-19",
    "favorite": "Miami (Fla)",
    "dog": "Texas Tech"
  },
  {
    "id": 9,
    "date": "2026-12-21",
    "favorite": "App St",
    "dog": "Middle Tenn"
  },
  {
    "id": 10,
    "date": "2026-12-21",
    "favorite": "Texas St",
    "dog": "Western Mich"
  },
  {
    "id": 11,
    "date": "2026-12-22",
    "favorite": "Miami (OH)",
    "dog": "Delaware"
  },
  {
    "id": 12,
    "date": "2026-12-22",
    "favorite": "Geo Southern",
    "dog": "Toledo"
  },
  {
    "id": 13,
    "date": "2026-12-22",
    "favorite": "Washington",
    "dog": "Arizona St"
  },
  {
    "id": 14,
    "date": "2026-12-23",
    "favorite": "Louisiana",
    "dog": "Jacksonville St"
  },
  {
    "id": 15,
    "date": "2026-12-23",
    "favorite": "Air Force",
    "dog": "Texas San Ant"
  },
  {
    "id": 16,
    "date": "2026-12-23",
    "favorite": "Oregon St",
    "dog": "Stanford"
  },
  {
    "id": 17,
    "date": "2026-12-23",
    "favorite": "Liberty",
    "dog": "New Mexico"
  },
  {
    "id": 18,
    "date": "2026-12-24",
    "favorite": "Wyoming",
    "dog": "Tulane"
  },
  {
    "id": 19,
    "date": "2026-12-24",
    "favorite": "UNLV",
    "dog": "San Diego St"
  },
  {
    "id": 20,
    "date": "2026-12-26",
    "favorite": "Northwestern",
    "dog": "Virginia"
  },
  {
    "id": 21,
    "date": "2026-12-26",
    "favorite": "Pitt",
    "dog": "James Madison"
  },
  {
    "id": 22,
    "date": "2026-12-26",
    "favorite": "North Car",
    "dog": "Illinois"
  },
  {
    "id": 23,
    "date": "2026-12-26",
    "favorite": "Central Mich",
    "dog": "Marshall"
  },
  {
    "id": 24,
    "date": "2026-12-26",
    "favorite": "Minnesota",
    "dog": "Central Fla"
  },
  {
    "id": 25,
    "date": "2026-12-28",
    "favorite": "Virginia Tech",
    "dog": "Army"
  },
  {
    "id": 26,
    "date": "2026-12-28",
    "favorite": "Arizona",
    "dog": "Duke"
  },
  {
    "id": 27,
    "date": "2026-12-29",
    "favorite": "South Car",
    "dog": "East Car"
  },
  {
    "id": 28,
    "date": "2026-12-29",
    "favorite": "Oklahoma St",
    "dog": "Clemson"
  },
  {
    "id": 29,
    "date": "2026-12-29",
    "favorite": "Oregon",
    "dog": "Houston"
  },
  {
    "id": 30,
    "date": "2026-12-30",
    "favorite": "Auburn",
    "dog": "Louisville"
  },
  {
    "id": 31,
    "date": "2026-12-30",
    "favorite": "Kentucky",
    "dog": "Penn St"
  },
  {
    "id": 32,
    "date": "2026-12-31",
    "favorite": "Florida",
    "dog": "Nebraska"
  },
  {
    "id": 33,
    "date": "2026-12-31",
    "favorite": "UCLA",
    "dog": "SMU"
  },
  {
    "id": 34,
    "date": "2026-12-31",
    "favorite": "USC",
    "dog": "Ole Miss"
  },
  {
    "id": 35,
    "date": "2026-12-31",
    "favorite": "Missouri",
    "dog": "Baylor"
  },
  {
    "id": 36,
    "date": "2027-01-02",
    "favorite": "Oklahoma",
    "dog": "Wisconsin"
  },
  {
    "id": 37,
    "date": "2027-01-02",
    "favorite": "Louisiana Tech",
    "dog": "Memphis"
  },
  {
    "id": 38,
    "date": "2027-01-02",
    "favorite": "North Dakota St",
    "dog": "Ohio U"
  },
  {
    "id": 39,
    "date": "2027-01-02",
    "favorite": "LSU",
    "dog": "Iowa St"
  }
];

function json(body: Record<string, unknown>, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}
function normalize(value: unknown): string {
  return String(value ?? "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/\bstate\b/g, "st").replace(/[^a-z0-9]/g, "");
}
const TEAM_ALIASES: Record<string, string[]> = {
  southernala: ["southalabama", "southalabamajaguars"],
  geosouthern: ["georgiasouthern"],
  appst: ["appalachianstate"],
  middletenn: ["middletennessee"],
  westernmich: ["westernmichigan"],
  centralmich: ["centralmichigan"],
  "texassanant": ["utsa", "texassanantonio"],
  menmphis: ["memphis"],
  "miamifla": ["miami", "miamihurricanes", "miamiflorida"],
  "miamioh": ["miamiredhawks", "miamiohredhawks", "miamiohio"],
  ohiou: ["ohio", "ohiobobcats"],
  "centralflorida": ["ucf", "ucfknights"],
  "louisiana": ["louisianaragin cajuns"],
  "floridaatl": ["floridaatlantic", "fau", "floridaatlanticowls"],
  "northcar": ["northcarolina", "unc"],
  "southcar": ["southcarolina"],
  "eastcar": ["eastcarolina"],
  "centralfla": ["centralflorida", "ucf", "ucfknights"],
  "menmphis": ["memphis"],

};
function aliasesFor(name: string): Set<string> {
  const key = normalize(name);
  const values = new Set([key, ...(TEAM_ALIASES[key] ?? []).map(normalize)]);
  if (key.endsWith("st")) values.add(key.slice(0, -2) + "state");
  return values;
}
function competitorNames(c: any): string[] {
  const t = c?.team ?? {};
  return [c?.displayName, c?.shortDisplayName, c?.name, c?.abbreviation,
    t?.displayName, t?.shortDisplayName, t?.name, t?.abbreviation].filter(Boolean).map(normalize);
}
function matchesTeam(poolName: string, competitor: any): boolean {
  const accepted = aliasesFor(poolName);
  return competitorNames(competitor).some(n =>
    accepted.has(n) || [...accepted].some(a => a.length >= 3 && n.startsWith(a))
  );
}
function localDateChicago(): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Chicago", year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(new Date());
  const get = (type: string) => parts.find(p => p.type === type)?.value ?? "";
  return `${get("year")}-${get("month")}-${get("day")}`;
}
function statusOf(event: any): string {
  const type = event?.status?.type ?? {};
  if (type.completed === true || type.state === "post" || String(type.name ?? "").toUpperCase().includes("FINAL")) return "final";
  if (type.state === "in" || event?.status?.period > 0) return "in_progress";
  return "scheduled";
}
function scoreValue(c: any): number | null {
  const n = Number(c?.score);
  return c?.score !== undefined && c?.score !== null && c?.score !== "" && Number.isFinite(n) ? n : null;
}
async function fetchDate(date: string): Promise<{date:string;events:any[];source:string}> {
  const compact = date.replace(/-/g, "");
  const urls = [
    `https://site.api.espn.com/apis/site/v2/sports/football/college-football/scoreboard?dates=${compact}&groups=80&limit=500`,
    `https://site.web.api.espn.com/apis/site/v2/sports/football/college-football/scoreboard?dates=${compact}&groups=80&limit=500`,
    `https://site.api.espn.com/apis/site/v2/sports/football/college-football/scoreboard?dates=${compact}&seasontype=3&limit=500`,
  ];
  const errors: string[] = [];
  for (const url of urls) {
    try {
      const response = await fetch(url, {
        headers: {
          "Accept": "application/json, text/plain, */*",
          "User-Agent": "Mozilla/5.0 (compatible; BowlPoolScoreboard/1.0)",
          "Referer": "https://www.espn.com/college-football/scoreboard",
        },
      });
      const bodyText = await response.text();
      if (!response.ok) {
        errors.push(`${new URL(url).host} HTTP ${response.status}: ${bodyText.slice(0,120)}`);
        continue;
      }
      let data: any;
      try { data = JSON.parse(bodyText); }
      catch { errors.push(`${new URL(url).host} returned non-JSON: ${bodyText.slice(0,120)}`); continue; }
      if (!Array.isArray(data?.events)) {
        errors.push(`${new URL(url).host} returned no events array`);
        continue;
      }
      console.log("[espn-sync] fetch success", JSON.stringify({date,urlHost:new URL(url).host,eventCount:data.events.length}));
      return { date, events: data.events, source: new URL(url).host };
    } catch (error) {
      errors.push(error instanceof Error ? error.message : String(error));
    }
  }
  throw new Error(`ESPN fetch failed for ${date}: ${errors.join(" | ")}`);
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);
  if (req.headers.get("origin") !== "https://arebekay.github.io") return json({ error: "Origin not allowed" }, 403);

  const url = Deno.env.get("SUPABASE_URL");
  const secretKeysRaw = Deno.env.get("SUPABASE_SECRET_KEYS");
  if (!url || !secretKeysRaw) return json({ error: "Server database credentials are not configured" }, 500);

  let secretKey: string;
  try { secretKey = JSON.parse(secretKeysRaw).default; } catch { return json({ error: "Server database credentials are not configured" }, 500); }
  if (!secretKey) return json({ error: "Server database credentials are not configured" }, 500);

  const admin = createClient(url, secretKey, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data: row, error: readError } = await admin.from("friends_pool_state")
    .select("live_scores,live_scores_updated_at,live_scores_checked_dates")
    .eq("id", 1).single();
  if (readError || !row) return json({ error: "Could not read shared live-score state" }, 500);

  const requestBody = await req.json().catch(() => ({}));
  const force = requestBody?.force === true;
  const now = new Date();
  const updatedAt = row.live_scores_updated_at ? new Date(row.live_scores_updated_at).getTime() : 0;
  const cachedScores = row.live_scores ?? {};
  if (!force && updatedAt && now.getTime() - updatedAt < 35000) {
    return json({ ok: true, cached: true, live_scores: cachedScores, updated_at: row.live_scores_updated_at });
  }

  const { data: claimed, error: claimError } = await admin.rpc("try_claim_friends_espn_sync");
  if (claimError) return json({ error: "Could not coordinate ESPN score refresh" }, 500);
  if (!claimed) return json({ ok: true, cached: true, sync_in_progress: true, live_scores: cachedScores, updated_at: row.live_scores_updated_at });

  const today = localDateChicago();
  const checkedDates: Record<string, boolean> = { ...(row.live_scores_checked_dates ?? {}) };
  const liveScores: Record<string, any> = { ...cachedScores };
  const dates = [...new Set(SCHEDULE.map(g => g.date))]
    .filter(date => date <= today)
    .filter(date => {
      const scheduledGames = SCHEDULE.filter(g => g.date === date);
      // Recheck previously queried dates whenever any scheduled pool game is still missing or not final.
      // This lets amended spreadsheet dates (such as the Hawaii Bowl moved onto 12/24)
      // be picked up even when another game on that date was already checked.
      return !scheduledGames.every(g => liveScores[String(g.id)]?.status === "final");
    })
    .sort();

  const failures: string[] = [];
  const completedDates: string[] = [];
  const dateDiagnostics: Array<{date:string;eventCount:number;matchedGames:number;source?:string}> = [];
  console.log("[espn-sync] start", JSON.stringify({today,dates,checkedDates:Object.keys(checkedDates)}));
  let cursor = 0;
  const workers = Array.from({length: Math.min(4, dates.length)}, async () => {
    while (cursor < dates.length) {
      const date = dates[cursor++];
      try {
        const result = await fetchDate(date);
        const dayGames = SCHEDULE.filter(g => g.date === date);
        let matchedGames = 0;
        for (const game of dayGames) {
          const event = result.events.find(e => {
            const competitors = e?.competitions?.[0]?.competitors ?? [];
            return competitors.some((c: any) => matchesTeam(game.favorite, c)) &&
              competitors.some((c: any) => matchesTeam(game.dog, c));
          });
          if (!event) continue;
          const competitors = event?.competitions?.[0]?.competitors ?? [];
          const fav = competitors.find((c: any) => matchesTeam(game.favorite, c));
          const dog = competitors.find((c: any) => matchesTeam(game.dog, c));
          const status = statusOf(event);
          if (status === "scheduled") continue;
          const favScore = scoreValue(fav);
          const dogScore = scoreValue(dog);
          if (favScore === null || dogScore === null) continue;
          liveScores[String(game.id)] = {
            fav: favScore,
            dog: dogScore,
            status,
            statusDetail: event?.status?.type?.detail ?? event?.status?.type?.shortDetail ?? "",
            clock: event?.status?.displayClock ?? "",
            period: event?.status?.period ?? null,
            eventId: String(event?.id ?? ""),
            updatedAt: now.toISOString(),
          };
          matchedGames++;
        }
        dateDiagnostics.push({ date, eventCount: result.events.length, matchedGames, source: result.source });
        if (date < today) completedDates.push(date);
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        console.error("[espn-sync] date failed", date, message);
        failures.push(message);
      }
    }
  });
  await Promise.all(workers);

  for (const date of completedDates) checkedDates[date] = true;
  console.log("[espn-sync] result", JSON.stringify({today, requestedDates:dates, dateDiagnostics, failures, liveScoreCount:Object.keys(liveScores).length}));
  const syncAt = new Date().toISOString();
  const { error: saveError } = await admin.from("friends_pool_state").update({
    live_scores: liveScores,
    live_scores_updated_at: syncAt,
    live_scores_checked_dates: checkedDates,
    live_scores_sync_lock_until: null,
  }).eq("id", 1);
  if (saveError) {
    await admin.from("friends_pool_state").update({ live_scores_sync_lock_until: null }).eq("id", 1);
    return json({ error: "Could not save ESPN scores to shared pool state" }, 500);
  }
  return json({
    ok: true,
    cached: false,
    live_scores: liveScores,
    updated_at: syncAt,
    checked_dates: completedDates.length,
    matched_score_count: Object.keys(liveScores).length,
    diagnostics: { today, requested_dates: dates, date_results: dateDiagnostics },
    failures,
  });
});
