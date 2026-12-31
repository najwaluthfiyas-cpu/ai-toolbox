---
name: integration-and-automation
description: Design or test API, MCP, connectors, local automation and cross-agent handoffs with least privilege and failure recovery.
---

# Integration And Automation

## Workflow
1. Define input, output, authorization and trigger. Separate a read-only lookup from a write/deploy action.
2. Check official docs for provider, plan, authentication, rate limits, API scope, and local/cloud differences. Use existing integrations when suitable.
3. Prefer idempotent, time-bounded polling or explicit status markers. Handle retries, timeouts, duplicates, failures and cancellation.
4. Never connect arbitrary MCP, run external installer/hook, expose credentials or enable persistent access without review and authorization. Use sandbox/mock data.
5. Test failure cases and document rollback, cost and monitoring. Report confirmed state rather than desired state.
## References
modelcontextprotocol/servers, openai/plugins, official connector docs. Reference only until configuration and permissions are reviewed.
