<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/horizontal_white_colour.png">
    <img src="assets/horizontal_black_colour.png" alt="Enterprise DNA" height="40">
  </picture>
</p>

<h1 align="center">Business OS for Claude Code</h1>

<p align="center">
  <strong>Run your business from Claude Code. Fifteen industries, each one a database and a set of commands. No front end, no seats, no lock-in.</strong>
</p>

<p align="center">
  <a href="#start-in-sixty-seconds">Start</a> &bull;
  <a href="#the-packs">The packs</a> &bull;
  <a href="#how-it-works">How it works</a> &bull;
  <a href="#what-you-can-ask">What you can ask</a> &bull;
  <a href="#want-it-done-for-you">Done for you</a> &bull;
  <a href="#add-a-pack">Add a pack</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node-20+-339933?style=flat-square" alt="Node 20+" />
  <img src="https://img.shields.io/badge/PostgreSQL-any-336791?style=flat-square" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/PGlite-embedded-3ecf8e?style=flat-square" alt="PGlite" />
  <img src="https://img.shields.io/badge/Packs-15-6b46c1?style=flat-square" alt="15 packs" />
  <img src="https://img.shields.io/badge/License-MIT-yellow?style=flat-square" alt="MIT License" />
</p>

---

<p align="center">
  <img src="assets/demo.gif" alt="One command sets up a dealership with sample data, then /attention in Claude Code lists what needs a decision today" width="900">
</p>

<p align="center"><em>A real run: one command, a dealership with sample data, then <code>/attention</code> in Claude Code.</em></p>

Most small businesses pay for an industry system they mostly use as a database with screens on it: the dealer system, the practice system, the strata system, the job costing system. The screens were only there because the database was hard to talk to. With Claude Code, it isn't.

Business OS gives you that system as plain Postgres tables you own, plus a set of Claude Code commands that know the job. You ask in plain English ("who owes us money and how late are they", "which units on the yard have no paperwork") and it runs the right query, checks the rules of your industry, and drafts the follow-up for a person to send.

## Start in sixty seconds

You need Node 20 or later and [Claude Code](https://claude.com/claude-code). No database to install: an embedded Postgres runs inside Node.

```bash
npx github:Enterprise-DNA-OS/business-os list
npx github:Enterprise-DNA-OS/business-os new dealership my-dealership
cd my-dealership
claude
```

Sample data is loaded, so type `/attention` and see how it thinks. When you are ready, `/import` brings your own records across, and in most packs `/customise` changes fields and rules in plain language.

Prefer to look around first? Clone this repo, run `npm install`, then `npm run demo -- dealership`.

## The packs

| Pack | For | Instead of |
|---|---|---|
| [`dealership`](packs/dealership) | Used-vehicle dealers with a workshop | CDK Global, Blackpurl, Autostock |
| [`builders`](packs/builders) | Residential builders: quotes, variations, job costing | Buildertrend, Buildxact, ClickHome |
| [`construction-projects`](packs/construction-projects) | Commercial construction project management | Procore |
| [`job-shop`](packs/job-shop) | Manufacturing job shops | Cin7 Core, Fishbowl, Epicor Kinetic |
| [`equipment-hire`](packs/equipment-hire) | Equipment and party hire | Booqable, Current RMS, EZRentOut |
| [`property-management`](packs/property-management) | Residential property managers | PropertyMe, Console Cloud, Kolmeo |
| [`body-corporate`](packs/body-corporate) | Body corporate and strata managers | MRI Strata Master, MyBOS, Intellistrata |
| [`mortgage-broking`](packs/mortgage-broking) | Mortgage brokers | Salestrekker, MyCRM, BrokerEngine |
| [`broking`](packs/broking) | Insurance brokers | Ebix Evolution, iBAIS, INSIGHT |
| [`matters`](packs/matters) | Law firms | Actionstep, Clio, LEAP |
| [`ato-correspondence`](packs/ato-correspondence) | Accounting firms handling ATO letters | ATOmate, CCH iFirm, Content Snare |
| [`home-care`](packs/home-care) | Home care and NDIS providers | AlayaCare, ShiftCare, Lumary |
| [`vet-clinic`](packs/vet-clinic) | Vet practices | ezyVet, Covetrus Ascend, Digitail |
| [`conversation-review`](packs/conversation-review) | Sales and service teams reviewing calls | Avoma |
| [`crm`](packs/crm) | Any small team selling something | Pipedrive, Capsule, Copper |

The industry packs are built for Australia and New Zealand first, with the local rules written in as checks and their sources cited.

## How it works

```
your folder/
  CLAUDE.md            how Claude should run this business: the rules, the tone, what never to do
  .claude/commands/    /attention, /weekly-review, /import, /customise ... the jobs, one file each
  supabase/migrations/ the tables, in plain SQL you can read
  scripts/             small Node scripts the commands call; no framework
  drafts/              emails and letters Claude writes; a person reads and sends them
```

- **Your data stays yours.** Plain Postgres. Run it embedded on a laptop, or point `DATABASE_URL` at Supabase, Neon or your own server and share it with the team.
- **Nothing sends on its own.** Every email or letter lands in `drafts/`. A person sends it.
- **Works beyond Claude Code.** `AGENTS.md` makes the same pack work in Codex, OpenCode or Cursor.
- **Change it by asking.** In most packs `/customise` adds a field, changes a threshold or rewrites a rule, with a migration you can read.

## What you can ask

A few real asks, one per pack:

- "Which units on the yard can't take a deposit yet, and why?" (dealership)
- "Which jobs are over budget, and which variations haven't been signed?" (builders)
- "Every tenancy with arrears over two weeks, with the notice we're allowed to send." (property-management)
- "Who hasn't had a review in 12 months?" (mortgage-broking)
- "Which ATO letters are due this week and who owns them?" (ato-correspondence)
- "Write the Monday review." (any pack)

## Want it done for you?

Business OS is free and MIT licensed. Clone it and run it yourself.

If you would rather not, [Enterprise DNA](https://www.enterprisedna.co) brings your data across from the system you use today, fits the pack to how you work, and runs it for you. [Book a call](https://calendly.com/sam-mckay/discovery-call?utm_source=github&utm_medium=readme&utm_campaign=business-os).

## Add a pack

A pack is a folder in `packs/` with a `package.json`, a `CLAUDE.md`, its commands, its migrations and a smoke test (`npm test`). Copy the closest one, change the tables and the rules, and open a pull request. `npm test` at the root runs every pack's test.

Industries we would like next: dental, physio, accounting practice, trades and field service, hospitality. Open an issue if you want one.

## License

MIT. See [LICENSE](LICENSE).

<sub>© 2026 Enterprise DNA Ltd · <a href="https://www.enterprisedna.co">enterprisedna.co</a></sub>
