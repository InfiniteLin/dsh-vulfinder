# Security Policy

## Intended use

`dsh-vulfinder` orchestrates autonomous vulnerability discovery. It is built for
**authorized** security testing only — pentests, CTFs, internal benchmarks, and
targets you own or have written permission to test.

Every task carries an explicit `scope`. The runtime enforces that scope on HTTP
requests (host-level, re-checked on every redirect hop), on file tools (confined
to the task `workspace/`), and on command working directories. Scope enforcement
is a guardrail, not a substitute for authorization: **you** are responsible for
pointing the tool only at systems you are allowed to test.

Do not use this project to attack systems without permission. Doing so is
illegal in most jurisdictions and is not a supported use of this software.

## Reporting a vulnerability in this project

Please do **not** open a public issue for security problems in `dsh-vulfinder`
itself (for example: a scope-check bypass, a `workspace/` path escape, an
evidence-integrity flaw, or command execution wider than the task authorization).

Report it privately through GitHub's
[Security Advisories](https://docs.github.com/code-security/security-advisories/guidance-on-reporting-and-writing-information-about-vulnerabilities/privately-reporting-a-security-vulnerability)
for this repository, or contact the maintainer directly.

Include:

- affected version or commit,
- the exact configuration and tool call that triggers the issue,
- observed vs. expected behaviour,
- a minimal reproduction if one is possible.

## Scope of this policy

In scope:

- bypassing `scope` host checks or the redirect re-validation,
- escaping the task `workspace/` through file tools or `run_command` cwd,
- reading files outside `task_dir` through the Planner read-only tools,
- role-tool confusion (a Planner executing Worker/Verifier-only tools),
- `owner.lock` races that let two schedulers write the same task,
- secret material leaking into evidence, reports, or logs.

Out of scope:

- findings produced *by* the tool against a target (those belong to the target's
  maintainers, not to this project),
- missing hard-coded command allowlists (`run_command` is deliberately
  authorization-driven — see the "安全边界" section of the README),
- anything requiring the operator to deliberately disable the scope checks,
- denial of service through intentionally huge tasks or budgets.

## No warranty

This software is provided "as is", without warranty of any kind. See
[LICENSE](LICENSE).
