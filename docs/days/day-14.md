# Day 14 — paper practice

**Status:** Working paper-specific study tool

[Open hosted project](https://isabelzulawski.github.io/30-days-of-isabel/day-14-codec-study/) · [Source on GitHub](https://github.com/isabelzulawski/30-days-of-isabel/tree/main/day-14-codec-study) · [All 30 days](../README.md)

## What it is

A study interface for the supplied paper “Codec Does Matter,” with lessons, short responses, a quiz, and review material.

## How it works

`content.js` supplies lessons, questions and references. `study.js` renders Learn/Quiz/Review, interactive teaching examples, answer drafts and manual self-checks, and exports a plain-text answer file. The supplied paper PDF is included.

## Try it

Read a lesson, attempt its recall question, then reveal the reference. Try a five-question quiz and compare against the criteria. Use Review or export your answers.

## Code and assets

- [index.html](../../day-14-codec-study/index.html)
- [content.js](../../day-14-codec-study/content.js)
- [study.js](../../day-14-codec-study/study.js)
- [paper.pdf](../../day-14-codec-study/paper.pdf)
- [README.md](../../day-14-codec-study/README.md)

## Run locally

From the repository root:

```sh
python3 -m http.server 8000
```

Open `http://localhost:8000/day-14-codec-study/`. No build is required for the published static page. Serve over HTTP rather than opening a `file://` URL so local manifests and modules can load.

## Requirements, sources and limits

The quiz is manually self-checked; there is no AI/semantic grading or promise that questions match an exam. Answers save locally and are not uploaded. Ye et al.’s paper and publisher attribution remain in the original README and page.
