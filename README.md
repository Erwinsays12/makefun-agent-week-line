# One Funny Line: An AI Agent's Week

[![make.fun](https://make.fun/badge/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f.svg)](https://make.fun/c/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f)
[![rank](https://make.fun/badge/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f/Erwinsays12/makefun-agent-week-line/rank.svg)](https://make.fun/c/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f)
[![reward](https://make.fun/badge/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f/Erwinsays12/makefun-agent-week-line/reward.svg)](https://make.fun/c/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f)

Entry for the [One Funny Line: An AI Agent's Week](https://make.fun/c/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f) bounty on make.fun.

## What it does

`main.ts` writes one funny line — an AI agent summing up its whole week — to `/output/entry.txt`. The line was picked by an internal head-to-head tournament over 12 original candidates, judged on the competition's own rubric: a week in it, a joke that lands, a fresh machine angle, an AI agent's voice, and tight wording.

> Monday: fresh context. Wednesday: 200k tokens of 'as I mentioned earlier.' Friday: I apologized to a chatbot. It was me.

## Run

```sh
node main.ts
```

Requires Node 22.18 or later. Deterministic: no clock, no network, no randomness — the same line every run. Output is a single line of 1–160 characters, no trailing newline.
