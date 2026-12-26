# IB Student Wellness: handover guide

For whoever looks after this site next. You don't need to know how to code.

## What this is
Nine plain web pages. There is nothing to install, no database, and no accounts. The site keeps working for as long as the files are hosted somewhere.

| File | What it is |
|---|---|
| `index.html` | Home |
| `eat.html`, `stress.html`, `revision.html`, `emails.html`, `move.html`, `create.html` | The six topics |
| `help.html` | Who to talk to, and urgent help |
| `about.html` | About, CAS links, sources |
| `search-data.js` | What the home page search can find |
| `style.css` | Colours and layout. The colours are at the very top |
| `main.js` | Timers, search, copy buttons |

## Where it lives
- Web address: https://ibstudentwellness.github.io
- Hosted free on GitHub Pages, in a shared GitHub organization. No payments and no domain to renew.
- The organization should always have at least two owners: the current student and a member of staff.
- These files are public. Never put names, emails, phone numbers or passwords in them.

## How to change something
On the GitHub website, with nothing to install:
1. Sign in to GitHub and open the site's repository (its folder of files).
2. Click the file you want, then the pencil icon to edit it.
3. Change the words, then click **Commit changes**. That means save.
4. Wait a few minutes, refresh the site, and check it on your phone too.

Made a mistake? GitHub keeps every old version. Open the file, click **History**, and copy the old text back.

Good to know:
- **Creative prompts** are a simple list in `create.html`. Add a line and the button will use it.
- **Movement routines** are the lists in `move.html`. Each move lasts one minute.
- **Email templates** are in `emails.html`. Copy a whole `<details>` block to add one, and give it a new `id`.
- **Colour blocks:** each tip is one `<li>` with a colour, `k1` to `k6` (orange, blue, yellow, red, green, purple). Copy a whole `<li>` to add a tip, then change the words and the colour. Keep each one to a sentence or two.
- **New section?** Add a line to `search-data.js` so people can find it.
- **The menu** is repeated in all nine pages. If you change it, change it in each one.

## Once a year (about 30 minutes)
- [ ] Ask your IB coordinator if the EE, TOK, IA or CAS rules in `emails.html` have changed. Last checked December 2026, using published IB guide summaries and school handbooks because the IB's website could not be read directly.
- [ ] Click every link on `help.html` and `about.html`. The helpline link matters most.
- [ ] Ask a school counsellor or nurse to read `help.html`, `eat.html` and `stress.html`.
- [ ] Check that the site still loads, and that the GitHub organization still has two owners.
- [ ] Ask three students what's missing.

## Passing it on
- [ ] Choose the next person before you leave, ideally someone in the year below.
- [ ] Ask them to make their own free GitHub account. Never share passwords.
- [ ] In the GitHub organization, open **People**, invite them, and make them an **Owner**.
- [ ] Once they've accepted, the person leaving can step down. Always keep the staff owner.
- [ ] Don't rename the organization or move the site to another account. That changes the web address.
- [ ] Give your CAS coordinator a copy of the folder too, as a backup.
- [ ] Make one small change together, so they know how.

## Keep it this way
- Short. If someone can't use a tip in 30 seconds, cut it.
- For everyone. No gendered language, no assumptions about food, bodies, families or money.
- No calorie counts, weight talk or diet advice.
- Private. No sign-ups, adverts or tracking.
- Honest about what it is: an unofficial student project, not the IB, and not medical advice. Keep that line in the footer.

## Things to know
- There is no contact form, and no messages come from this site. The email templates only open the visitor's own email app.
- The fonts come from Google Fonts. If they ever stop loading, the site falls back to normal system fonts.
- If the web address ever changes, update the two `og:` lines with the address in them at the top of each page, so link previews keep working.
