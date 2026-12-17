# NEXORA — The Insider Within

**Case NX-2411 | Digital forensics classroom investigation**

A fictional investigation with English interface and bilingual narrative following the reported leak of PROJECT NOVA. Students work through seven chapters and eleven checkpoints, download selected forensic artifacts, submit short findings, revisit released material in the Evidence Locker, and select the strongest supported suspect using character portraits and evidence groups.

## Open locally

Extract this ZIP. Open a terminal in the extracted project folder (the folder containing `index.html`) and run:

```bash
python -m http.server 8000
```

On Windows, if `python` is not recognized, try `py -m http.server 8000`. Open http://localhost:8000 in a current browser. No database, npm packages or backend server are required. Running from HTTPS (GitHub Pages) or localhost enables browser-based SHA-256 answer verification.

## Publish through GitHub Pages

1. Create a new GitHub repository, for example `nexora-forensics`.
2. Upload **the contents** of this extracted project folder to the repository root, including `index.html`, `styles.css`, `scripts/`, `assets/`, `evidence/`, and `.nojekyll`.
3. Go to **Settings → Pages → Build and deployment**.
4. Choose **Deploy from a branch**, select **main**, then **/(root)**, and save.
5. Wait for Pages to deploy. Use the live Pages URL displayed in Settings for students; share the repository URL with your instructor as requested.
6. Test the full flow on a classroom Windows computer before class.

Official guide: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Class challenge

Use a classroom alias (not an email or student ID). Starting the case starts the elapsed timer, including time away from the page. The score is 100 points per completed checkpoint and 200 for the verdict, with 5 points deducted for each unique hint used and 10 points for each incorrect submission (minimum zero; maximum 1300). The class winner has the highest score, with shorter elapsed time breaking ties. The separate offline leaderboard can also identify the fastest retained result. Students should download their JSON result and send it to the instructor. Do not upload the instructor tool or private guide to the public site. Version 4 uses a new local progress key because the final checkpoints have changed; earlier progress will not carry over.

## Classroom preparation

Have students open **Toolkit** before the session. Tools link to official publisher pages, rather than redistributed installers. Confirm the exact versions you tested on the classroom computers, required runtimes, and tool timestamp display settings. The exercise presents 03 December 2026 local case time as UTC+03:00 where requested; review raw timestamp interpretations before the lab. Registry timestamps explicitly displayed in UTC require +3 hours for this exercise; do not add the offset again when already local. In WinPrefetchView, Last Run Time is the newest timestamp; inspect Last Run Times for earlier executions on the incident date. Time answers accept 24-hour or 12-hour formats (with AM/PM, Arabic ص/م or no suffix; unmarked 1–11 hour values are treated as PM in this evening case). The first checkpoint accepts the archive filename or exact recorded full path and asks for the logon session matched to the file-access event, not every session for that account.

Music starts on the first Begin investigation click unless the user has chosen to mute it. Play music / Music on controls playback, and the volume slider adjusts it. The original synthesized ambient soundtrack is automatically paused during the audio analysis checkpoint. Browsers may require an explicit click to play sound after refreshing. A short unlock cue follows the same opt-in setting. Work from copies of original evidence. The Evidence Locker has a downloadable SHA-256 manifest for the files released so far.

## Important: static-site limits and privacy

- This is an educational challenge, **not a secure assessment service**. GitHub Pages publishes static files. Users who browse the repository/source or directly access assets can inspect later evidence or bypass client-side gates. Answer checks use hashes to avoid immediately showing most answers in the UI, not to provide security. The final narrative is also present in the client code.
- Progress, classroom alias, elapsed time and score remain in the current browser's local storage. There is no password account or live server-side grade collection. Students can export their completed result as JSON and download a printable training certificate. The instructor can import the result files into the separate offline instructor leaderboard supplied outside this repository. Scores are not authenticated: confirm results before awarding prizes.
- Never publish the separate instructor pack, answer exports, VM image, snapshots, or unrelated private information. The supplied Windows artifacts were collected from a training VM; before uploading them publicly, the instructor should review them for unintended personal data and identifiers.
- All company records, photographs, characters, and events are fictional classroom material; Windows artifacts are training captures. The supplied artifacts support file access, removable-media connection and an intended suspect hypothesis, but do not conclusively prove actual copying or a real person's guilt.
- A secure release or grading workflow needs a backend with server-side access controls and validation, or instructor-controlled releases. Do not depend on the static page for secrecy.

## Project layout

```
index.html
styles.css
.nojekyll
scripts/
  case-data.js      English interface, bilingual story, evidence metadata, question definitions
  app.js            Interactions, checkpoints, locker, toolkit and verdict
assets/
  finance-reference.webp
  ambient.mp3
  portraits/
evidence/
  Original selected evidence and two artifact ZIPs
  SHA256SUMS.txt
  Student_Lab_Guide.md
```

No instructor material is included in this package. 
