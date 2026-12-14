# b2c-seo-website-builder Privacy Policy

Last updated: 14 December 2026

## 1. About this policy

b2c-seo-website-builder is an open-source plugin for Claude Code that redesigns a website or builds a new one. It is made and published by freethedesk. This policy covers the plugin only. Our [general privacy policy](/legal/privacy) covers our website and our other services.

The plugin runs on your own computer, inside Claude Code, under your own Claude account.

You can contact us about this policy at hello@freethedesk.com.au.

## 2. We receive nothing

The plugin has no account with us, collects no telemetry and sends nothing to freethedesk. We cannot see who uses it, the sites it works on or anything it produces. We hold no information about you from it, so there is nothing for us to keep, share or delete.

## 3. What it fetches, and from where

When you run it, the plugin fetches, at your request:

- **The website you name.** Its pages, images and documents, and its `robots.txt` for the sitemap. For a new website, the same from the competitors' websites you approve. It introduces itself as desktop Chrome, and some pages are read in a hidden Chrome on your computer, as a visitor would see them. If you ask it to check the finished site once it is live, it reads that site's pages too.
- **Google (www.google.com).** The business's Google profile and its reviews, read on Google Maps in your own Chrome browser through Claude in Chrome, in a tab of its own that it closes when done. For a new website, a handful of Google searches for the business's competitors, the same way, and any social pages of the business you name. It never signs in, posts or answers a CAPTCHA. Google sees these visits as it sees any visit from your browser, under your Google settings and Google's own privacy policy.
- **OpenStreetMap (overpass-api.de and nominatim.openstreetmap.org).** Place data, to rank the suburbs the business serves by distance. One Overpass query asks for the named places around the business's location. Nominatim lookups, at most one a second, find the business's street address where its Google profile gives no map pin, and each suburb the Overpass answer missed. It sends the business's address (only where there is no pin), its location and the names of the suburbs it claims, with a User-Agent naming the plugin, and nothing about you. Every answer is kept in the project's `capture/osm-cache.json`, so running it again sends nothing.
- **Official law sources**, only if you ask for the optional legal pass: the text of laws and regulators' guidance, read from official registers and government sites. Claude Code's web search may be used to find them.
- **The npm registry (registry.npmjs.org).** The software packages the new website is built with, at the exact versions the plugin was tested with.
- **Google Fonts (fonts.googleapis.com and fonts.gstatic.com).** The typefaces the new website uses, when it is built and when the plugin draws a wordmark. The built website serves its fonts itself.

The website it builds shows a Google Map where the business has a location. A browser that opens the site loads that map from Google.

Each of these services sees your computer's internet address, as it would for any visit. Installing and updating the plugin downloads it from GitHub, through Claude Code.

## 4. What it stores, and where

What the plugin fetches and writes is kept in the project folder it creates on your computer, in the folder you run it from. That includes:

- the captured pages, images and documents of the website, and of any competitors;
- the business's Google profile as shown, and its five-star Google reviews word for word, with each reviewer's name and the date as Google shows them. These are public, and the plugin keeps them so the new website can show them;
- the OpenStreetMap answers, in `capture/osm-cache.json`;
- any law sources the legal pass saved;
- the new website, its screenshots and its reports; and
- copies of any logo and photos you point it at.

The plugin's one hook records, for each of its agents that finishes, the agent's name and id, the model it used, its token counts and number of replies, its start and end times, and the location of the Claude Code session file on your computer. It writes these to a file named `run-agents.jsonl` in the project folder, so a preview can estimate the full build. That file stays on your computer.

Outside the project folder, the plugin writes only:

- one small file in `~/.cache/b2c-seo-website-builder/chrome/`, which stops two steps using your Chrome at once;
- the temporary files of the hidden Chrome it uses for screenshots and checks, in your system's temporary folder, removed when Chrome closes; and
- the tab it opens in your Chrome, which it closes when done.

It does not publish the website or send it anywhere. The built site stays a preview hidden from search engines until you follow its going-live guide.

## 5. How long it is kept

Everything the plugin writes stays on your computer until you delete it. Deleting the project folder deletes it. We hold nothing, so there is nothing for us to keep or delete.

## 6. Anthropic

Claude Code sends your instructions and the material the plugin works on to Anthropic so that Claude can do the work. That is handled under your own agreement with Anthropic and its privacy policy, not this policy.

## 7. Who it is for

The plugin is a tool for business owners and web developers. We collect nothing from anyone who uses it, whatever their age.

## 8. Changes to this policy

We will update this policy when the plugin changes what it fetches or stores. The current version is published here with the date it was last updated. The plugin's changes are also recorded in its changelog on GitHub.

## 9. Contact

Questions about this policy can be sent to:

- Email: hello@freethedesk.com.au
- Business: freethedesk, Perth, Western Australia
- Legal name: Ethan Daniel Betts-Ingram, trading as freethedesk
- ABN: 11 493 753 896

If you are not satisfied with our response, you may be able to complain to the Office of the Australian Information Commissioner at oaic.gov.au.
