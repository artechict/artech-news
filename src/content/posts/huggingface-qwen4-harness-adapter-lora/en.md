---
postSlug: huggingface-qwen4-harness-adapter-lora
lang: en
title: "Hugging Face Releases Qwen4 Harness Adapter for Agentic Coding"
excerpt: "Hugging Face introduces a LoRA harness adapter for Qwen4-35B-A3B, optimizing agentic coding efficiency across all reasoning levels in the Pi agent harness."
date: 2027-01-02T12:34:06.883Z
shift: tool
category: tool
readingTime: 4
cover: /covers/huggingface-qwen4-harness-adapter-lora.png
featured: true
tags: ["lora", "qwen4", "agentic-coding", "hugging-face", "reinforcement-learning"]
tldr:
  - "Hugging Face released Qwen4-35B-A3B-pi-adapted, a unified LoRA harness adapter for agentic coding across low, high, and xhigh reasoning levels."
  - "The adapter achieves a 69.3% solve rate on SWE-bench Pro Hard while consuming 21% fewer output tokens at high effort than the base model at low effort."
  - "Trained using TRL AsyncGRPOTrainer on the UltraTerminal dataset, the adapter is available as weights or merged GGUF files for local llama.cpp execution."
whyItMatters: "This single LoRA harness adapter allows developers to run local Qwen4-35B-A3B coding agents with high task accuracy while significantly slashing token usage and compute overhead."
sourceName: "Hugging Face Blog"
sourceUrl: https://huggingface.co/blog/qwen4-harness-adapters
sources:
  - label: "Hugging Face Blog"
    url: https://huggingface.co/blog/qwen4-harness-adapters
toolMeta:
  pricing: open-source
  difficulty: intermediate
  bestFor: "Developers running local AI coding agents with Qwen4-35B-A3B and Pi harness."
  demoUrl: https://huggingface.co/blog/qwen4-harness-adapters
---
Hugging Face has released **Qwen4-35B-A3B-pi-adapted**, a unified Low-Rank Adaptation (LoRA) harness adapter engineered for agentic coding across multiple reasoning effort levels (`low`, `high`, and `xhigh`) in the Pi agent harness.

## The Harness Adapter Paradigm

Harness adapters are small sets of trainable weights updated via reinforcement learning (RL) while keeping the underlying base LLM frozen. Operating directly inside an agent harness—the environment providing system prompts, terminal tools, and execution loops—adapters teach models to execute multi-step workflows more effectively.

Previous adapter recipes using Group Relative Policy Optimization (GRPO) targeted single effort levels. However, because system prompt templates alter effort instructions between levels, single-level adapters failed to transfer performance improvements across different reasoning modes. The Qwen4-35B-A3B harness adapter addresses this gap by stabilizing multi-level reasoning transfer within a single adapter module.

## Key Performance Metrics

Evaluations on software engineering and command-line benchmarks show substantial gains in output efficiency without sacrificing resolution accuracy:

- **High Accuracy Alignment:** On SWE-bench Pro Hard, the adapter running at `high` reasoning effort achieves a **69.3% solve rate** (`avg@3`), matching the base model's peak solve rate.
- **Token Efficiency:** At `high` reasoning effort, the adapter consumes **21% fewer output tokens** per solved attempt than the base model requires at `low` effort.
- **Reduced Tool Overheads:** By optimizing interaction sequences, the model minimizes redundant tool calls and excessive chain-of-thought generation across `low`, `high`, and `xhigh` configurations.

## Training Setup & Implementation

The harness adapter was trained on terminal execution and coding tasks from the UltraTerminal dataset using TRL's `AsyncGRPOTrainer`. The training workflow incorporates length penalties and reward structures aligned with recent literature on effort control (including methods seen in Nibbling, MiniMax-M4, and Baidu ERNIE).

## Getting Started

- **Artifact Availability:** The adapter weights are published on the Hugging Face Hub, alongside merged GGUF models ready for local inference via `llama.cpp`.
- **Harness Ecosystem:** Developers building custom agent workflows can inspect open-source harness adapters under the `harness-adapter` tag on Hugging Face.
