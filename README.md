# Ken’s St. B Bowl Pool

A bowl-pool website transcribed from **2026 College St.B - Sheet1**.

- 17 participant columns with their original picks
- 41 listed games, including the championship
- 1 point for regular bowls, 2 points for playoff games, 3 points for the championship
- Championship total-points tiebreaker
- Payouts: $250 / $60 / $30

## Live site

https://arebekay.github.io/kens-st-b-bowl-pool/

## Hosting and database

The site is hosted with GitHub Pages. Shared game results and standings are stored in Supabase.

- Supabase project: `kens-st-b-bowl-pool`
- Hosting region: Ohio (US East 2)
- Database default timezone: `America/Chicago` (Central Time)
- Database pricing at creation: $0/month on the organization's Free plan

The browser configuration in `config.js` contains only the Supabase project URL and public publishable key. Never place a Supabase service-role or secret key in this repository.

## Shared scoring

Visitors can view the shared scores and standings. The administrator must verify the private PIN in the Setup tab before entering results. Score writes go through the Supabase Edge Function at `supabase/functions/save-stb-pool-state/index.ts`; the function uses the project's server-side secret key, which is never exposed to the browser. Do not commit the administrator PIN to this repository.

## Automatic ESPN scoring

A second Supabase Edge Function, `sync-espn-scores`, checks ESPN's public college-football scoreboard feed and stores matched scores separately from administrator-entered results.

- The website checks for score updates on a 60-second interval; shared score state is cached to avoid duplicate ESPN requests from multiple visitors.
- In-progress scores contribute provisional standings. Scores become final when ESPN marks the game final.
- Administrator-entered scores take priority over ESPN values and remain available as a manual fallback.
- ESPN's scoreboard feed is unofficial/undocumented and can change. A matchup with no date on the source sheet cannot be matched automatically; the championship winner and total-points tiebreaker also remain manual because the pool sheet uses letter codes instead of named teams.

Function source: `supabase/functions/sync-espn-scores/index.ts`.

## Rebuilding the database

`supabase-setup.sql` is a reference schema setup script. The live Supabase project has already been initialized separately. Do not run the reference script against the live database unless intentionally rebuilding the pool. When rebuilding, securely seed the administrator PIN hash separately before enabling score entry.


## Independent friends pool

A second, independent pool is published at:

https://arebekay.github.io/kens-st-b-bowl-pool/friends/

Source data: `2026 Bowl Friends - Sheet1 (1).pdf`.

- 16 participant columns and 40 spread games
- Regular bowls = 1 point; playoff games = 2 points
- Championship game has no spread and is used only for winner-code tracking and the total-points tiebreaker
- Payouts: $300 / $60 / $40
- Separate `friends_pool_state` and `friends_pool_admin` tables; independent save and ESPN sync Edge Functions
- The Friends pool is isolated from the St. B pool while using the same Supabase project and hosting domain

The Friends site uses the 16 participant columns from the amended sheet, with the final duplicate Mik S column excluded. Participant names are displayed as printed (Ken K, Ron R, Har G, Ron G, Jer E, Jud T, Mic J, Bob J, Jul J, Ray Mc, JIM P, JIM T, Tom M, Mik M, Mik S, Chr L). ChrL's Boca Raton pick is Florida Atlantic (F); JudT's Pinstripe pick is Virginia (V). Tiebreaker values are 62, 44, 56, 51, 44, 62, 55, 50, 47, 43, 44, 60, 54, 54, 52, and 52.
