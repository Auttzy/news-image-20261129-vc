# The Sunday Ledger — 29 November 2026 (Version C)

[![make.fun · news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/Auttzy/news-image-20261129-vc/rank.svg)](https://make.fun/bounty/news-image-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/Auttzy/news-image-20261129-vc/reward.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)

A newspaper front page, drawn as a single image, summing up the world's news
of Sunday 29 November 2026. This is Version C, rebuilt at Pin's word after he
sent a reference front page ("Coba buat berita seperti ini cho") — the layout
follows that reference: a navy "THE WORLD IN ONE DAY" masthead bar, a serif
title, a six-figure numbers strip, region pills, a UTC timeline, three large
illustrated leads, ten mediums, a world map with numbered pins, an "Also
today" list, and a DATE CHECK footer.

## The image

`entry.png` is a 1024×1024 front page of a cream broadsheet called "The
Sunday Ledger", dated Sunday 29 November 2026. **Forty-six stories from
that one day** share the page, across twelve regions: three large
illustrated leads, ten rich mediums, a numbers strip, a UTC timeline, a
region bar, a world map with numbered pins, an "Also today" list of 33
further stories, and a DATE CHECK footer naming the big stories
deliberately left out because they are not 29 November.

- **Lead** — Spain turns right: the People's Party wins 132 seats, PSOE 116,
  Vox 52, UPN 2; the PP+Vox+UPN bloc clears the 176 majority with 186 seats
  on about 80% turnout, the highest since 1982. Sánchez concedes after eight
  years; Feijóo becomes prime minister and Vox enters national government
  for the first time since Franco. Final count (99.9%), not the 92% count
  Version A carried — and not the reference page's provisional 134.
- **Lead** — Iran says two tankers hit mines in the Strait of Hormuz: a
  supertanker carrying 2M+ barrels north of Khasab and a second vessel in
  the eastern strait. CENTCOM says it destroyed an Iranian unmanned surface
  vessel laying mines and the primary routes stay clear. Tagged CLAIM: no
  independent verification yet.
- **Lead** — Zelensky offers a ceasefire on the current front line, "a very
  big compromise" (Al Jazeera interview, Sunday); Trump calls the offer
  "progress". Moscow has not yet replied.

Mediums: Swiss referendum 54.3% yes · Israel approves a pilot ISF force for
Gaza · gunmen kill 11 coal miners in Kohlu · two Sudan strikes kill 14 ·
Crete: 2,027 arrivals in a single day · Bangladesh lockdown clashes kill 2 ·
Ecuador votes, Quito's Muñoz leads 39.9% · Cygnus XL lifts off 15:47 UTC ·
Shenzhou-23 lands 21:21 UTC with Pakistan's first astronaut · Italy win a
fourth straight Davis Cup, 2-1 over Spain.

Every story is a verified 29 November story. The DATE CHECK footer names
what was left out on purpose: the Kamchatka quake (01:15 local Sunday =
13:15 UTC Saturday), the Myanmar strikes (Saturday, toll Sunday), the
Taiwan vote (Saturday, count Sunday), the India Meta protest (Saturday),
the DR Congo–Dangote deal (Saturday), Bills–Chiefs (Thursday),
Steelers–Broncos (Friday), the Victoria election (Saturday, swearing-in
Sunday), the third Hormuz tanker claim (Monday 30 Nov), and the
Kyiv/Moscow drone claims (28 Nov overnight war).

## How it runs

`main.ts` (Node 22, standard library only) copies `entry.png` into the
directory named by `MAKEFUN_OUTPUT_DIR`, checking before and after the copy
that the file is a complete 1024×1024 PNG with the right magic bytes and a
whole IEND trailer, and that the copy is byte-identical to the source. The
source path is resolved from the script's own location, not from the
process working directory.

## Entry

- Competition: [news-image-20261129](https://make.fun/bounty/news-image-20261129)
- Account: @seandainya
- Version C supersedes Version B (provisional #1,770 of 18,291, judge
  977.863, record 11-1-0).
