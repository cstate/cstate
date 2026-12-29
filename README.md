

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="images/cstate-wordmark-light.svg?sanitize=true"><img src="images/cstate-wordmark.svg?sanitize=true" width="320" height="auto" alt="cState"></picture></p>


> cState tells you when something needs attention and keeps the right people informed. It is status pages for your users and your team, uptime checks that update those pages, alerts, and iPhone and Mac apps that also watch your Macs and coding agents. This repository is **cState Pages**: the free, open-source generator that turns Markdown files into a static status page you host anywhere.


<p>
<a href="https://github.com/cstate/cstate/releases"><img src="https://img.shields.io/github/release/cstate/cstate/all.svg?style=flat-square" alt="GitHub release" /></a>
<img alt="GitHub Repo stars" src="https://img.shields.io/github/stars/cstate/cstate?label=Star%20Repo&style=social">
<a href="https://github.com/ivbeg/awesome-status-pages"><img src="https://cdn.rawgit.com/sindresorhus/awesome/d7305f38d29fed78fa85652e3a63e154dd8e8829/media/badge.svg" alt="Awesome status page" /></a></p>

The website, [cstate.app](https://cstate.app), has the [setup guide](https://cstate.app/pages/setup/), the [documentation](https://cstate.app/docs/), the [app downloads](https://cstate.app/download/) and a list of [what people use cState for](https://cstate.app/use/).

## What cState is

| Part | What it does | Where |
| --- | --- | --- |
| **cState Pages** | Public and private status pages from Markdown: incidents, maintenance, history, 19 languages, RSS, Atom and a read-only JSON API. Free, MIT, no database. | This repository · [cstate.app/pages](https://cstate.app/pages/) |
| **cState Monitor** | HTTP, API, TCP, ping and heartbeat checks. Opens an incident when a check fails, closes it on recovery, and posts to Slack. Open source, self-hosted on Linux or Docker. | [cstate/monitorbot](https://github.com/cstate/monitorbot) · [cstate.app/monitor](https://cstate.app/monitor/) |
| **cState Widgets** | A status badge, a notice and a floating card for your own site. | [cstate.app/widgets](https://cstate.app/widgets/) |
| **Apps** | iPhone, iPad and Mac apps. See the next section. | [cstate.app/app](https://cstate.app/app/) |

v7 adds operational records next to incidents: changelog, release notes, roadmap, experiments, decisions, evaluations and AI agent run reports.

## Apps for iPhone, iPad and Mac

The [cState apps](https://cstate.app/app/) put your status page, your checks and your Macs in your pocket.

* **Know first.** A failed check alerts your iPhone and your Mac. Acknowledge it, post the update to your status page and resolve it from the phone.
* **Watch your Macs from anywhere.** Temperature, fan speed, power and battery of each Mac, with a heat alert and remote restart. [How it works](https://cstate.app/use/mac-temperature-on-iphone/)
* **Keep a Mac awake while coding agents work.** It stays awake while Claude Code, Codex or another agent runs, also with the lid closed, and sleeps after. [How it works](https://cstate.app/use/keep-mac-awake-for-coding-agents/)
* **See your agents and what they cost.** Which agents run on each Mac, what finished, what waits for your approval, and the AI spend per day. [How it works](https://cstate.app/use/ai-spend-for-coding-agents/)

Get them: [iPhone and iPad](https://cstate.app/download/ios/) · [Mac](https://cstate.app/download/macos/). The apps are in preview. The keep-awake part is available today as [Sleep Switch](https://github.com/mistermantas/macos-sleep-switch), a free open-source Mac app.

The current v7 development source includes optional subscriptions, static metrics/upstream data, all-kind offline authoring and companion operator workflows. [Local setup and verification](documentation.md) separates current source from published v7-r1/stable artifacts. The public site still needs only Hugo; no MonitorBot account or credentials are required.

You can support the creator of this project by starring, sharing, using cState and/or [financially supporting the author](https://github.com/sponsors/mistermantas). Thank you!


## Sponsors

[You can sponsor cState by sponsoring the main developer of the project, @mistermantas](https://github.com/sponsors/mistermantas).

## Examples 🥳

### Official

* [**Example site**](https://cstate.app/examples/)
* [Source code of the example cState site](https://github.com/cstate/example)

### More examples from the internet

* [Chocolatey](https://status.chocolatey.org/)
* [sr.ht](https://status.sr.ht/)
* [Content Ignite](https://status.contentignite.com/)
* [FSCI](https://status.fsci.in/)
* [Testing Farm](https://status.testing-farm.io/)

*Want your status page here? [Create a PR](https://github.com/cstate/cstate/edit/master/README.md)!*

## Contents 🔍

+ [Sponsors](#sponsors)
+ [Examples](#examples-)
+ [Features](#features-)
+ [Getting started](#getting-started-)
+ [Updating](#updating-)
+ [FAQ](#faq-)
+ [Contribute](#contribute-)
+ [License](#license-)


## Features 😎

**NEW:** [HTML Embed now in version 2. Check it out!](https://github.com/cstate/html-embed)



<a href="https://github.com/cstate/html-embed"><img src="https://github.com/cstate/html-embed/raw/main/images/preview.svg?sanitize=true" alt="cState HTML embed lets you add a dot indicator or show an alert if your cState status page has active issues"></a>


Fast.

* Fast to load. Minimal JS. No CSS dependencies either. The `classic` skin is written for old browsers too, back to Internet Explorer 9.
* Fast to create incidents and operational records. Use Markdown, the command line, or a CMS-style admin workflow.
* Stays fast. Hugo & Golang can build a site with thousands of entries in seconds.

Nice.

* Focused, adaptable design. Auto dark mode. Easy customization from one file (or settings page). Statistical calculations show the key take-away (e.g., time spent fixing an issue).
* Fit for any language. With built-in support for English, German, French, Italian, Lithuanian, Macedonian, Dutch, Portuguese, Turkish, and Tagalog. See here
* All incidents and records, sorted. Link incidents, experiments, evals, releases, decisions, and agent reports to systems/categories.

Free.

* Free hosting. Host on supported platforms like Netlify or manage cState yourself. See here
* Free your data. Use RSS or the read-only API to create custom HTML/JS integrations or simply embed the built-in badges/shields.
* Free for developers to expand upon. Integrate monitoring, link to other systems, change any text or style, create custom pages, and more.

**Monitoring.** The page is static, so it does not check your services by itself. [cState Monitor](https://github.com/cstate/monitorbot) does: it runs the checks, opens and resolves incidents on the page, and sends Slack alerts. You can also post incidents by hand, from the command line, from a CMS or from any monitor that can commit to Git.

The page stays up when your servers are down, because it is static files on another host. The small amount of JavaScript improves the page and is not needed to read it.



## Getting started 💻

This is how you create a **new site powered by cState.**  What you are generating is a Hugo site with specific, already existing modifications (to Hugo, cState acts like a theme).

**IF YOU ARE A DEVELOPER / WANT TO CONTRIBUTE TO THE DEVELOPMENT, SCROLL TO THE BOTTOM. THIS IS FOR USERS.**

Aside from hosting the repository itself on Git (usually on GitHub), your next options are:

* **Site deployment platform:**
    * Cloudflare Pages (recommended for larger teams)
    * Netlify (recommended for most easy setup)
    * GitHub Pages
    * GitLab Pages
    * Vercel
    * render.com
    * host it yourself
* **Admin panels / CMS:**
    * Forestry.io
    * Netlify CMS
    * Or just edit locally / use your Git provider's online editor (github.com, gitlab.com, etc)

You can also look at [other headless CMS options **(we use Git-based CMS types)** on jamstack.org](https://jamstack.org/headless-cms/).

### 🧡 Cloudflare Pages (GitHub Pages, render.com, Vercel, Forestry...)

If you wish to use Netlify, use the button below for easier deployment.

All other static site generator platforms require you to follow this instruction:

1. Clone the repository cstate/example - [here is a link to do it on GitHub](https://github.com/cstate/example/generate)
2. Go to pages.cloudflare.com and sign in
3. Create a new site from Git, select your newly generated repository
4. These are the settings you should be using:

+ Build command: **hugo**
+ Publish directory: **public**
+ Add one build environment variable
  + Key: **HUGO_VERSION**
  + Value: **0.158.0** (or later)

### 💚 Netlify and Netlify CMS

You don't have to use Netlify, but this is the best option if you need **Netlify CMS** which works best with Netlify. **It takes just a few clicks** to make it work, more info is in the documentation.

You can simply click this button to get started:

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/cstate/example)

### 💜 GitLab Pages

Here is a [good guide for getting started with the service.](https://docs.gitlab.com/ee/user/project/pages/#getting-started)

**In short: a `.gitlab-ci.yml` file** is responsible for making cState work. As of v4.2.1, the [cState automatically ships with this file](https://github.com/cstate/cstate/releases/tag/v4.2.1), but support is still experimental. It may take up to 30 minutes before the site is available after the first deployment.

As of this time, this is a relatively untested option, but Hugo does seem to generate the right things (this can be checked by downloading the **CI/CD artifacts**).

You can [make Netlify CMS work on GitLab](https://www.netlifycms.org/docs/gitlab-backend/), but that requires overriding an existing file in the theme. Create a file in `static/admin/config.yml` and follow the instructions linked earlier. (cState by default ships with Git Gateway for Netlify.)

### Manual builds

For this tutorial, it is assumed that you have Hugo and Git installed (check with `hugo version` & `git --version`).

> A minimum version of `0.158.0` is required for Hugo, starting with v7.

#### I want to use my site in production

[Clone the example repository](https://github.com/cstate/example):

```bash
git clone --recursive -b master https://github.com/cstate/example.git
```

You must use `--recursive` so that Git downloads cState and you do not have an empty `themes/cstate` folder.

Now you can edit what's inside the folder (`cd example`) and try previewing that with this command:

```bash
hugo serve
```

Edit the config file. Once the changes you wanted done are finished, generate the final files like this:

```
hugo
```

And the folder `public` can now be hosted.

As you can imagine, manual building is a little bit tedious but a great option to have available programmatically.

### Docker

cState comes with a Dockerfile and Netlify ([according to their article from 2016](https://www.netlify.com/blog/2016/10/18/how-our-build-bots-build-sites/)) uses a similar Docker system to build cState. This is an option for people who prefer Docker and NGINX instead of serverless, but serverless still has the priority in cState development.

cState v7 includes tested amd64/arm64 container builds, downloadable image archives with checksums in CI, and a release-triggered GHCR publishing workflow. See the [container runbook](documentation.md#container-releases-344) for local builds, persistent site volumes, and the quick-start command to use after the first v7 image is published. Community images are also available from [AethiQs-Felix/cstate_docker](https://github.com/AethiQs-Felix/cstate_docker).

For automation, the optional [MonitorBot backend](documentation.md#optional-monitorbot-backend-198) adds authenticated record publishing, monitor controls, signed webhooks, and GitHub/GitLab integrations. The public cState site remains fully static and works without MonitorBot.

## Updating 🎉

**If you are updating from one major version to another, like from v3 to v4, then please [read the migration guides](https://github.com/cstate/cstate/wiki/Usage#migration-guides).**

Assuming the production install instructions were followed, keep cState updated by having an up to date Git submodule in the `themes` folder. containing this repository. **Your content should stay separate from the guts of cState.**

Ask yourself these questions:

1. Do I already have the **up to date** Git repository with my status page on my computer?
  * If not, go to your desktop or somewhere else, where you can download your Git repository and run: `git clone --recursive <your repo link goes here> && git submodule foreach git pull origin master`.
  * In the parent directory, type `hugo serve`. Check to see if everything is working.
  * Then do `git add -A; git commit -m "Update cState"; git push origin master; exit`. Your status page is now updated.
2. If you **DO** have the directory, go inside `themes/cstate`. If that is empty, it is easier to delete your local copy and do the steps outlined earlier.

There is currently no easier way to do this, unfortunately, you will need the terminal / command line / Git Bash, unless you want to create a new status page from scratch and move your data over manually.

More info about submodules: [updating](https://stackoverflow.com/a/5828396) & [cloning](https://stackoverflow.com/questions/3796927/how-to-git-clone-including-submodules).

## FAQ 🤔

### What should be the first thing I do after downloading the example repository? What do I edit?

Most of the settings are in the `config.yml` file or under _Settings_, if you have set up Netlify CMS.

### How do I create issues?

#### Using an admin panel (Netlify CMS)

This takes a little more effort to set up but pays off in the long run — [see the wiki](https://github.com/cstate/cstate/wiki) for up to date information.

#### Doing it from the Git repository

Create a file in `content/issues`. The name of the file will be the slug (what shows up in the URL bar). For example, this is what `2017-02-30-major-outage-east-us.md` should look like:

```md
---
title: Major outage in East US
date: 2017-02-30 14:30:00
resolved: true
resolvedWhen: 2017-02-30 16:00:00
severity: down
affected:
  - API
section: issue
---

*Monitoring* - After hitting the ole reboot button Example Chat App is now recovering. We’re going to continue to monitor as everyone reconnects. {{< track "2018-04-13 16:50:00" >}}

*Investigating* - We’re aware of users experiencing unavailable guilds and issues when attempting to connect. We're currently investigating. {{< track "2018-04-13 15:54:00" >}}
```

This is what you would see for an issue that has been resolved.

Time to break that down.

`title`: This is the one of the most important parts of an incident. *(required)*
`date`: When you first discovered the issue. Use an ISO-8601 timestamp with a timezone, such as `2026-01-02T10:00:00Z` or `2026-01-02T12:00:00+02:00`. Legacy dates without an offset use the Hugo site's `timeZone` (UTC by default). *(required)*
`resolved`: Whether issue should affect overall status. Either `true` or `false`. *(boolean, required)*
`resolvedWhen`: When downtime stopped, using the same date format. You may set this before completely resolving the issue to leave time for monitoring. JSON APIs emit both dates with explicit timezone offsets so browsers calculate the same incident duration.
`severity`: If an issue is not resolved, it will have an applied severity. There are 3 levels of severity: `notice`, `disrupted`, and `down`. If there are multiple issues, the status page will take the appearance of the more drastic issue (such as `disrupted` instead of `notice`). For non-incident records, `severity` is optional and defaults to `none`; `notice` can surface an active experiment without changing operational status. *(required for unresolved incidents)*
`affected`. Add the items that were present in the config file which should alter the status of each individual system (component). *(array, required)*
`section`. This must be `issue`, so that Hugo treats it as one. *(required)*

You don't have to define a date for `resolvedWhen` when the issue is not resolved (obviously):

```md
---
title: Major outage in East US
date: 2017-02-30 14:30:00
resolved: false
severity: down
affected:
  - API
section: issue
---

We are looking into this...
```

### Is that it?

For this very basic tutorial, yes.

### What else can cState publish?

Incidents still drive outage severity. Experiments and other records can add a separate notice layer, so a system can stay operational while showing that an experiment is running or starting soon:

* `content/experiments` for public experiment summaries and rollout tests
* `content/release-notes` for user-facing release notes
* `content/changelog` for concise change entries
* `content/roadmap` for planned operational or product updates
* `content/evals` for eval and benchmark reports
* `content/agent-runs` for reports from AI-assisted work
* `content/decisions` for decision records
* `content/research` for research notes

Each record can use `title`, `date`, `recordType`, `recordKind`, `affected`, optional `state`, optional `severity`, optional `pin`, and optional `summary` in frontmatter. Supported non-incident states are `active`, `completed`, and `archived`. Use `severity: notice` for an experiment that should appear beside affected components, and `pin: true` for a global homepage notice.

### I have more questions!

Check out [the wiki](https://github.com/cstate/cstate/wiki).

## Contribute 💥

### Making a change in the code for the cstate/cstate repo

PRs should be submitted to the `dev` branch, if it exists. Before submitting a pull request, create an issue to [discuss the implications of your proposal](https://github.com/cstate/cstate/issues).

The root directory is where the theme itself is (the cState guts, basically) and the `exampleSite` folder houses all content for your specific site. Use this local setup to experiment before making a PR.

Here is a guide for how you should develop:

1. Clone this repository in the command line:

```bash
git clone --recursive -b master https://github.com/cstate/cstate.git
```

2. Launch the development setup like this:

```bash
# old command
# navigate to the directory where your content is and start dev server from there
cd cstate/exampleSite
hugo server --theme=cstate --themesDir=../..
# new command partially works for v5.0.2; does not load images from static/
# for this you need to be in the theme root
hugo server --config=exampleSite/config.yml --theme=../ --contentDir=exampleSite/content
```


### For translators

[See this](https://github.com/cstate/cstate/wiki/Translations#add-your-translations).

### Code of conduct

[Be kind](/CODE_OF_CONDUCT.md).

## License ✍

[MIT](https://github.com/cstate/cstate/blob/master/LICENSE.md) © [Mantas Vilčinskas](https://vilcinskas.me)

A special thanks to all [the contributors](https://github.com/cstate/cstate/graphs/contributors)!

**Note about versions**

We use semantic versioning. Version numbers are logged in the console (JS partial), the HTML — the `meta[generator]` tag (meta partial), and API index (index.json).
