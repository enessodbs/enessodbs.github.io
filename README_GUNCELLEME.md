# Enes Odabaş — Portfolio / CV aligned edition (December 2026)

This package contains an updated, static GitHub Pages portfolio site. It is intended to replace the contents of the existing `enessodbs.github.io` repository, not its `.git` directory.

## Career highlights refresh (December 2026)

- Replaced the ticket-count tile with **Systems / Sistem** to highlight Windows Server, Active Directory, and VMware ESXi. All other sections and statistics are unchanged.

- Replaced generic broadcast monitoring stats with four CV-aligned highlights: **28 locations**, **FortiGate administration**, **L2/L3 networking**, and **Systems administration (Windows Server, Active Directory, VMware ESXi)**.
- Added a short explanatory line under each headline in Turkish and English.
- Kept original deep-indigo color scheme and added responsive two-column layout on mobile/tablet.
- No other portfolio sections were changed in this update.

## Skills section fix (December 2026)

- Fixed a data binding issue: the skills list was stored as pairs `[label, details]`, while the view expected objects `{k, v}`.
- The component now maps the data to `{k, v}` before rendering so both Turkish and English skill cards display correctly.
- Other portfolio information and styling remain unchanged.

## Updates

- Career headline: IT Specialist | Systems & Software Support | Network & Security.
- ISOFT title and L2/L3 operations updated, including SQL Server, Elasticsearch, Windows HA, Kibana, Grafana, Jira, Docker/RabbitMQ troubleshooting.
- Manuka responsibilities updated: FortiGate end-to-end administration, firewall policies, Web Filtering, Application Control, Fortinet L2/L3 switching, Aruba/HP, Active Directory, Microsoft 365 and support for 25 stores + 2 HQ + 1 warehouse.
- NSE 1 (2025), NSE 2 (2026), NSE 3 (2026) plus other existing training links.
- Education and language info brought in line with latest ATS CV.
- `resume.pdf` updated to latest ATS CV (NSE 2 corrected to 2026).
- Personal projects retained as a separate section **after** experience, skills, and certifications. Old references section removed to match the CV.
- Social preview (`og-image.png`) and SEO title/description updated.
- Broken project screenshot control hidden because the screenshot assets were not included in the uploaded site ZIP.
- Original font assets are not redistributed. The site now uses system fonts.

## Local preview

In a terminal in the website folder:

```powershell
py -3 -m http.server 8000
```

Open http://localhost:8000/ and verify both TR/EN, CV button, certificate links, contact links and navigation. Stop with Ctrl+C.

## Publish to GitHub Pages

1. Back up your existing repository.
2. Copy the files from this folder into the root of your local `enessodbs.github.io` repository. **Do not remove your existing `.git` folder.**
3. From the repository folder:

```bash
git add -A
git commit -m "Align portfolio with latest IT CV and NSE certifications"
git push origin main
```

4. Verify the public page at https://enessodbs.github.io/ after GitHub Pages deploys; hard refresh if cached.

## Notes

- Credential links for NSE 1/2 use the existing public Credly badge URLs supplied in the original site. If you prefer updated public share URLs, replace them in `assets/js/app.js` (`CERTS`). Do not use private `earner/earned` links on a public portfolio.
- The site's project section is separate from the ATS CV and does not appear in the downloaded resume.
- The contact form opens the user's mail app unless a form endpoint is configured; no server-side form handler is included.
- No site has been deployed or pushed to GitHub by this package.
