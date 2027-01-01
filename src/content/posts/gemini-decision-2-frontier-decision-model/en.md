---
postSlug: gemini-decision-2-frontier-decision-model
lang: en
title: "Gemini Decision 2: A Frontier Decision Model"
excerpt: "Google DeepMind has released Gemini Decision 2, offering native multimodality, faster speeds, and a score of 79 on the Artificial Analysis Decision Index."
date: 2027-01-01T20:45:35.721Z
shift: news
category: model
readingTime: 3
cover: /covers/gemini-decision-2-frontier-decision-model.png
featured: true
tags: ["gemini", "google-deepmind", "multimodal", "ai-models"]
tldr:
  - "Gemini Decision 2 achieves a score of 79 on the Artificial Analysis Decision Index."
  - "It supports native text, image, audio, video, and PDF inputs with 256K long-context evaluation."
  - "Priced at $0.10 per 1M input tokens with $0 output-token fees via Google AI Studio."
whyItMatters: "Decision models bypass traditional word-by-word generation to return direct probability scores for options in milliseconds, making them critical for high-throughput agentic routing, evaluation, and RAG pipelines."
sourceName: "Google DeepMind Blog"
sourceUrl: https://deepmind.google/blog/gemini-decision-2-a-frontier-decision-model
sources:
  - label: "Google DeepMind Blog"
    url: https://deepmind.google/blog/gemini-decision-2-a-frontier-decision-model
---
## Overview of Gemini Decision 2

Google DeepMind has released Gemini Decision 2, a frontier decision model designed to deliver faster speeds and higher accuracy across native multimodal and long-context tasks. Rather than generating text word by word like a traditional generative model, a decision model takes inputs—such as text, images, audio, video, or PDFs—along with fixed questions, and directly returns probability scores for each option in a single step. Developers can ask hundreds of yes/no, multiple-choice, or rubric-scoring questions against one shared input in milliseconds.

## Performance and Benchmarks

Gemini Decision 2 ties for the top spot on the Artificial Analysis Decision Index with a score of 79, improving 13 points over its predecessor. It also lowers end-to-end API latency to 120-170 ms. Evaluations show the largest performance gains in several critical areas:

* **Long-context evaluation:** Handles up to 256K tokens in a single request for compliance and rubric checks over contracts and transcripts.
* **Visual grounding:** Enables agents to verify screen states and score video frames directly.
* **Complex reasoning:** Improves performance on benchmarks like AA-Omniscience-Decision and MMLU-Pro for technical grading and query routing.
* **Agentic workflows:** Enhances tool-use judgment, allowing agents to decide when to call tools or route queries.
* **RAG and ranking:** Strengthens ranking accuracy for search and retrieval pipelines in a single request.

## Pricing and Availability

Gemini Decision 2 is available now through the Gemini Decisions API in Google AI Studio and in public preview within Gemini for business. It maintains the same pricing structure as Gemini Decision 1 at $0.10 per 1M input tokens with zero output-token fees.
