# AgentOps Lab: 9-minute pitch script

**What this is:** a click-by-click script for the version that is live on Vercel. Each section has:
- **Click**: what to do on screen.
- **Say**: talking points you can read nearly word for word.
- **Roadmap**: points about what we will add (registry, gateway, governance depth, FinOps). These are not built yet, so present them as "what's next", not as working features.

**Timing:** target 8:10, which leaves about 50 seconds of buffer under the 9-minute limit.

**The question to answer, in the client's words:** *How do we operationalize the automation, monitoring and deployment of agents?*

---

## Before you start (2 minutes, off the clock)

- Open the Vercel link at about 1440 × 900, light theme.
- Click **Reset demo** at the bottom of the sidebar, then go back to the landing page.
- Close the Coach panel with `?` so the screen is less busy.
- Present **without** the guided demo. Every module now opens directly from the sidebar, so you can jump anywhere.
- Keep this script on a second screen.

---

## Where each of the 8 required topics shows up

| # | Topic the client asked for | Where you show it | Time |
|---|---|---|---|
| 1 | Agentic governance (incl. security) | 5 Govern + roadmap | 1:30 |
| 2 | Agentic Ops | 3 Trace + Deploy monitoring | 0:40 |
| 3 | Agentic development process | 4 Evaluate + 6 Deploy pipeline | 1:20 |
| 4 | Agent / asset registry | Bring Your Own Agent + agent switcher + roadmap | 0:35 |
| 5 | Versioning | 2 Version | 0:40 |
| 6 | FinOps | Playground tokens + Trace loop + roadmap | 0:30 |
| 7 | Agent gateway | Tech stack (LiteLLM gateway) + roadmap | 0:30 |
| 8 | Development framework | 1 Build + landing "Swap agent" | 0:45 |

---

## 0:00–0:35 · Opening (landing page)

**Click:** Landing page. Click **Swap agent** once on the Agent Contract diagram.

**Say:**
- "Agents are easy to build and hard to run. This project isn't about building agents. It's about how an organisation operationalizes them: the automation, the monitoring and the deployment."
- "This is AgentOps Lab, a Lab in a Box for agents. It follows the same format as the open-devsecops curriculum (Git, DevOps, DevSecOps, DataOps): short chapters, each with a lesson, a hands-on lab, a quiz and a survey. Think of it as the next topic in that course."
- "It's for anyone new to agents, from high-school students to university classes to engineering teams at large companies. It's built only on open-source industry-standard tools, and it runs on a laptop for $0."
- *(after Swap agent)* "Any agent plugs in, because we standardise on a contract, not on a framework."

## 0:35–0:50 · Learning path

**Click:** **Start learning** → keep the Developer track → **Set up my lab** (it takes about 3 seconds) → you land on the Learning path.

**Say:**
- "Like Lab in a Box, setup is one command on the learner's laptop. An instructor can also spin up environments for a whole class, which we'll see at the end."
- "The path follows the agent lifecycle. Learners can open any module in any order."

## 0:50–1:35 · Development framework (topic 8): 1 Build

**Click:** Sidebar → **1 Build** → Lab tab → chip **Insert calculator tool** (it types the code) → flip **Developer / Low-code** to show the same agent as blocks → point at the `agent.yaml` panel.

**Say:**
- "Developers write code in a real editor. Low-code users drag blocks. Both produce the same `agent.yaml`."
- "The development framework is a **contract**:
  - an `agent.yaml` manifest,
  - an `/invoke` endpoint,
  - tools exposed over **MCP**, the open tool standard,
  - traces in **OpenTelemetry** format."
- "Any framework that honours the contract can be managed the same way: LangGraph, CrewAI, the OpenAI Agents SDK, Google ADK, Pydantic AI. Big organisations rarely standardise on one framework, so they standardise on the contract."
- Best practices to mention:
  - start with an agent charter (purpose, users, tools, data, risks)
  - keep everything as code in git
  - narrow, typed tools
  - low temperature

**Roadmap:** a framework picker that rewrites the same agent in LangGraph or CrewAI, with the contract checklist staying green.

## 1:35–2:00 · First run (Playground)

**Click:** Sidebar → **Playground** → chip **Convert 5 miles to km**. It answers **7.5 km**, which is wrong (the right answer is 8.05).

**Say:**
- "Version 1 picked the wrong tool. In production this is the everyday problem: the agent works, but it's wrong."
- "Notice the step list on the right, plus tokens and latency for every run. That's the raw material for both Ops and FinOps."

## 2:00–2:40 · Versioning (topic 5): 2 Version

**Click:** Sidebar → **2 Version** → chip **Add rule: always use tools for numbers** → **Save as v2** → chip **Compare v1 ↔ v2** → (optional) **Roll back to v1**, then **Undo** in the toast.

**Say:**
- "We version the **whole agent bundle**, not just the code:
  - the prompt,
  - the model, pinned by digest,
  - temperature,
  - tools and their versions,
  - guardrail policy,
  - the eval dataset it was tested on."
- "Versions are immutable and use semantic versioning: a behaviour change like this one is a major bump."
- "Rollback takes seconds because every version is saved."
- Industry practice:
  - prompts live in a prompt registry (MLflow, Langfuse), not hard-coded strings;
  - every production answer can be traced back to the exact version that produced it.

**Roadmap:** environments (dev / staging / prod) as **pointers** to versions, so rollback is moving a pointer, not redeploying.

## 2:40–3:10 · Testing in the development process (topic 3, part 1): 4 Evaluate

**Click:** Sidebar → **4 Evaluate** → jump to **Run & compare** → **Run eval on v1 and v2**. v1 scores **0.62** (6 of 10 cases), v2 scores **0.87** (9 of 10).

**Say:**
- "'It feels better' isn't evidence. A golden dataset scores every version on the same cases, with code checks plus an LLM judge."
- "In the pipeline this is a **required check**, just like unit tests. The threshold is 0.80."

## 3:10–4:40 · Governance and security (topic 1): 5 Govern. This is the longest beat.

**Click:** Sidebar → **5 Govern** → fire the prompt-injection attack chip. It leaks because the rule is off. → switch on **Prompt injection** → fire the same attack again. It's blocked. → fire the email attack to show **PII redaction**. → point at the **audit log** on the right.

**Say (the core message):** "Governance is not a document, it's **controls that are enforced**. Security constraints are enforced in three places:
- in the **pipeline** before release,
- at **runtime** on every call,
- in the **audit trail** afterwards."

**Say (what's on screen):**
- "Small models are easy to talk out of their rules, so safety can't live in the prompt. Guardrails run outside the model."
- "Guardrails are declared in `agent.yaml`, so they're versioned and reviewed like code."
- "Every decision, whether blocked, redacted or allowed, is logged with its trace."

**Roadmap: say it as 'here's how this grows', about 40 seconds:**
- **Risk tiers.**
  - Four questions: does the agent act or only answer, what data does it touch, who uses it, can mistakes be undone?
  - The answers give a low, medium or high tier, and the tier decides the required controls.
  - Example: a Helpdesk agent that can **reset passwords** is high risk.
- **Least privilege.**
  - Every agent has its own identity (SPIFFE workload identity, short-lived tokens).
  - Each agent gets only the tool scopes it needs (read, write, or approve-required).
  - No shared API keys. Secrets come from a secret manager (OpenBao) through the gateway, never from the prompt.
- **Human approval** for irreversible actions: "reset the CEO's password" waits for a person to approve.
- **Policy as code** with **Open Policy Agent (Rego)**: versioned, reviewed, and evaluated on every call.
- **Treat retrieved text as untrusted.** Instructions hidden inside a support ticket are still prompt injection.
- **Step and loop limits, plus a network egress allow-list.**
- **Red-team suite** (promptfoo, garak), tagged with the **OWASP Top 10 for LLM Applications 2025**:
  - LLM01 prompt injection
  - LLM02 sensitive information disclosure
  - LLM03 supply chain
  - LLM06 excessive agency
  - LLM10 unbounded consumption
- **Compliance mapping**, so auditors see controls in their own language:
  - **NIST AI Risk Management Framework** (Govern, Map, Measure, Manage)
  - **ISO/IEC 42001** (AI management systems)
- Open-source tools to name: OPA, NeMo Guardrails, Guardrails AI, Presidio, IBM Granite Guardian, LLM Guard, garak, Keycloak, SPIFFE/SPIRE, OpenBao.

## 4:40–5:30 · Development process (topic 3, part 2): 6 Deploy

**Click:** Sidebar → **6 Deploy** → chip **Try deploying v1**. It fails at the **eval gate** (0.62 < 0.80) and production isn't changed. → chip **Deploy v2**. It goes live.

**Say:**
- "This is the agentic development process. Every change goes through the same automated pipeline, and a weak version can't reach users. Nobody has to remember to run the evals."
- "It's the **same pipeline pattern as Lab in a Box Topic 3**: their Jenkinsfile runs Checkout → Build → SonarQube → push → Trivy scan → Deploy. We add three agent-specific stages:
  - an **eval gate**,
  - a **red-team suite**,
  - a **policy gate** that reads the agent's risk tier."

**Roadmap: the full process:**
- **Plan**: an agent charter plus a threat model.
- **Build, version, evaluate.**
- **Review**: a **pull request** with **CODEOWNERS**. The agent owner and security must both approve high-risk changes.
- **Checks on every PR**, all open source:
  - schema validation and unit tests
  - eval regression
  - red-team
  - SAST (SonarQube CE, Semgrep)
  - **secret scanning** (Gitleaks)
  - dependency and image scan (Trivy)
  - SBOM including the model (Syft)
  - image signing (Cosign)
  - policy gate (OPA)
- **Staged release**: register the version → staging → smoke eval → **canary 10%** → production.
- **Operate, improve, retire.**

## 5:30–6:10 · Agentic Ops (topic 2): Deploy monitoring + 3 Trace

**Click:** Point at the live **monitoring** card on Deploy (requests per minute, p95 latency). → Sidebar → **3 Trace** → chip **Open the slow trace** (Trip Helper, 3.4 s) → pick the root cause **"The agent loops on the same tool call"** → chip **Compare with v2 trace** (1.1 s).

**Say:**
- "Ops for agents means watching agent-specific signals, not just CPU. Here's the trace waterfall: `get_weather` is called three times with the same arguments. That's a classic agent loop."
- "Traces use **OpenTelemetry**, so any backend can read them (Langfuse, Jaeger, Grafana) without changing the agent."
- Golden signals to name:
  - p95 latency
  - loop rate
  - error and tool-error rate
  - online eval score on sampled production traffic
  - guardrail block rate
  - tokens per task

**Roadmap:**
- An **SLO** per agent (for example p95 under 2 s), with alerts on error-budget burn.
- Every alert has a **runbook**.
- One-click recovery to the last healthy version.
- Every incident becomes a new eval case, so CI catches it next time.
- Tools: Prometheus + Alertmanager, Grafana.

## 6:10–6:40 · FinOps (topic 6): same trace, plus the model chip

**Click:** Stay on the Trace (or go back to Playground and point at **"312 tokens · $0.00"**). → Open the **model chip** in the top bar: "All models run locally. Cost stays $0.00."

**Say:**
- "FinOps here doesn't mean charging anyone. The lab is free. It means **measuring and controlling the resources each agent uses**: tokens, model calls and compute time."
- "That loop we just found used **three times the tool calls and twice the tokens** of the fix. At scale that's real money on hosted models, and on a shared classroom machine it slows everyone down."
- "The useful unit is **tokens per successful task**, not total tokens."

**Roadmap:**
- Usage per agent, per team and per learner, all collected at the gateway.
- **Daily quotas per learner**: warn at 80%, pause at 100%.
- A **waste finder** for loops and retries.
- **Right-sizing**: route simple requests to the smallest model, cache repeated answers, trim prompts.
- Every saving is **re-checked against the evals**. "Use the tiniest model for everything" drops quality below 0.80 and gets rejected. Right-size, don't down-size.
- An illustrative "if this ran on a hosted model" estimate.
- Tools: Langfuse usage tracking, LiteLLM quotas, OpenCost, and the FinOps Foundation **FOCUS** spec.

## 6:40–7:15 · Agent and asset registry (topic 4): Bring Your Own Agent

**Click:** Sidebar → **Bring Your Own Agent** → chip **Recipe Bot** sample → the contract check runs → **Make it my active agent** → open the **agent switcher** in the top bar.

**Say:**
- "You can't govern what you can't see. When a new agent comes in, it's checked against the contract and added to the inventory. Every module now works with it."
- "That inventory is the **registry**. The rule is: if it isn't registered, it can't run."

**Roadmap:**
- An **agent card** for every agent, in the open **A2A Agent Card** format:
  - owner and team
  - risk tier and data classification
  - tools and model
  - endpoint
  - eval score and last red-team date
- **Asset registry** for everything agents depend on:
  - models (licence, publisher, pinned digest)
  - MCP tool servers (publisher, version, scope, signature)
  - prompts, datasets and policies
- **Lineage**: this production version came from this commit, prompt, model, dataset and these approvals.
- **Lifecycle**: proposed → in review → approved → production → deprecated → retired, with a review every 90 days.
- **Shadow agents**: agents nobody registered still show up as traffic at the gateway, and get quarantined.
- Tools: Backstage software catalog, MLflow registry, A2A agent cards, Harbor for images.

## 7:15–7:45 · Agent gateway (topic 7): Tech stack

**Click:** Sidebar → **Tech stack** → click the **Model gateway (LiteLLM)** box in the diagram.

**Say:**
- "Every model call in the lab already goes through one gateway: LiteLLM gives every model the same API, local or hosted."
- "An **agent gateway** extends that to **every** call an agent makes, whether to models, to MCP tools or to other agents. Identity, policy, limits and logging are enforced in one place, so each agent doesn't have to get them right."
- "Everything on this page is open source and runs on a laptop."

**Roadmap:**
- The gateway's filter chain, in order:
  1. authenticate (Keycloak / SPIFFE)
  2. authorize against the registry + OPA
  3. rate limit
  4. quota
  5. input guardrails
  6. route with **fallback model**
  7. output guardrails
  8. log a trace and a usage record
- A **kill switch** stops a misbehaving agent everywhere, in seconds, without a redeploy.
- Unregistered tools get **403**, floods get **429**, and a model outage falls back to a smaller model.
- Tools: **agentgateway** (Linux Foundation, built for MCP and A2A) plus **LiteLLM** for model routing; Envoy AI Gateway as an alternative.
- The gateway is also where Ops and FinOps get their data.

## 7:45–8:10 · Close (Admin, then the answer)

**Click (optional, 10 seconds):** Sidebar → **Admin console** → **Environments** → **Spin up environment** for 6 learners.

**Say (the one-line answer):**
"So, how do we operationalize agents? The same way we operationalize software, plus three agent-specific layers.
- Everything is **code in git** (framework + contract).
- Every change goes through a **gated pipeline** (development process + versioning).
- Every agent and tool is **registered** before it can run.
- Every call goes through **one gateway** that enforces **governance, identity and quotas**.
- Every run is **traced and measured** in production (Ops + FinOps)."

"That covers all eight topics: governance, Ops, development process, registry, versioning, FinOps, gateway and framework. Built on open standards (MCP, A2A, OpenTelemetry, OCI), entirely open source, and delivered as a Lab in a Box that an instructor can spin up for a class. Thank you."

---

## Likely questions, with short answers

- **"Why not just pick one framework?"** Organisations end up with several. A contract (manifest, endpoint, MCP tools, OpenTelemetry) lets governance, registry and gateway work across all of them.
- **"What stops an agent doing something harmful?"** Controls outside the model:
  - least-privilege tool scopes
  - human approval for irreversible actions
  - guardrails at the gateway
  - step limits
  - a kill switch
  - and we prove they work with a red-team suite in CI.
- **"How is this different from DevSecOps?"** It's the same pipeline plus agent-specific stages (evals, red-team, policy gate) and two agent-specific systems: a registry of what may run, and a gateway every call goes through.
- **"Does it cost anything?"** The lab runs on local open models through Ollama, so $0. FinOps teaches the habits (quotas, tokens per task, right-sizing) that matter once you use hosted models.
- **"Is everything really open source?"** Almost everything uses an OSI licence.
  - Exceptions in today's stack: Llama Guard (Llama Community License) and GitHub Actions (a hosted service).
  - The roadmap swaps them for IBM Granite Guardian (Apache-2.0) and Jenkins (MIT), which also matches Lab in a Box.
- **"How would a company adopt this?"** Start with the registry and gateway, because they give visibility and one enforcement point. Then add the pipeline gates and the per-tier policy packs.
- **"Which standards do you align with?"** MCP, A2A, OpenTelemetry GenAI conventions, OCI, OWASP Top 10 for LLM Applications, NIST AI RMF, ISO/IEC 42001.

## If something goes wrong

- **A page looks stuck or shows old data:** Reset demo, then jump straight to the module from the sidebar. Nothing is locked any more.
- **Running long:**
  - Skip Evaluate; the Deploy eval gate makes the same point.
  - Skip the Admin spin-up.
  - Each saves about 30 seconds.
- **Wi-Fi is down:** the app makes no network calls once loaded, so keep the tab open.
