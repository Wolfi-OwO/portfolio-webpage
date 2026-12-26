# Changelog

All notable changes to this project, taken from the commit history.

## Unreleased

- Kept the status page out of search results instead of marking it as a copy of www

## v7.26.3 - 2026-12-26

- Let search engines index app.ml-visualizer.at again

## v7.26.1 - 2026-12-26

- Got the apps ready for 500 users and tightened the ML Visualizer headers (#175)

## v7.26.0 - 2026-12-25

- Set version to 7.26.0 (#174)
- Centred the footer below desktop width (#173)

## v7.25.0 - 2026-12-25

- Set version to 7.25.0 (#172)
- Made the light and dark switch smooth (#171)

## v7.24.0 - 2026-12-25

- Set version to 7.24.0 (#170)
- Brightened the light theme and rebuilt the contact page (#169)

## v7.23.0 - 2026-12-25

- Set version to 7.23.0 (#168)
- Reworked phone layouts, motion and large screens (#167)

## v7.22.9 - 2026-12-24

- Set version to 7.22.9 (#166)
- Fixed the ragged indent in the blog table of contents (#165)

## v7.22.8 - 2026-12-23

- Set version to 7.22.8 (#164)
- Add the interface page and the cost post to the sitemap (#163)

## v7.22.7 - 2026-12-23

- Set version to 7.22.7 (#162)
- Raised the small button text to 13px now that it is no longer uppercase (#161)

## v7.22.6 - 2026-12-23

- Set version to 7.22.6 (#160)
- Set buttons in sentence case and dropped the arrow glyphs from calls to action (#159)
- Removed the Google Fonts origins from the NetViz content security policy (#158)

## v7.22.5 - 2026-12-23

- Set version to 7.22.5 (#157)
- Blog redesign: longer posts, cover pictures, table of contents (#156)
- Shortened long titles, told the two languages' duplicate titles apart and fixed the skipped heading level on the projects page (#155)

## v7.22.4 - 2026-12-23

- Set version to 7.22.4 (#154)
- Added a Blog link to the main and mobile navigation (#153)

## v7.22.3 - 2026-12-23

- Set version to 7.22.3 (#152)
- Home titles and the German NetViz case study reworded from Search Console queries (#151)
- Showed only the seven apps in the running-now card and made the home hero fit one screen from tablet to 4K (#150)
- Added a sync-version release job that writes the tag into the version files and moves the tag onto the merged commit, with three attempts on network calls (#149)
- Make the status page indexable (#148)
- Marked the preview infrastructure doc as written for the retired Azure registry and the archived Preussen app (#147)
- Added a half-hourly readiness and release-run watch for every app (#146)

## v7.22.2 - 2026-12-20

- Shorter meta descriptions (#145)
- Added a daily certificate expiry check for every public host that fails below 14 days (#144)
- Added the OCI image labels (title, description, url, documentation, source, version, revision, created, vendor, authors, licenses) to every image build (#143)

## v7.22.1 - 2026-12-20

- Push portfolio images to the private GitHub registry (#142)

## v7.22.0 - 2026-12-20

- Added the Kontor screenshot for the projects page (#141)
- Made the activity heatmap cells plain hover targets so no 10 px button fails the touch target check (#140)

## v7.21.0 - 2026-12-20

- Linked the two blog guides from the services page so the blog has an inbound link (#139)
- Put a one-line website offer with price and time under the home page intro (#138)
- Added a blog with two guides in German and English, prerendered and in the sitemap (#137)
- Added a page on website cost and duration in German and English with the 600 euro conditions (#136)
- Added a Kontor case study in German and English with sitemap entries (#135)
- Added landing pages for hairdressers, trades and cafes in German and English with the 600 euro conditions (#134)
- Changed the typical website time to 2 to 4 weeks and added the 50 percent deposit and 14-day feedback round to the local business page and the services seed (#133)
- Added the missing German menu button labels and raised the kicker text to 12px (#122)
- Added the shared VPS deploy lock so two deploys queue instead of colliding (#123)

## v7.20.4 - 2026-12-19

- Added real outbound profile links to the career page and its first HTML (#132)

## v7.20.3 - 2026-12-19

- Gave the impressum page a heading in the first HTML (#131)

## v7.20.2 - 2026-12-19

- Lengthened the projects page meta description in English and German (#130)
- Main landmark in the prerendered text and an apple touch icon (#129)
- Bumped minimatch in the jobs lockfile to the patched release (#128)

## v7.20.1 - 2026-12-19

- Put Villach and Kärnten into the titles and descriptions of the business and shop pages (#127)

## v7.20.0 - 2026-12-18

- Brand search and AI discoverability (#126)
- Changed the seed text for the web application service from Azure to a VPS to match the live copy (#125)
- Added community badges to the README and retook the screenshots from the live site (#124)

## v7.19.0 - 2026-12-16

- Put real links to every public page into the prerendered first response (#120)
- Added landing pages for local businesses, online shops and startups, linked them from the services page and put them in the sitemap (#121)

## v7.18.4 - 2026-12-16

- Shortened the German home, German services and case study titles so they are not cut off in search results (#119)
- Pointed the security badge at the workflow that exists (#118)

## v7.18.3 - 2026-12-10

- Removed the NetViz demo block from the homepage (#117)
- Took the views counter out again (#116)
- Added an anonymous views counter for the READMEs (#113)
- Added an anonymous views counter badge to the README (#112)

## v7.18.2 - 2026-12-09

- Removed the visible Try it live heading above the homepage demo clip (#111)

## v7.18.1 - 2026-12-09

- Corrected the homepage intro: HTL graduate, not a student (#110)

## v7.18.0 - 2026-12-09

- Swapped the homepage demo clip for a 60 fps recording (#109)
- Put a NetViz demo clip under the homepage hero and said what I study and build (#108)
- Sync the server copies: Caddy limits, scaler, mixed load test (#107)
- Added Burrow and the Metrion viewer to the scaler and the Caddy dynamic upstreams (#106)
- Made the scaler project only CPU onto fewer replicas, since idle memory does not divide (#105)
- Scale-out, stress test tool and a Caddyfile that matches the server (#104)
- Refreshed the screenshots from the current design and documented where the data lives and how old images are trimmed (#103)

## v7.17.0 - 2026-12-08

- Rebuilt the not-found page as a left-aligned two-column layout with one status line (#102)

## v7.16.1 - 2026-12-08

- Made the closed phone menu inert so its links leave the tab order (#101)

## v7.16.0 - 2026-12-07

- Gave the not-found figure its own plate so it shows on the dark page (#100)

## v7.15.5 - 2026-12-07

- Skip link target (#99)

## v7.15.4 - 2026-12-07

- Removed the coloured glow from the timeline line on hover (#98)

## v7.15.3 - 2026-12-07

- Raised the danger button contrast, aligned stat numbers and paused the ticker on hover (#97)

## v7.15.2 - 2026-12-07

- Showed the failed request as a log line on the error page (#96)

## v7.15.1 - 2026-12-07

- Kept the hidden .well-known directory when the built client is passed between jobs (#95)

## v7.15.0 - 2026-12-07

- Security.txt and favicon.ico as real files (#94)

## v7.14.3 - 2026-12-07

- Added a theme colour to the page head (#93)

## v7.14.2 - 2026-12-07

- Replaced decorative gradients and the glow on project covers with flat colour and swapped em dashes in visible copy for commas (#92)

## v7.14.1 - 2026-12-05

- Split the status page and proto.css into smaller files, shared one form field and one date-input helper, and renamed a mean that was called median (#91)

## v7.14.0 - 2026-12-05

- Added a test mode with no sign-in and the admin as fixed test user, refused in production (#90)

## v7.13.10 - 2026-12-04

- Translated the admin sign-in, passkeys, projects, career and services screens to German (#89)

## v7.13.9 - 2026-12-03

- Bump the application group across 2 directories with 11 updates (#87)

## v7.13.8 - 2026-12-03

- Updated cross-spawn to 7.1.2 to close a critical command injection advisory (#88)

## v7.13.7 - 2026-11-30

- Fixed the 320 pixel overflow, the heading levels and the skip link landmark (#86)

## v7.13.6 - 2026-11-30

- Added the operator's street address to the Impressum and privacy texts (#85)

## v7.13.5 - 2026-11-30

- Added a skip to content link as the first tab stop (#84)

## v7.13.4 - 2026-11-29

- Treated an expired admin token as signed out so the public pages and the passkeys page open normally (#83)

## v7.13.3 - 2026-11-29

- Moved the container scan into its own workflow and added its badge to the readme (#82)

## v7.13.2 - 2026-11-29

- Hid decorative icons from screen readers and underlined links inside text (#81)

## v7.13.1 - 2026-11-29

- Stopped the default look from darkening the dark accent below contrast (#80)

## v7.13.0 - 2026-11-29

- Replaced the career loading text with skeleton rows (#79)

## v7.12.0 - 2026-11-28

- Admin sign-in: password proof and passkeys (#78)
- Authenticated the gitleaks release lookup so the install no longer fails on rate limits (#76)
- Upgraded the operating system packages in the jobs image so fixed security findings do not block the build (#77)
- Refreshed the screenshots and the walkthrough clip and added the case studies page (#75)

## v7.11.1 - 2026-11-26

- Set the activity shades to fixed contribution counts so more starts at 15 (#74)

## v7.11.0 - 2026-11-26

- Thesis as an attachment, softer borders, steadier status (#73)

## v7.10.1 - 2026-11-24

- Gave the portfolio info endpoint its name and recorded the shared /api/info decision (#72)

## v7.10.0 - 2026-11-24

- Kept the status page from stalling: the last good report after six seconds, socket timeouts, and no incidents shorter than a minute (#71)
- Added attachments to career entries: the admin uploads files, visitors open them (#70)
- Gave the career and services pages short headings, softer borders like the other pages, and nav links to the case studies and the diploma thesis (#69)
- Gave the Bundesheer career entry its logo in English too (#68)

## v7.9.0 - 2026-11-23

- Added the Diplomarbeit to the Career page as a PDF download with a short summary (#67)

## v7.8.0 - 2026-11-23

- Added case studies for Burrow, NetViz and Metrion in English and German (#66)

## v7.7.0 - 2026-11-22

- Translated the project cards, sent German browsers to /de, made translations editable in the admin and took page titles from one file (#65)

## v7.6.0 - 2026-11-22

- Prerendered the public pages with their own text and head tags, and added translations for services, projects and career entries (#64)

## v7.5.0 - 2026-11-22

- Gave the German site its own /de addresses with German copy, hreflang links and sitemap entries (#63)

## v7.4.38 - 2026-11-22

- Removed the admin Disallow from robots.txt and the stale sitemap dates (#62)

## v7.4.37 - 2026-11-22

- Marked the secret and admin pages noindex with a header and a meta tag (#61)
- Pinned the test toolchain to patched glob and minimatch (#60)

## v7.4.36 - 2026-11-21

- Updated lockfiles to patched dependency versions (#59)
- Stopped the release job from pushing version bumps to main (#58)
- Set version to v7.4.35

## v7.4.35 - 2026-11-21

- Aligned the CI set across the apps (#57)
- Removed the About this site section from the homepage
- Pointed four project cards at their current repositories
- Listed the reviewed secret-scan false positives in the gitleaks ignore file
- Set version to v7.4.34

## v7.4.34 - 2026-11-21

- Gave the public API a short cache with stale-while-revalidate and kept the top border of a hovered technology chip from being clipped
- Set version to v7.4.33

## v7.4.33 - 2026-11-21

- Gave the nav links a growing underline, the running-now panel more air and aligned numbers, the portrait a hairline edge, and the hero links a hover arrow
- Pointed the ML Visualizer project card at its renamed repository
- Set version to v7.4.32

## v7.4.32 - 2026-11-21

- Softened the card and activity lines in light and dark mode and made the +N technology chip a working toggle that sits in the tag row
- Set version to v7.4.31

## v7.4.31 - 2026-11-15

- Gave every route its own canonical link so Google stops treating the subpages as duplicates of the homepage
- Set version to v7.4.30

## v7.4.30 - 2026-11-15

- Removed the personal page with its menu entries, route, images and the music api behind it, and the css only it used (#56)
- Set version to v7.4.29

## v7.4.29 - 2026-11-15

- Cut the stylesheet from 2.3 MB to 77 kB by narrowing the tailwind safelist and loaded every page except the home page on demand (#55)
- Set version to v7.4.28

## v7.4.28 - 2026-11-13

- Stopped colour transitions from running while the saved palette is applied on a cold load and reserved space for the table and cards so nothing jumps (#54)
- Set version to v7.4.27

## v7.4.27 - 2026-11-13

- Rebuilt the home hero with a serif statement, a small portrait and a live running-now table (#53)
- Set version to v7.4.26

## v7.4.26 - 2026-11-13

- Replaced the project screenshots with fresh captures of the live pages (#52)
- Set version to v7.4.25

## v7.4.25 - 2026-11-13

- Technologies drift in two opposite rows (#51)
- Removed the old intro wording and call-to-action block from the admin services page and the em dashes from the service descriptions (#50)
- Set version to v7.4.24

## v7.4.24 - 2026-11-13

- Cut the repeated honest line and em dashes from the copy, dropped the services steps and call-to-action block, the fake boot screen, the tech marquee and section numerals, turned the screenshots into small webp files, shared one text field style, cleaned dead css and added an about-this-site note (#49)
- Set version to v7.4.23

## v7.4.23 - 2026-11-13

- Stopped inlining small assets so the font subsets load as files and the CSP stops blocking them (#48)
- Set version to v7.4.22

## v7.4.22 - 2026-11-13

- Less AI look: no glows, plain headline name, new typeface, calmer high contrast (#47)
- Set version to v7.4.21

## v7.4.21 - 2026-11-13

- Design audit fixes (#46)
- Set version to v7.4.20

## v7.4.20 - 2026-11-13

- Cleaner home and personal pages, image cards for every project (#45)
- Pointed the Metrion monitor and project card at the VPS address instead of the deleted Azure one (#44)
- Bump the application group across 2 directories with 13 updates (#42)
- Bump trufflesecurity/trufflehog (#43)
- Added Burrow and Metrion to the monitors, the seeder now adds what is missing instead of skipping a filled collection
- Refreshed the project screenshots and added Burrow to the projects
- Set version to v7.4.19

## v7.4.19 - 2026-10-26

- Imported process in the vite config so the lint check passes
- Set version to v7.4.18

## v7.4.18 - 2026-10-26

- Replaced the big screen zoom with a wider page column so 27 inch, 4k and 34 inch ultrawide screens show normal sized text, and let the dev server read the live api
- Added an empty year after the newest month on the career timeline and opened it with today three quarters across
- Set version to v7.4.17

## v7.4.17 - 2026-10-26

- Passed the youtube credentials through the production compose file and fixed the prettier warnings on the career and home pages
- Set version to v7.4.16

## v7.4.16 - 2026-10-26

- Read the liked music playlist so only songs show up, and cleaned vevo suffixes from artist names
- Added a liked songs endpoint with top artists and likes per month statistics, and a one-time script to get the youtube refresh token
- Set version to v7.4.15

## v7.4.15 - 2026-10-26

- Career timeline now runs left to right, and the music section shows my latest YouTube Music songs with real cover art and play links
- Set version to v7.4.14

## v7.4.14 - 2026-10-24

- Used the correct school email in the gitlab alias notes and kept the alias list to names that matter
- Set version to v7.4.13

## v7.4.13 - 2026-10-24

- Counted gitlab commits made under the old username, school identities and verified emails, and stopped recomputed days from lowering earlier counts
- Set version to v7.4.12

## v7.4.12 - 2026-10-24

- Made the activity block compact enough to fit a small laptop screen
- Set version to v7.4.11

## v7.4.11 - 2026-10-24

- Filled the career page with facts and written-out stations, moved the career link into the hero and removed discord from contact
- Set version to v7.4.10

## v7.4.10 - 2026-10-24

- Made selected work three equal cards, evened out the activity spacing, dated repos day first and scaled the layout up on big monitors and TVs
- Removed the preussen and tally entries from the Caddyfile and the monitor list
- Bump the application group across 2 directories with 19 updates (#41)
- Moved the project card helpers out of the component file so fast refresh lint passes
- Set version to v7.4.9

## v7.4.9 - 2026-10-10

- Removed the portfolio label from the hero, kept the career box still on hover and moved its scrollbar inside the curve
- Set version to v7.4.8

## v7.4.8 - 2026-10-10

- Laid projects out as a justified wall of image cards, text-only cards without image, four tags plus a counter, larger card titles
- Retook all readme screenshots from the current build
- Set version to v7.4.7

## v7.4.7 - 2026-10-10

- Made the activity source toggle and the repo cards match the section text size
- Set version to v7.4.6

## v7.4.6 - 2026-10-10

- Gave the months on the mockup and prototype career axis more room
- Gave the months on the career axis more room
- Set version to v7.4.5

## v7.4.5 - 2026-10-10

- Gave the mockup and the prototype three-letter months on the career axis
- Moved career editing onto the stations of the chart, removed the entry list and showed dates and three-letter months in English and Austrian German
- Set version to v7.4.4

## v7.4.4 - 2026-10-10

- Showed the new career chart to the signed-in admin as well, with the editor folded below it
- Set version to v7.4.3

## v7.4.3 - 2026-10-10

- Gave the React prototype the thin-line career chart with the corrected stations and a hash-routed build option
- Drew the career chart as thin lines with logo and text under them and a hover highlight
- Highlighted a career line and its label on hover and dimmed the others in variant B
- Drew the education and work stations in career variant B as thin lines with the logo and text under them
- Removed the Education and Work labels from the career chart and counted months from the start month through the month before the end date
- Set version to v7.4.2

## v7.4.2 - 2026-10-10

- Regenerated the career mockups with the Bundesheer entry
- Ended the Infineon internship in October 2026, added the Bundesheer entry with its logo and kept cards above stems
- Made the header and footer full width and the footer lower
- Set version to v7.4.1

## v7.4.1 - 2026-10-10

- Regenerated the career mockups with the three schools and the mirrored timeline
- Mirrored the career timeline so today is at the left and the oldest station at the right
- Corrected the school years and added the Volksschule Voelkendorf to the career seed
- Drew the horizontal career timeline with month ticks in the career wireframe
- Set version to v7.4.0

## v7.4.0 - 2026-10-10

- Regenerated the career mockups with month ticks and no heading text
- Removed the heading text from the career page and drew the timeline with wider years and month ticks
- Regenerated the career mockups for the horizontal timeline
- Rewrote the pipeline decision record in plain stages
- Renamed ui-prototypes to prototypes and wrote the four stage pipeline into the decision record
- Drew the career as a wide horizontal timeline with school bars, internship pins and organisation logos
- Regenerated the mockups after the scroll fix
- Made the static mockups scroll like normal pages
- Regenerated the career mockups for the centre timeline and added projects, services and personal mockups
- Kept the mockup snapshot and career variant scripts in mockups so they can be rerun
- Set version to v7.3.1

## v7.3.1 - 2026-10-10

- Added an e2e test that the career page scrolls to the end on every phone
- Focused the scroll area after navigating so keyboard scrolling works
- Redrew the career page as a centre timeline where every station is a line from its first to its last day
- Set version to v7.3.0

## v7.3.0 - 2026-10-10

- Formatted the seeded projects file
- Formatted the responsive stylesheet
- Fixed the unstable strip scroll and made the colour test check the head script on its own
- Added phone e2e tests for fifteen device profiles
- Added the changed homepage and three career variants as static mockups
- Showed the career as school bars with jobs and organisation logos inside their dates
- Featured Metrion, NetViz and Nutrilens on the homepage with fresh screenshots and seeded Nutrilens
- Wrote a new short biography about what I build instead of the education history
- Greeted visitors as Phillip on the homepage
- Set version to v7.2.0

## v7.2.0 - 2026-10-04

- Stopped tracking browser tool artifacts
- Scaled the pages down for phones and fixed the card grid pushing the viewport wider
- Added a slide-in phone menu and a compact two-line footer
- Turned the technology grid into one endless left-to-right strip
- Set version to v7.1.2

## v7.1.2 - 2026-10-04

- Moved the theme init into an external script because the CSP blocked the inline one and every reload flashed white
- Set version to v7.1.1

## v7.1.1 - 2026-10-04

- Painted the cached look colours from the head script so a reload no longer flashes white
- Set version to v7.1.0

## v7.1.0 - 2026-10-04

- Scoped the design styles to the chosen variant and dropped the edit-mode outline
- Rebuilt the career page in the new design and kept the editor for signed-in admins
- Rebuilt the services page in the new design and kept the editor for signed-in admins
- Rebuilt the projects page in the new design and kept the editor for signed-in admins
- Added shared design pieces for the new pages and a list fetch hook
- Rebuilt the homepage in the new design with live availability, project and technology data
- Removed the palette picker from the app and applied the saved look permanently
- Added the personal page to the routes the server answers with the app shell
- Set version to v7.0.0
- Bump the github-actions group with 2 updates

## v7.0.0 - 2026-10-04

- Allowed the intentional control-character patterns in the contact validation and dropped unused contact page imports
- Ran prettier over the new client files and page heads
- Set version to v7.0.0
- Added the career page
- Reworked the base tokens in index.css and the tailwind config
- Adjusted the imprint and privacy policy wording
- Updated the page head tags, status page head and sitemap
- Swapped the personal name for the Wolfi-OwO handle in the package metadata and example domain
- Excluded the commissioned sona artwork folders from the MIT grant
- Drew the Azure mark for the technology grid because react-icons no longer ships it
- Added the Personal page with sona gallery, music, hobbies and favourites
- Added the palette, contrast and fine-tuning layer with the appearance panel to the client
- Added the contact message endpoint with validation and tests
- Added the html and react ui-prototypes under ui-prototypes
- Added static mockups of every page with the shared colour picker and fine-tuning panel
- Added colourless wireframes for every page
- Added documentation folders for requirements, features, architecture and decisions with the first two decision records
- Moved the docs folder into documentation with backend, deployment and screenshots subfolders
- Capped Preussen preview request bodies at 1 MB, removed the duplicate nutrilens block and added the metrion-ingest http block to the tracked Caddyfile
- Capped request bodies at 1 MB on the Preussen Caddy site
- Corrected stale host-credential comments left over from the Oracle VM era
- Set version to v6.5.0
- Moved the API reference out of the README into docs/api.md
- Added HATEOAS links and fixed HTTP semantics across the API
- Restructured README to shared reference pattern and recaptured real screenshots

## v6.5.0 - 2026-09-26

- Extended the status privacy notice to cover the new incidents page
- Rounded the incidents range's now-cap to the minute so it hits the report and Metrion range caches
- Matched the incidents page loading state to the status page's bordered pulse card
- Added an incidents page on the status subdomain
- Extracted shared status-page helpers into status-shared modules and capped uptime percentages at 3 decimals
- Fixed status page relative-time NaN and the incident list expand control
- Fixed the metrion status adapter to cap ranges at 91 bars and round the shaped output
- Cached hashed static assets for a year and gave /api/status a matching browser cache header
- Reformatted career-timeline.jsx to match prettier again
- Set version to v6.4.2
- Infra(caddy): add nutrilens site block for the Contabo VPS migration
- Bump trufflesecurity/trufflehog

## v6.4.2 - 2026-09-26

- Fixed the career timeline's connecting line spanning only the first row, and reworked the cards for a lighter, more linkedin-like density with collapsible long descriptions
- Set version to v6.4.1

## v6.4.1 - 2026-09-26

- Connected the career timeline's cards to its central spine with nodes and lines, and tightened up the surrounding spacing
- Set version to v6.4.0

## v6.4.0 - 2026-09-26

- Reformatted the career timeline, homepage, availability test and query-param files to match prettier
- Closed off the test JWT secret from ever reaching production, and allowlisted three confirmed-benign gitleaks false positives
- Added a privacy-policy section covering the published career history
- Closed off draft-entry disclosure and a NoSQL operator-injection path on the public availability/services routes, and tightened the career logo validator to reject protocol-relative URLs too
- Added German translations for the new availability badge state and the career admin form
- Moved the availability status strip into the career timeline, shared its data with the homepage, and gave admins inline create/edit/delete for career entries
- Added an 'unavailable' availability status, its badge copy and a regression test
- Added a --only flag to fill-demo-data so single collections can be reseeded without dropping the rest, and guarded every filler against reseeding data that's already there
- Added monogram fallback to career-timeline Avatar for a broken or missing logo image
- Marked the page-ground grid background as an intentional impeccable finding
- Built the two-lane career/education timeline and mounted it on the homepage
- Added a career track to the availability model and seeded real career/education history
- Wired STATUS\_SOURCE through to the web containers
- Dropped the AI-powered branding from the site's title and meta description
- Overlaid idlePct and latency onto the default metrion status view
- Added a date-range selector to the status page, with URL sync and range-specific rendering
- Let GET /api/status accept a from/to date range on the Metrion source
- Fixed the white background flash on load by applying the theme before first paint
- Rebuilt the status report on Metrion behind STATUS\_SOURCE, with a staleness guard and stale-cache retention
- Updated privacy page to say check history is now also kept without a deletion date in Metrion
- Made the checker deploy fail when the Function App has no registered functions
- Made the Metrion sink address monitors by key and emit uptime.idle for ARM checks
- Gave every monitor an explicit Metrion key, required on create and unique
- Excluded test files from the monitor checker function entry glob and documented the deploy check
- Trusted one proxy hop so rate limits key on the real visitor address
- Made the raw monitors list admin-only and sent the admin token on the status poll
- Hid container app names and raw error text from anonymous status callers and cached the report for 10 seconds
- Rewrote privacy page hosting, log and status texts to match the Contabo setup
- Showed median latency and worst p95 on the status page tile and matched the legend to the new severity bands
- Reported median and p95 latency per monitor over the last 24 hours
- Deduped the Metrion netviz entry against its Mongo monitor by URL host label
- Made history bar colour depend on downtime duration instead of any failure
- Recorded the fetch error cause code in failed monitor checks
- Re-probed a failed HTTP monitor check once before recording it
- Treated an Activating revision as up in the ARM monitor check
- Synced prod compose with the VPS copy: previews-registry mount and metrion comment wording
- Synced the tracked Caddyfile with the VPS copy and templated the preview basic-auth hash
- Pointed the status page at the VPS ingest public endpoint and added METRION\_STATUS\_URL to the prod compose
- Set version to v6.3.12

## v6.3.12 - 2026-09-15

- Hardened the Metrion status fetch against malformed payloads and outage storms
- Disclosed Metrion as a second data source on the status and hosting privacy sections
- Showed the data source and rendered Metrion-only entries on the status page
- Merged Metrion's uptime data into the status page, adding only what Mongo doesn't already monitor
- Added Metrion to the showcased projects seed data
- Bump the application group across 2 directories with 17 updates
- Ran prettier over the footer centering fix and the sync-version test
- Set version to v6.3.11

## v6.3.11 - 2026-09-13

- Added a Metrion sink so the uptime checker also reports to Metrion
- Made the footer version pill truly centered regardless of content width
- Set version to v6.3.10

## v6.3.10 - 2026-09-13

- Fixed sync-version misreading an already-correct version as a missing field
- Dropped the arm64 build target for the jobs image, since the base image doesn't publish one
- Reformatted three files with prettier
- Set version to v6.3.9

## v6.3.9 - 2026-09-12

- Shrink copyright text to match build-info pill size
- Point the preussen Caddy block at its blue/green slot
- Split portfolio web into blue/green services for zero-downtime deploys
- Set version to v6.3.8

## v6.3.8 - 2026-09-05

- Roll idle up as healthy, not into the never-green banner
- Set version to v6.3.7

## v6.3.7 - 2026-09-05

- Stop gating the working VPS deploy on the jobs image build
- Set version to v6.3.6

## v6.3.6 - 2026-09-05

- Point the deploy job at the Contabo VPS, not the retired Oracle VM
- Record why a monitor document must never race ahead of its checker's code
- Record the PR-preview infrastructure on the Contabo VPS
- Global error pages, /livez+/readyz, single header owner
- Cut netviz over to automatic HTTPS
- Set version to v6.3.5

## v6.3.5 - 2026-09-05

- Record the Contabo VPS migration
- Check VPS-migrated monitors over HTTP instead of ARM
- Infra(compose): size the production stack for the shared Contabo VPS
- Infra(caddy): serve portfolio, preussen-web and netviz from the Contabo VPS
- Distinguish 404 from 500 rendering
- Return 404 for unknown SPA routes instead of 200
- Self-host fonts and add a standalone /impressum page
- Update GitLab username default to WoofiOwO
- Move hosting to an Oracle Always Free VM; add idle/degraded status semantics
- Bind MongoDB to loopback and stop containers restarting on reboot
- Add Nutrilens to the status checker
- Set version to v6.3.4

## v6.3.4 - 2026-08-02

- Polish(ui): add cursor-pointer to buttons that were missing it
- Bring projects, error and status pages onto the shared token system
- Restore the profile portrait's width at every breakpoint
- Set version to v6.3.3

## v6.3.3 - 2026-07-25

- Keep the database password out of the startup logs
- Set version to v6.3.2

## v6.3.2 - 2026-07-25

- Read the gift receipt under a managed identity
- Set version to v6.3.1

## v6.3.1 - 2026-07-25

- Let the contribution grid reach its own first and last column
- Set version to v6.3.0

## v6.3.0 - 2026-07-25

- Serve the gift receipt from private blob storage
- Hand over the seven-month voucher on the milestone card
- Wrap the nav label message to the print width
- Update secret navigation label to a more engaging phrase
- Mark every monthly anniversary on the secret page
- Bump the github-actions group with 4 updates (#24)
- Let dependabot update github-actions majors
- Do not deploy the monitor checker on a Dependabot merge (#23)
- Bump the application group across 2 directories with 10 updates (#22)
- Standardize dependabot: monthly, grouped, one PR per ecosystem
- Relabel badge as visitors
- Add repo view counter badge to README
- Give the German heading the same parenthetical as English (#21)
- Set version to v6.2.1

## v6.2.1 - 2026-07-19

- Correct typo in heading on LovePage
- Set version to v6.2.0

## v6.2.0 - 2026-07-19

- Tighten the German copy on the secret page (#20)
- Implement secret page with unlock functionality and secret combo
- Set version to v6.1.4

## v6.1.4 - 2026-07-18

- Canonicalise on www and redirect the apex to it
- Set version to v6.1.3

## v6.1.3 - 2026-07-17

- Cover uptime %, null-when-no-samples, and downtime duration
- Set version to v6.1.2

## v6.1.2 - 2026-07-16

- Downgrade version to 6.1.1 across all packages
- Removed max inactive revisions limit from Azure Container App deployment step
- Set version to v6.1.2
- Update GitLab activity URL to correct endpoint
- Cap the revision history so it stops growing without bound
- Bump the application group in /application with 2 updates (#16)
- Set version to v6.1.1

## v6.1.1 - 2026-07-14

- State the scale explicitly on deploy
- Set version to v6.1.0

## v6.1.0 - 2026-07-13

- Broaden the hero bio and link LinkedIn (#17)
- Tighten the boot sequence by ~1s
- Bump trufflesecurity/trufflehog from 3.90.8 to 3.95.9 (#13)
- One grouped dependabot PR per ecosystem, at most one open
- Slow dependabot npm updates to monthly
- Slow dependabot to monthly
- Stamp the release version into the image build context
- Re-record the walkthrough at 60fps against the current site (#12)
- Ignore major bumps in every ecosystem, not just the npm workspace
- Author the version bump as the repo owner, not a bot
- Update contact, homepage, projects, and status images
- Name each Container App revision after the version it runs (#11)
- Name each Container App revision after the version it runs
- Set version to v6.0.1

## v6.0.1 - 2026-07-12

- Push a plain image manifest so ACR cleanups can't gut the image (#10)
- Bump eslint from 9.39.5 to 10.7.0 in /application/jobs (#8)
- Bump node from 22-alpine to 26-alpine in /application (#5)
- Bump prettier-plugin-tailwindcss (#9)
- Bump @eslint/js in /application/jobs (#7)
- Bump docker/setup-buildx-action from 3 to 4 (#6)
- Bump docker/login-action from 3 to 4 (#4)
- Bump actions/download-artifact from 4 to 8 (#3)
- Bump docker/build-push-action from 6 to 7 (#2)
- Bump actions/setup-node from 4 to 6 (#1)
- Rename CONTRIBUTIONS\_SCHEDULE to CONTRIBUTIONS\_CRON for clarity and update related references
- Initialize workspace and sync versioning across packages
- Reformat .prettierrc.json files for consistent formatting across applications
- Reformatted whole application
- Integrate AvailabilityTimeline and ActivityHeatmap components in homepage; enhance contact page layout
- Add availability and contribution models with schemas for data handling
- Add service model and CRUD routes for services and availability
- Standardize formatting and improve code readability in DefaultLayout component
- Add functions to fill services and availability data in demo database
- Add additional API routes for services, availability, and activity
- Add availability and services data models with CRUD handlers
- Added ServicesPage component for managing and displaying services
- Add AvailabilityTimeline component for managing and visualizing availability entries
- Add ActivityHeatmap component for visualizing contributions over time
- Add services page route to the application
- Add optional GitHub and GitLab credentials for activity heatmap and contributions sync
- Update .env.example with GitHub and GitLab configuration details
- Update homepage styles and improve accessibility
- Increase max-width for various pages to enhance layout
- Update contact email in imprint page
- Add react-icons package and enhance internationalization support
- Enhance status page with improved layout and additional meta tags for SEO
- Refactor status page components for improved styling and functionality
- Removed auto discovery
- Implement loading screen and enhance homepage layout with updated content

## v6.0.0 - 2026-07-09

- Revamp homepage and contact page with updated content and layout

## v5.3.0 - 2026-07-09

- Add idle status for scale-to-zero container apps in status page
- Add Dockerfile and .dockerignore for monitor-checker service
- Enhance container app health check logic to support scale-to-zero state
- Add working\_dir for fill-demo-data service in docker-compose
- Update build context for fill-demo-data and web services in docker-compose

## v5.2.0 - 2026-07-09

- Add scaleToZero property to containerApp schema and update monitor-checker logic

## v5.1.0 - 2026-07-08

- Update monitors configuration with new entries and structure
- Added new version of checking the uptime of the azure containerapps

## v5.0.0 - 2026-07-08

- Streamline Azure Functions deployment workflow and improve step clarity
- Add repository metadata and improve package descriptions across applications
- Update comments for clarity and consistency in deploy-monitor-checker workflow
- Update Azure Functions deployment workflow with OIDC login and zip packaging
- Implement error handling middleware and logging
- Enhance status tracking with severity tiers and daily history aggregation

## v4.1.0 - 2026-07-07

- Implement monitor grouping and editing functionality with updated data handling

## v4.0.2 - 2026-07-07

- Update status link to use a dedicated statusUrl function for consistent subdomain resolution

## v4.0.1 - 2026-07-07

- Update status link to use window.location for correct protocol and host

## v4.0.0 - 2026-07-07

- Initialize portfolio web application with essential routes and configurations
- Update README and add monitor data; enhance project details and include new screenshots
- Added standalone status page with routing and server configuration
- Implement status page as a standalone subdomain and update routing
- Implement status monitoring feature with status page and periodic checks
- Added all missing projects

## v3.2.1 - 2026-07-03

- Update nav link classes to include flexbox for better alignment
- Update eslint comment for clarity on context and hook export

## v3.2.0 - 2026-07-03

- Enhance SEO and localization support with meta tags, language options, and new pages

## v3.1.0 - 2026-07-02

- Add favicon to navigation link in default layout
- Update MongoDB connection string to use 'portfolio-app' for consistency
- Update variable names and improve healthcheck command in Docker setup
- Enhance Dockerfile with improved metadata and comments for clarity

## v3.0.1 - 2026-07-02

- Update variable names and improve healthcheck command in Docker setup
- Enhance Dockerfile with improved metadata and comments for clarity
- Enhance CI workflows with client linting and improved release process
- Improve image tag resolution and add error handling in release workflow

## v2.0.1 - 2026-07-01

- Add live demo label function to format demo URLs in project cards

## v2.0.0 - 2026-07-01

- Update admin password hash generation instructions and remove hash-password script
- Implement admin authentication with login/logout functionality and secure environment variable handling

## v1.2.0 - 2026-07-01

- Update admin credentials handling and adjust login route path

## v1.1.1 - 2026-05-28

- Fixed bug that the tech dropdown is always open when the form is in edit mode, and added logic to close it when clicking outside of it

## v1.1.0 - 2026-05-28

- Added footer with version information from build metadata (injected via Dockerfile build args and exposed by new /api/info endpoint)

## v1.0.0 - 2026-05-28

- Added example toke, and added it to the createProject function in the common.js file for testing purposes
- Added better comments
- Added new workflows
- Added live demo
- Added password to gitignore
- Enhanced copy and npm install for production in Dockerfile
- Added w-full and fixed onColorChange in NewTechRow component. Also added missing closing bracket for ProjectsPage component.
- Added w-full to main to make it take the full width of the container, allowing the content to stretch across the entire width of the page.
- Corrected toHex decoder
- Removed useless line
- Added color pallete and picker
- Added auth and post, update and delete for projects and technologies
- Corrected a to link
- Improved contact-page
- Fixed overflow issue in default layout and removed portfolio project from projects data
- Updated default layout to use a custom dropdown for theme selection instead of the native details/summary elements, improving accessibility and user experience.
- Added vite build options to disable source maps and set target to es2020
- Define color palette for technologies and programming languages in Tailwind config
- Removed unneeded package dependency @tailwindplus/elements
- Added correct date formatting using react-intl and Intl.DateTimeFormat API, ensuring dates are displayed in the user's local timezone and format.
- Added fullstack feature to display projects with technologies on the frontend, including database seeding and query parameter validation for embedding related data.
- Added proxy configuration to vite.config.js to enable API calls to backend during development
- Added safelist to tailwind config to prevent purging of dynamic classes
- Added full-demo-data script to package.json
- Implemented create, get and getById handlers for projects, added technology model, updated project model to reference technologies, and added database connection setup with optional database recreation.
- Added ignore of coverage and dist folders for client app
- Corrected name for the mongo database in the test instructions.
- Added explanation of how to run the website locally and how to run the tests for the backend.
- Added default sorting params
- Added embed to the allowed field list
- Corrected catch block to handle mongoose validation errors and other errors separately
- Added validation for query parameters in the getAllProjects handler, added error handling middleware, and created project and technology models. Also fixed some styling issues in the client code.
- Removed unecessary horizontal rules and updated the README.md to improve readability and structure.
- Added contact-, error, and privacy policy pages, updated routes and default layout with footer links
- Added feature for links to open on a new tab
- Removed necessary whitespace
- Enhanced homepage
- Added first basic projects page
- Added tailwind css support, updated ReadMe with project structure  and finished the homepage
- Added security.md
- Corrected start script
- Split into linting and secret detection
- Added push workflow
- Updated path for sarif upload in lint workflow
- Added checkout\_path to upload-sarif step in lint.yml
- Added results.sarif to .gitignore and updated lint.yml to upload SARIF from app directory
- Added correct linter setup
- Added linter with security tab
- Set node version to 22
- Removed formatter
- Correct root directory for linting in CI workflow
- Added missing change directory step in lint workflow
- Added linter and secret scan workflows
- Added linter and corrected linting mistakes
- Added initial express config, health checks and logging
- Added terminus and winston logger deps
- Added prettier base config
- Added basic dockerfile for express backend, with healthcheck and graceful shutdown
- Added basic project files and structure for portfolio website, including README, package.json, index.html, favicon, and eslint config.
- Corrected space
- Corrected englisch grammar and typos
- Updated portfolio README with new project and tech stack details
- Initial commit
