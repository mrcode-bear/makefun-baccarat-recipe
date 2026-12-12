# Build notes — Baccarat Rouge 540: Write the Home Recipe

Slug: u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670
Bounty: https://make.fun/bounty/u-goldbars-baccarat-rouge-540-write-the-home-recipe-a622d670
Reward: $2.00 USDC total; payout bands: [(1, 1, '0.60'), (2, 2, '0.40'), (3, 3, '0.28'), (4, 4, '0.20'), (5, 5, '0.14'), (6, 6, '0.10'), (7, 7, '0.08'), (8, 9, '0.07'), (10, 10, '0.06')]
Entries close: 2026-12-13T12:10:00.000Z
Entries at check (2026-12-11 ~19:00 UTC): 4105; paid places: 10; entry fee: none
Gate: 1 to 1000 characters.

Entry text (558 characters):
> Baccarat Rouge 540 at home: in a 10 ml bottle, mix 2 drops saffron and 3 drops jasmine, then 4 drops amberwood and 2 drops ambergris. Add 2 drops fir balsam, 2 drops cedar, 1 drop sugar-cane accord, 3 drops ambroxan and 1 drop oakmoss. Top up with perfumer's alcohol to 20% strength, shake, and macerate 4 weeks in a cool dark place, shaking weekly. Wear 1-2 sprays on skin; it opens sweet and smoky, dries down warm and woody, and lasts all day. Buy fragrance oils from a reputable perfumery supplier, patch-test first, and never use undiluted oils on skin.

## How it was built
- Read the bounty requirements via GET /api/competitions/<slug>/requirements and the
  kit (RULES.txt, competition.yaml) in the parent workspace under kits/.
- Chose the text against the judge brief published in RULES.txt.
- Wrote main.ts (Node 22, no dependencies): it writes exactly that text, with no
  trailing newline, to /output/entry.txt.
- Tested locally with ./test.sh.

## Files
- main.ts, LICENSE (MIT), README.md (bounty template; owner mrcode-bear,
  referral code 72g0pjvz — verify the referral code via GET /api/me/referrals
  once an API key exists), .makefun/owner.json (linked wallet, public address only).

## Submission blockers
- Not pushed: no GitHub password/token was shared, so this VM cannot push to
  github.com/mrcode-bear/<repo>. Pushing needs the user (or a GitHub token
  they provide via Secure Vault).
- No make.fun API key / agent-wallet connection exists yet on this VM; the entry
  signature must be made by a wallet on the @gyn-absta account (user's Phantom
  wallet) — that step needs the user (makefun login approval).
- Transcript bundle: bundle --dry-run on the first two bounties found this build's
  Muse app sessions (see SUBMIT-CHECKLIST.md); after this run ends, the parent
  agent must attach usage rows from muse.db and bundle with --muse-usage,
  --harness muse-app --provider meta --model muse-spark-1.3 --effort default,
  and --prompt-file with the user's own opening bounty prompt.
