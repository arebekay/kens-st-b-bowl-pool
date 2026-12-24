# Ken’s St. B Bowl Pool

A standalone bowl-pool website transcribed from **2026 College St.B - Sheet1**. It includes the 17 participant columns, original picks, 17 championship total-points guesses, 41 listed games (including the championship), spreads, scoring weights, and payout structure.

## Publish the website with GitHub Pages

1. Open the repository: <https://github.com/arebekay/kens-st-b-bowl-pool>.
2. Choose **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch **main** and folder **/(root)**, then save.
5. GitHub will show the website URL on that same page. It should be: <https://arebekay.github.io/kens-st-b-bowl-pool/>.

The site works in preview mode before a database is configured, but scores in preview mode are stored only in the current browser. Preview mode is useful for checking the display, not for a shared pool.

## Turn on shared scores and standings

The site uses Supabase for shared storage. The website needs only the Supabase **Project URL** and **anon/public key**. Never put a `service_role` or secret key in `config.js`.

1. Create a Supabase project at <https://supabase.com/dashboard>.
2. In Supabase, open **SQL Editor**.
3. Open `supabase-setup.sql` in this repository. Replace `CHANGE-THIS-TO-A-PRIVATE-PIN` with a long private administrator PIN (preferably 12+ characters), then run the full script. Keep the PIN private.
4. In Supabase **Project Settings → API**, copy the **Project URL** and **anon/public key**.
5. Edit `config.js` in this GitHub repository. Set `POOL_SUPABASE_URL` to the Project URL and `POOL_SUPABASE_ANON_KEY` to the anon/public key. Save/commit the change.
6. Reload the GitHub Pages site. The status banner should say the pool is connected.
7. In **Setup**, enter the private administrator PIN and select **Unlock score entry**. The database checks the PIN when a change is saved. Lock score entry again when finished.

Everyone can view the shared results and standings. Changes are saved to one shared Supabase row; visitors refresh automatically about every 30 seconds. Only a person with the private PIN can save shared scores or championship results. The PIN is checked against a salted hash stored in the database.

## Source-sheet notes

- Participant labels use abbreviated first name plus last initial in the same column order as the sheet.
- The spreadsheet does not name the championship teams. Championship picks remain the source’s letter codes; after the game, choose the winning code in **Setup** and enter the combined final points.
- Apparent spelling or naming quirks in the source sheet are retained rather than guessed at.
- No game scores have been pre-entered. Enter actual final scores in **Games**.