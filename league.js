// ===== League settings — edit this file to change the draft or scoring =====
// Team codes are ESPN abbreviations. Season = the year the season STARTS (2026/27 season = 2026).
window.LEAGUE = {
  name: "NFL Team Draft",
  currentSeason: 2026,

  seasons: {
    2026: {
      owners: {
        Kevin: ["LAR", "NE", "LAC", "CHI", "KC", "WSH", "ATL", "MIA"],
        Alex:  ["DET", "HOU", "SEA", "DAL", "SF", "MIN", "CAR", "CLE"],
        Nick:  ["BUF", "CIN", "TB", "GB", "NYG", "PIT", "TEN", "ARI"],
        Josh:  ["BAL", "PHI", "JAX", "DEN", "NO", "IND", "NYJ", "LV"],
      },
    },
    2025: {
      owners: {
        Kevin: ["BAL", "DET", "WSH", "CIN", "MIN", "SEA", "LV", "CLE"],
        Alex:  ["KC", "SF", "HOU", "DEN", "ATL", "CAR", "TEN", "NO"],
        Josh:  ["BUF", "GB", "TB", "JAX", "NE", "MIA", "DAL", "NYG"],
        Nick:  ["PHI", "LAR", "CHI", "LAC", "PIT", "ARI", "IND", "NYJ"],
      },
    },
  },

  points: {
    regularSeasonWin: 1,
    clinchPlayoffs: 1,
    divisionWinner: 2,
    playoffWin: 2,         // every playoff game won (incl. conf. championship & Super Bowl)
    conferenceChampion: 2, // on top of the playoff win for that game
    superBowlWin: 4,       // on top of the playoff win for that game
  },
};
