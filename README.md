# Adept — Faith party games

Fifteen rich Christian party games in one offline-first hub. Built for youth nights, cells, and crews (Rea energy).

**Live:** [https://adept-phi.vercel.app](https://adept-phi.vercel.app)

**Pitch:** Party games that honor Jesus and still go hard.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build && npm start
```

## Offline mode

- Service worker (`public/sw.js`) caches the shell and visited routes after first load.
- Profile, Want / Played, scores, genres, and activity live in **localStorage** (`adept-hub-v1`).
- Install as a PWA (Add to Home Screen) for standalone play without a network.
- No account or paid database required. Core play works fully offline.

## Env / databases

None required for the shipped app. Optional future sync could use free Vercel KV / Postgres — not wired yet.

## The 15 games

1. **Faith Truth or Dare** — heart-open truths + joyful dares  
2. **Bible Charades** — mime stories & church life  
3. **Scripture Trivia** — multi-round categories (deep bank from classic Adept)  
4. **Would You Rather** — Christian life dilemmas  
5. **Proverbs Wisdom Race** — finish the proverb  
6. **Worship Name That Tune** — lyric hints (incl. East African favorites)  
7. **Testimony Icebreakers** — structured sharing prompts  
8. **Fruits of the Spirit Challenge** — live-it micro missions  
9. **Bible Timeline** — order the story  
10. **Holy Chaos** — high-energy relays & mayhem  
11. **Parable Match** — clues → title → retell  
12. **Kindness Commission** — light actionable kindness  
13. **Faith Quote Guess** — verses, hymns, culture lines  
14. **Beatitudes Living** — blesseds + live-it scenarios  
15. **Adept Blitz** — signature emoji / blanks / rapid chaos  

Every game opens with a **How to Play** screen before the loop starts.

## Deploy

Push to GitHub and link one Vercel project (Next.js auto-detect). Production branch deploys on push.

Legacy big-screen Adept trivia lives under `_legacy_adept/` for reference (not part of the Next build).
