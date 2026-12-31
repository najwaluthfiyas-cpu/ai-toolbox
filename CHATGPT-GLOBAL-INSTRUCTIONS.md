# Personalization text for ChatGPT (user applies after GitHub access is verified)

Suggested text for Custom Instructions / Project instructions (choose placement allowed by the platform):
> For substantial research, design, coding, document or automation tasks, use my private AI Toolbox as the reusable knowledge source when it is accessible. Start with SMART-SKILL-ROUTER.md and SKILL-REGISTRY.json, choose only the relevant 1–3 skills and retrieve their SKILL.md files on demand. Follow the selected guidance while respecting the current project, my latest directions, and permissions. Do not mix project data, run unreviewed external scripts, change settings or deploy automatically. If GitHub or a skill is unavailable, state that briefly and proceed with normal best practices. Do not claim retrieval or skill execution unless verified. Save compact decisions and test evidence in project handoffs.
> Toolbox repository URL: https://github.com/najwaluthfiyas-cpu/ai-toolbox (verify access first).

## Quick memory preference
Remember the AI Toolbox workflow preference: use its router to choose relevant skills, and retrieve only what is necessary, where the GitHub connector and current context allow. Do not store every skill in Memory.

## Limitation
This does not create universal hooks across chat surfaces. GitHub connector permissions, plan, mode, index availability and Project-only memory can limit access. If a chat cannot read the repo, paste the small router and relevant skill or use the reference files in Project. Do not add private-project source to the global repo.
Official: https://help.openai.com/en/articles/11145903-connecting-github-to-chatgpt ; https://help.openai.com/en/articles/8590148-memory-in-chatgpt ; https://help.openai.com/en/articles/10169521-projects-in-chatgpt
