// ===== League settings — edit this file to change the draft or scoring =====
window.LEAGUE = {
  name: "NFL Team Draft 2026",
  season: 2026, // the year the season STARTS (2026/27 season = 2026)

  // Team codes are ESPN abbreviations.
  owners: {
    Kevin: ["LAR", "NE", "LAC", "CHI", "KC", "WSH", "ATL", "MIA"],
    Alex:  ["DET", "HOU", "SEA", "DAL", "SF", "MIN", "CAR", "CLE"],
    Nick:  ["BUF", "CIN", "TB", "GB", "NYG", "PIT", "TEN", "ARI"],
    Josh:  ["BAL", "PHI", "JAX", "DEN", "NO", "IND", "NYJ", "LV"],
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
