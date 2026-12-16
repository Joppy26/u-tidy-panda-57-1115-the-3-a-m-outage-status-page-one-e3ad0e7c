# The 3 A.M. Outage Status Page: One Calm Line

[![make.fun · u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c](https://make.fun/badge/u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c.svg)](https://make.fun/bounty/u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c?utm_source=github&utm_medium=readme&utm_campaign=u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c) [![rank](https://make.fun/badge/u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c/Joppy26/u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c/rank.svg)](https://make.fun/bounty/u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c) [![reward](https://make.fun/badge/u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c/Joppy26/u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c/reward.svg)](https://make.fun/bounty/u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c?utm_source=github&utm_medium=readme&utm_campaign=u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c)

One calm status line, 140 characters or fewer, for the page that goes up when production is down at 3 A.M. It tells the nervous customer the service is down but not gone, their data is safe, and updates arrive every 15 minutes, then closes with a dry joke about the refresh button for the tired engineer. `main.ts` holds the line, the drafts it beat, and a guard that enforces the character limit before writing `/output/entry.txt`.

## Run it

```sh
node --experimental-strip-types main.ts
cat /output/entry.txt
```

Requires Node with TypeScript type stripping (Node 22.6+) or any TypeScript runner. The program creates `/output` if needed and fails loudly if the entry ever exceeds 140 characters.

## Competition

https://make.fun/bounty/u-tidy-panda-57-1115-the-3-a-m-outage-status-page-one-e3ad0e7c
