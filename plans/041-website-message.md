# 041 — A website that says what cState is

Status: steps 0 to 3 are built in `cstate-web`, 2026-12-29, not committed. Steps 4 and 5 are open in part. The owner has not confirmed the new headline yet.

The owner's words: the features and use cases are "ok now but sort of all over the place". How does a visitor get the right idea from the homepage?

## 1. What two cold readers said

Two AI readers saw only pictures of the homepage and of the old menu. One played a developer with three products. The other played the lead of a web agency. This is a small test and no real visitor took part. The pictures caught the headline in the middle of its animation, so part of the headline confusion comes from the test.

| Question | Developer | Agency lead |
| --- | --- | --- |
| How sure are you after the first screen? | 6 of 10 | 4 of 10 |
| What is it? | "A status page company with extras" | A free page plus "some developer and AI extras" |
| Can you see how the parts connect? | "No diagram or sequence says this" | Cannot tell if Monitor updates the page |
| What do I host myself? | Cannot tell where Monitor runs | Cannot tell, and it worries them |
| Why this tool? | "Nothing compares it with anything" | Nothing about clients or agencies |

Both liked the same things: the sentence about what is free, the one-line descriptions and the picture of the status page.

## 2. Causes

1. **The headline says what cState exceeds.** "More than just status pages" needs a reader who knows cState. Later phrases such as "AI spend checks" never appear again on the page.
2. **The first and last screens sell different things.** The top shows a Mac app. The bottom says "Start with a free status page".
3. **Nine features have equal weight.** Nothing says which one comes first.
4. **One thing has many names.** cState Monitor, Monitoring, checks, Monitor server. Widgets means a badge on a website and also a widget on an iPhone.
5. **Cost and hosting are in one sentence, and use cases are only in the footer.** There are 17 use case pages and 11 comparisons.

## 3. The message

Every page uses this order: a check fails, you get an alert, your users see it.

- **Headline:** Know what broke and tell your users
- **Lede:** cState checks your sites, servers and Macs. When a check fails, it alerts you, opens an incident and updates your status page. Free and open source.
- **Main action:** Set up a free status page. **Second action:** See how it works.

It covers two of the four jobs in `cstate-web/docs/positioning.md`: know what broke, and tell people. Agents and code health come later on the page, because both readers called them extras.

## 4. The homepage, in order

| # | Section | What it answers | Built from |
| --- | --- | --- | --- |
| 1 | Hero with a check that fails, an incident and the update | What is it? | `MonitorFlow` |
| 2 | How it works: 1. A check fails. 2. You get an alert. 3. Your page tells your users | How do the parts connect? | `PhoneStill`, `PageStill`, numbered `FeatureGrid` |
| 3 | Teams that run cState status pages | Who trusts it? | `LogoWall`, new title: these teams run the pages |
| 4 | Features, in the three groups of the menu | What else does it do? | `FeatureLinks` with group headings |
| 5 | What you run and what it costs | Where does it live, and what do I pay? | A small table, see below |
| 6 | Who uses it: agencies, one person with several products, home servers, coding agents | Is it for me? | Four links to `/use/` |
| 7 | The apps, with the working Mac app | What do I see every day? | `MacApp` in `LiveDemo` |
| 8 | Closing band: Start with a free status page | What do I do now? | As now, plus a link to `/compare/` |

The section "On the web and on your Home Screen" goes away. Its status page picture moves to section 2.

**Section 5, the table:**

| Part | Where it runs | Price |
| --- | --- | --- |
| Public status page | Any web host, such as Netlify or GitHub Pages | Free |
| cState Monitor | Your own Linux server, with Docker | Free |
| iPhone, iPad and Mac apps | Your devices | Free for one person |
| Private pages and shared workspaces | Hosted by cState, coming soon | From €13 per month |

Private pages also work today on your own host, behind its sign-in. The table needs that sentence under it.

## 5. One name for each thing

| Use | Do not use | Note |
| --- | --- | --- |
| Uptime checks | Monitoring, checks alone | The feature |
| cState Monitor | Monitor server, MonitorBot | The software that you install |
| Public status page, private status page | Pages alone | "Pages" also means alerts to the person on call |
| Widgets for your site | Status widgets, embeds | `/widgets/` |
| Home Screen widgets | Widgets alone | In the apps |
| Skills for coding agents | AI skills for teams | A person who works alone uses them too |

In the Mac demo, "Page: API is down" becomes "You are paged", as in the iPhone demo.

## 6. The other pages

- Each feature page says in one line where it fits, and links to the next step. For example, uptime checks link to the public status page.
- `/monitor/` says in the first screen that it runs on Linux and Docker.
- `/use/` starts with four kinds of people. The 17 pages follow under them.
- `/pricing/` starts with the table from section 5.

## 7. Steps

0. **Built:** the menu in three groups by job, with use cases and comparisons in its last row. The previews start on a click.
1. Headline, lede, actions and hero picture. Update `PRODUCT.md`, which fixes the current text and order.
2. How it works, and the cost table.
3. Feature groups, use cases, and the Mac app in its new place.
4. Names on all pages, in the footer and in the docs.
5. "See the widgets" on the homepage opens `/widgets/`, which is about website badges. Section 4 removes the link. If the section stays, link to `/app/`.

## 8. How we know that it works

Show the first screen to the same two reader types, and to three real people. Every one must:

- say what cState does in one sentence, and be at least 8 of 10 sure;
- name what is free and what they must host;
- choose a first step without help.

## Second cold read, 29 December 2026

Two AI readers who did not know cState read the new homepage. How sure they were what it is after the first screen: 8/10 (solo developer) and 7/10 (agency lead). Before the change it was 6/10 and 4/10. Still unclear to them: what "Log in" opens while hosting is not on sale, what alerts you when the server with cState Monitor fails, and the limits of "one person".
