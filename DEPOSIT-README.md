# Known, rarely picked (Hall 2026): deposit files

DOI: 10.5281/zenodo.25204344
Author: Nathan Hall, Lefty Media Co, Kansas City, Missouri. ORCID 0009-0005-3040-9995.
License: CC BY 4.0.

A pilot field note. On 2026-10-27, 30 fixed questions were asked in the free consumer versions of ChatGPT, Claude, Perplexity and Google AI Mode about six Kansas City businesses that have a Google Business Profile and no website, each paired with a same-trade business that has one. 120 answers, one run each.

## What was locked before the data

The plan (sampling rule, questions word for word, app settings, scoring rules, three predictions, a falsifier, six rival explanations scored by Heuer's Analysis of Competing Hypotheses) was written in a Google Doc and locked at 9:04 AM CT on 2026-10-27, before the first AI question. Later changes are dated amendments inside the plan. This is an internal plan locked before data, not a public preregistration: it was not deposited in a public registry before the questions were asked.

## Files

- `Hall_2026_Known_rarely_picked.pdf`: the paper.
- `plan_locked_2026-10-27_redacted.pdf`: the locked plan with its amendments. Business names, street addresses and website domains of the 12 sampled businesses are replaced by codes. Nothing else was changed.
- `answers_masked.jsonl`: all 120 answers word for word, one JSON object per line (`id`, `q`, `app`, `mode` or `model`, `text`, `links`, `at`). The private chat URL field was removed.
- `questions_masked.json`: the 30 questions.
- `codes_masked.json`: every code, with the coding rules and coder notes.
- `verify_numbers.cjs`: re-derives every count in the paper from `codes_masked.json`. Run `node verify_numbers.cjs` to print the counts, or `node verify_numbers.cjs paper.txt` (text extracted from the PDF) to check each count appears in the paper.
- `tally.cjs`: the original tally script from 2026-10-27. Run `node tally.cjs <full path to codes_masked.json>`.
- `withheld_commitment.txt`: SHA-256 hashes of the three unmasked original files.
- `MANIFEST.sha256`: SHA-256 of every file in this deposit.

## Codes used for the businesses

`[TRADE-N]` is the business with no website; `[TRADE-S]` is its match with a website. Trades: BARBER, NAIL, AUTO, TAQUERIA, TAILOR, SHOE. Question ids: `P1`-`P6` pick ("Who is the best ... in Kansas City?"), `W1N`-`W6S` who is, `G1N`-`G6S` any good.

Also masked across every answer, for any business: phone numbers (`[PHONE]`) and street addresses (`[ADDRESS]`). Three owners named in answers and one person quoted about a sampled business are masked. Other businesses the apps named in their answers are left as the apps wrote them.

## Why the names are masked, and what masking does not do

The 12 businesses did not ask to be in a study. Masking keeps their names out of search results and AI answers built from this deposit. It does not make them anonymous: the trade, review counts and date in these files could let a determined person find them. Please do not try.

## Withheld files

The unmasked answers, codes and questions are kept by the author. Their SHA-256 hashes are in `withheld_commitment.txt`, so the originals can be checked against this deposit later without being released. The count derived from the masked codes is identical to the count from the unmasked codes (checked 2026-12-14).

## Who did what

The author asked the question, locked the plan, checked the codes, and made the calls on the paper. Claude (Anthropic, run as Claude Code) ran the questions in the author's browser, coded the answers by the locked rules, drafted text and wrote these scripts under his direction. Claude is also one of the four systems studied. Two rounds of review by another AI system (Perplexity) informed revisions; that is not independent peer review. The author checked 26 of the 120 codes; no second independent person coded the answers.
