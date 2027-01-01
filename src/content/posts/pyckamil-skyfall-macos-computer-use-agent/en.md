---
postSlug: pyckamil-skyfall-macos-computer-use-agent
lang: en
title: "PycKamil/skyfall: A local-first macOS computer-use agent"
excerpt: "A local-first macOS computer-use agent powered by Gemma and Apple Core AI, designed to understand your screen and propose actions privately."
date: 2027-01-01T15:52:52.253Z
shift: tool
category: tool
readingTime: 3
cover: /covers/pyckamil-skyfall-macos-computer-use-agent.png
featured: true
tags: ["macos", "agent", "privacy", "opensource", "apple-silicon"]
tldr:
  - "Skyfall is a local-first macOS computer-use agent that reads your screen and plans actions locally."
  - "It relies on Apple Core AI and models like Gemma, running entirely on-device without cloud inference."
  - "The software is in alpha and currently requires setup on Apple Silicon hardware with macOS."
whyItMatters: "Skyfall represents a growing push toward fully local, privacy-preserving desktop agents that eliminate cloud data dependencies by leveraging specialized hardware like the Apple Neural Engine."
sourceName: "GitHub"
sourceUrl: https://github.com/PycKamil/skyfall
sources:
  - label: "GitHub Repository"
    url: https://github.com/PycKamil/skyfall
  - label: "Official Website"
    url: https://skyfallmac.github.io
toolMeta:
  pricing: open-source
  difficulty: advanced
  bestFor: "Local macOS desktop automation and privacy-focused screen agents"
  demoUrl: https://skyfallmac.github.io
  repoUrl: https://github.com/PycKamil/skyfall
---
## Overview of Skyfall

Skyfall is an open-source, local-first computer-use agent built for macOS. It lives in the menu bar, allowing users to type or speak requests, review proposed actions, and execute desktop automation without sending screen frames, transcripts, or prompts to the cloud.

## Architecture and Local Execution

The agent runs entirely on-device by executing planning and screen understanding through models installed locally on Apple Silicon. It utilizes LiteRT-LM and Apple Core AI support, running models like Gemma on the Apple Neural Engine. Vision grounding assists with UI controls that standard accessibility trees cannot expose, while optional voice inputs can be handled via local models like Parakeet TDT or Apple's SpeechAnalyzer.

## Privacy and Safety Controls

Design goals for Skyfall explicitly reject hosted inference endpoints to protect user privacy. Key security mechanics include:
- **Explicit Permission:** Skyfall prompts users before acting in an app, offering options such as Allow Once, Always Allow, or Just Show Me.
- **Irreversible Action Checks:** The system always confirms high-risk or irreversible actions before proceeding.
- **Local Loopback:** Model inputs never touch hosted services after initial model downloads.

## Practical Takeaways for Developers

- **Alpha Warning:** Skyfall currently runs on nightly builds of LiteRT-LM and Apple Core AI support, meaning developers should expect bugs and breaking changes.
- **Model Downloads:** Initial setup downloads required assets, such as the Gemma Core AI model (~3.2 GB) and optional voice models, using locked checksum verification and disk-space checks.
- **Installation:** Available via manual build scripts or Homebrew cask installation for compatible macOS setups.
