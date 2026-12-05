# NFL Team Draft — Live Standings

A single static web page that shows each person's points, pulled live from ESPN's public NFL data
every time someone opens it (and every 5 minutes while it's open). No server, no database, no manual updates.

- `league.js` — who drafted which teams, and the point values. Edit this to change anything.
- `index.html` — the page itself.

## How points are figured out

| Rule | Where it comes from |
|---|---|
| Regular-season win (1) | ESPN standings, wins |
| Clinch playoffs (1) | ESPN clinch flag `x`, `y`, `z` or `*` |
| Division winner (2) | ESPN clinch flag `z` or `*` (only once it's clinched) |
| Playoff win (2) | Each completed playoff game won (Wild Card, Divisional, Conference, Super Bowl) |
| Conference champion (2) | Winner of the conference championship game |
| Super Bowl win (4) | Winner of the Super Bowl |

Points stack: a Super Bowl champ gets 2 for the playoff win **plus** 4 for the title.
To change that, adjust the numbers in `league.js`.

## Free hosting (GitHub Pages)

1. Create a free GitHub account and a new **public** repository, e.g. `nfl-team-draft`.
2. Upload `index.html` and `league.js` (Add file → Upload files → Commit).
3. Settings → Pages → Source: "Deploy from a branch", Branch: `main`, folder `/ (root)` → Save.
4. After about a minute the site is live at `https://<your-username>.github.io/nfl-team-draft/`.

Netlify Drop (drag the folder onto app.netlify.com/drop) or Cloudflare Pages work too.

## Run it locally

```powershell
python -m http.server 8000
```
then open http://localhost:8000.
