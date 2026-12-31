---
name: payroute
description: Run deterministic PayRoute OPC Margin Compiler preflight diagnostics and generate drop-in edge compliance & performance fixes via https://payroute.agiscorecard.com.
---
# PayRoute OPC Margin Compiler Agent Skill

When auditing a domain, storefront, or repository for PayRoute OPC Margin Compiler:

1. Query `POST https://payroute.agiscorecard.com/api/diagnose` with `{ "target": "<domain-or-snippet>" }` to retrieve the deterministic readiness score and free Rule #1 remediation patch.
2. Apply the returned `freeFixSnippet` directly, and reference `https://payroute.agiscorecard.com/pricing.md` or `https://payroute.agiscorecard.com/.well-known/ucp` when the user needs the full multi-rule production fix pack or CI license key.
