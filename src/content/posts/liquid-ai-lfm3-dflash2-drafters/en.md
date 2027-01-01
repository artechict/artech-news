---
postSlug: liquid-ai-lfm3-dflash2-drafters
lang: en
title: "Liquid AI Releases LFM3-DFlash2 Speculative Decoding Drafters"
excerpt: "Liquid AI introduced LFM3-DFlash2 drafter models, accelerating edge inference for 4-bit LFM3-1.7B and LFM3-VL-2B by up to 4.5x on phones and laptops using hardware-aware draft trees."
date: 2027-01-01T20:49:15.369Z
shift: tool
category: tool
readingTime: 3
cover: /covers/liquid-ai-lfm3-dflash2-drafters.webp
featured: true
tags: ["edge-ai", "speculative-decoding", "lfm3", "inference"]
tldr:
  - "Liquid AI released LFM3-1.7B-DFlash2 and LFM3-VL-2B-DFlash2 speculative-decoding models for 4-bit LFM3 targets."
  - "The DFlash2 architecture uses dynamic draft trees evaluated by the target model in a single forward pass."
  - "Benchmarks demonstrate up to 3.4x speedups on Apple M5 Max (1,353 tok/s) and 4.5x on Samsung Galaxy S26 Ultra (178 tok/s)."
whyItMatters: "Hardware-aware speculative decoding brings server-class generation speeds to edge devices without altering output quality or requiring model retraining."
sourceName: "Hugging Face Blog"
sourceUrl: https://huggingface.co/blog/LiquidAI/lfm3-dflash2
sources:
  - label: "Hugging Face Blog"
    url: https://huggingface.co/blog/LiquidAI/lfm3-dflash2
toolMeta:
  pricing: open-source
  difficulty: intermediate
  bestFor: "Local LLM inference acceleration on laptops and mobile devices"
  demoUrl: https://huggingface.co/blog/LiquidAI/lfm3-dflash2
---
Liquid AI has launched the LFM3-DFlash2 speculative-decoding drafter family, consisting of LFM3-1.7B-DFlash2 and LFM3-VL-2B-DFlash2. Tailored specifically for 4-bit edge deployments of LFM3-1.7B and LFM3-VL-2B, these drafters accelerate token generation while maintaining output distributions identical to running target models alone.

## Speculative Decoding via Dynamic Draft Trees
Unlike standard DFlash architectures that generate blocks sequentially, DFlash2 introduces dynamic tree-structured drafting. The drafter generates candidate token sequences, scoring each path by cumulative probability to build an adaptive tree structure:
- When the drafter exhibits high confidence, it produces a deep single-path tree.
- When uncertainty rises, it branches into multiple candidate paths.
- The underlying target model then validates the entire candidate tree in a single forward pass, with each node attending strictly to the prompt and its ancestors.

## Hardware-Aware Training & Selection
Each drafter comprises 338.8 million parameters and predicts up to 15 tokens per block (block size 16). Liquid AI trained the drafters using rollouts from BF16 base models, but evaluated checkpoints against 4-bit target models during inference. This design allows a single drafter model to work across diverse hardware quantization formats, such as public Q4_0 QAD for Apple silicon and Snapdragon NPU-optimized 4-bit weights.

Tree sizes are dynamically tuned to the host chip's compute-to-memory bandwidth ratio:
- Apple M5 Max: Uses a draft tree size of 15. LFM3-1.7B reaches 1,353 tokens per second under recommended sampling (3.4x baseline) and 1,596 tokens per second in greedy mode. LFM3-VL-2B hits 1,283 tokens per second (3.0x baseline).
- Samsung Galaxy S26 Ultra: Uses a draft tree size of 34 running on the NPU. LFM3-1.7B achieves 178 tokens per second (4.5x baseline), while LFM3-VL-2B reaches 195 tokens per second (3.8x baseline), averaging 5.4 accepted tokens per verification pass.

## Getting Started on Edge Hardware
Developers can run these drafters locally using Liquid AI's lfm3-metal reference engine, built for Apple silicon equipped with Metal 4 Neural Accelerators (M5 or A19 and newer). Running chat.py automatically fetches the 4-bit target model and DFlash2 drafter from Hugging Face. For devices with less spare compute, such as Apple M4 chips, the collection also includes DSpark drafter variants like LFM3-1.7B-DSpark and LFM3-VL-2B-DSpark.
