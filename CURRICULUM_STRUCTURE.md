# Curriculum structure

Original academy text. Not copied from a vendor course. Version string on courses is `1.0.0`.

Verified counts on 2026-11-28 by importing `src/lib/academy/curriculum.ts`: 14 schools, 14 courses, 49 lessons, 46 exam questions.

Each course has a summary, objectives, prerequisites, difficulty, minutes, tier, lessons (objectives, body, one knowledge check), and a final exam with a pass percent.

| Code | School | Course | Tier | Lessons | Pass |
|---|---|---|---|---|---|
| A | AI Foundations | ai-foundations | free | 6 | 70 |
| B | Professional Prompt Engineering | prompt-engineering | pro | 6 | 75 |
| C | ChatGPT and OpenAI | chatgpt-openai | pro | 3 | 75 |
| D | Google Gemini | google-gemini | pro | 3 | 75 |
| E | Google AI Studio | google-ai-studio | pro | 3 | 75 |
| F | Anthropic Claude | anthropic-claude | pro | 3 | 75 |
| G | xAI Grok | xai-grok | pro | 3 | 75 |
| H | DeepSeek | deepseek | pro | 3 | 75 |
| I | Microsoft Copilot | microsoft-copilot | pro | 3 | 75 |
| J | AI Application Builders | ai-builders | professional | 4 | 80 |
| K | AI Coding and Software Engineering | ai-software-engineering | pro | 3 | 75 |
| L | AI Agents and Automation | ai-agents | professional | 3 | 80 |
| M | AI Business and Entrepreneurship | ai-business | professional | 3 | 80 |
| N | Advanced AI Professional | advanced-ai | professional | 3 | 85 |

Provider schools teach the difference between a consumer product and an API. They do not print context windows or prices. Students are told to read the official page for the exact identifier and date it.

Builder lessons are platform-specific. A capability named for one builder is not applied to another.

Question formats in V1 are single-choice knowledge checks and exams. Practical work is a written submission with an automated structural rubric (`minChars`, required phrases), not a claim that the writing was graded by a person unless an instructor later reviews it.

Default thresholds in the product brief (70 / 75 / 80 / 85) are the course `pass_percent` values above. An editor can change a course’s threshold in the curriculum editor. That edit is not a silent rewrite of an already issued certificate; certificates store the curriculum version at issue time.
