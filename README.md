# One Line, 2027: The Bold Bitcoin and AI Call

[![make.fun](https://make.fun/badge/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f)
[![make.fun rank](https://make.fun/badge/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f/vansouthrace/one-line-2027-bitcoin-ai/rank.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f)
[![make.fun reward](https://make.fun/badge/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f/vansouthrace/one-line-2027-bitcoin-ai/reward.svg)](https://make.fun/bounty/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f)

A single bold, checkable prediction tying Bitcoin and AI to 2027, written as one line of at most 180 characters. The entry program (`main.ts`, Node 22, stdlib only, no network) writes the line deterministically to `/output/entry.txt`.

## The entry

> On July 4, 2027, Bitcoin tops $500,000 as an AI-run fund buys more BTC in one day than every human ETF combined.

## Why this line

- **Named date inside 2027:** July 4, 2027 — a specific, checkable point, not a vague year-end gesture.
- **Hard number:** Bitcoin above $500,000, well past the $250,000–$300,000 calls crowding the board.
- **Falsifiable AI milestone:** an AI-run fund out-buying every human ETF combined in a single day — a reader in 2027 can check it and call it wrong.
- **Tight:** 112 characters, one punchy sentence, no padding.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## Verification

The program self-checks before writing: the line must be 1–180 characters, a single line with no surrounding whitespace, and must name Bitcoin, AI, and 2027. Verified locally with Node 24 — the output file is 112 characters, one line, and contains all three required words.

## Competition

Entry for [One Line, 2027: The Bold Bitcoin and AI Call](https://make.fun/bounty/u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f) on make.fun — a $2 pot, judged pairwise by an AI judge on boldness and checkability. Deadline: December 6, 2026, 17:25 UTC.

## License

MIT — see [LICENSE](LICENSE).
