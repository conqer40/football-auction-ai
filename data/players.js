// قاعدة بيانات أساطير ونجوم كرة القدم (مصر، العرب، أوروبا، والأساطير العالمية)
export const positions = ["GK","RB","CB","CB","LB","CDM","CM","CAM","RW","LW","ST"];
export const futsalPositions = ["GK","CB","CM","CAM","ST"];

export const positionLabels = {
  "GK": "حارس مرمى",
  "RB": "ظهير أيمن",
  "CB": "قلب دفاع",
  "LB": "ظهير أيسر",
  "CDM": "وسط دفاعي / ارتكاز",
  "CM": "وسط ميدان",
  "CAM": "صانع ألعاب / وسط هجومي",
  "RW": "جناح أيمن",
  "LW": "جناح أيسر",
  "ST": "رأس حربة / مهاجم"
};

export const players = [
  {
    "name": "Gianluigi Buffon",
    "position": "GK",
    "rating": 96,
    "era": "2001-2017",
    "club": "Juventus / Italy",
    "flag": "🇮🇹",
    "stats": {
      "pac": 88,
      "sho": 70,
      "pas": 78,
      "dri": 84,
      "def": 97,
      "phy": 91
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Norway_Italy_-_June_2025_A_44_%28Gianluigi_Buffon%29.jpg/330px-Norway_Italy_-_June_2025_A_44_%28Gianluigi_Buffon%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european",
      "legends"
    ]
  },
  {
    "name": "Iker Casillas",
    "position": "GK",
    "rating": 95,
    "era": "2007-2012",
    "club": "Real Madrid / Spain",
    "flag": "🇪🇸",
    "stats": {
      "pac": 92,
      "sho": 65,
      "pas": 79,
      "dri": 87,
      "def": 95,
      "phy": 86
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Iker-Casillas-SportsTrade-2021-cropped.jpg/330px-Iker-Casillas-SportsTrade-2021-cropped.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european",
      "legends"
    ]
  },
  {
    "name": "Manuel Neuer",
    "position": "GK",
    "rating": 96,
    "era": "2012-2018",
    "club": "Bayern Munich / Germany",
    "flag": "🇩🇪",
    "stats": {
      "pac": 89,
      "sho": 72,
      "pas": 91,
      "dri": 88,
      "def": 96,
      "phy": 92
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Manuel_Neuer_Ecuador_v_Germany_25_June_2026-148.jpg/330px-Manuel_Neuer_Ecuador_v_Germany_25_June_2026-148.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Petr Čech",
    "position": "GK",
    "rating": 94,
    "era": "2004-2010",
    "club": "Chelsea / Czechia",
    "flag": "🇨🇿",
    "stats": {
      "pac": 86,
      "sho": 60,
      "pas": 75,
      "dri": 82,
      "def": 94,
      "phy": 89
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/7/75/Arsenal_players_training_before_2019_UEFA_Europa_League_final_07_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Edwin van der Sar",
    "position": "GK",
    "rating": 93,
    "era": "2006-2011",
    "club": "Manchester United / Netherlands",
    "flag": "🇳🇱",
    "stats": {
      "pac": 85,
      "sho": 62,
      "pas": 84,
      "dri": 80,
      "def": 93,
      "phy": 87
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Edwin_van_der_Sar_2015.jpg/330px-Edwin_van_der_Sar_2015.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Thibaut Courtois",
    "position": "GK",
    "rating": 94,
    "era": "2018-2024",
    "club": "Real Madrid / Belgium",
    "flag": "🇧🇪",
    "stats": {
      "pac": 85,
      "sho": 62,
      "pas": 79,
      "dri": 82,
      "def": 94,
      "phy": 90
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Thibaut_Courtois_at_the_2018_World_Cup_%28cropped%29.jpg/330px-Thibaut_Courtois_at_the_2018_World_Cup_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Alisson Becker",
    "position": "GK",
    "rating": 93,
    "era": "2018-2023",
    "club": "Liverpool / Brazil",
    "flag": "🇧🇷",
    "stats": {
      "pac": 87,
      "sho": 65,
      "pas": 86,
      "dri": 85,
      "def": 93,
      "phy": 89
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Alisson_Becker_Brazil_V_Morocco_13_June_2026-117_%28cropped%29.jpg/330px-Alisson_Becker_Brazil_V_Morocco_13_June_2026-117_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all"
    ]
  },
  {
    "name": "Jan Oblak",
    "position": "GK",
    "rating": 93,
    "era": "2016-2021",
    "club": "Atlético Madrid / Slovenia",
    "flag": "🇸🇮",
    "stats": {
      "pac": 86,
      "sho": 60,
      "pas": 76,
      "dri": 81,
      "def": 94,
      "phy": 88
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Jan_Oblak_2019.jpg/330px-Jan_Oblak_2019.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all"
    ]
  },
  {
    "name": "Dida",
    "position": "GK",
    "rating": 91,
    "era": "2002-2007",
    "club": "AC Milan / Brazil",
    "flag": "🇧🇷",
    "stats": {
      "pac": 87,
      "sho": 60,
      "pas": 72,
      "dri": 80,
      "def": 91,
      "phy": 89
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/Dida-wikipedia_%28cropped_2%29.png/330px-Dida-wikipedia_%28cropped_2%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all"
    ]
  },
  {
    "name": "Víctor Valdés",
    "position": "GK",
    "rating": 90,
    "era": "2008-2012",
    "club": "Barcelona / Spain",
    "flag": "🇪🇸",
    "stats": {
      "pac": 88,
      "sho": 60,
      "pas": 85,
      "dri": 82,
      "def": 90,
      "phy": 84
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Spain_-_Chile_-_10-09-2013_-_Geneva_-_Victor_Valdes_6_%28cropped%29.jpg/330px-Spain_-_Chile_-_10-09-2013_-_Geneva_-_Victor_Valdes_6_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Keylor Navas",
    "position": "GK",
    "rating": 92,
    "era": "2015-2019",
    "club": "Real Madrid / Costa Rica",
    "flag": "🇨🇷",
    "stats": {
      "pac": 91,
      "sho": 60,
      "pas": 77,
      "dri": 84,
      "def": 92,
      "phy": 85
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/Keylor_Navas_2018_%28cropped%29.jpg/330px-Keylor_Navas_2018_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all"
    ]
  },
  {
    "name": "Marc-André ter Stegen",
    "position": "GK",
    "rating": 92,
    "era": "2017-2023",
    "club": "Barcelona / Germany",
    "flag": "🇩🇪",
    "stats": {
      "pac": 86,
      "sho": 62,
      "pas": 89,
      "dri": 86,
      "def": 92,
      "phy": 86
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/Marc-Andre_Ter_Stegen_ACCI_FCBARCELONA_Turisme_Catalunya_gira_pretemporada_CATPRESS.jpg/330px-Marc-Andre_Ter_Stegen_ACCI_FCBARCELONA_Turisme_Catalunya_gira_pretemporada_CATPRESS.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "David De Gea",
    "position": "GK",
    "rating": 92,
    "era": "2014-2018",
    "club": "Manchester United / Spain",
    "flag": "🇪🇸",
    "stats": {
      "pac": 90,
      "sho": 60,
      "pas": 80,
      "dri": 85,
      "def": 92,
      "phy": 83
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/David_de_Gea_2017.jpg/330px-David_de_Gea_2017.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Hugo Lloris",
    "position": "GK",
    "rating": 90,
    "era": "2016-2021",
    "club": "Tottenham / France",
    "flag": "🇫🇷",
    "stats": {
      "pac": 88,
      "sho": 60,
      "pas": 76,
      "dri": 81,
      "def": 90,
      "phy": 84
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Lloris_2018_%28cropped%29.jpg/330px-Lloris_2018_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Jens Lehmann",
    "position": "GK",
    "rating": 90,
    "era": "2003-2006",
    "club": "Arsenal / Germany",
    "flag": "🇩🇪",
    "stats": {
      "pac": 84,
      "sho": 60,
      "pas": 78,
      "dri": 80,
      "def": 90,
      "phy": 88
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Jens_Lehmann_-_2019202184453_2019-07-21_Champions_for_Charity_-_3017_-_B70I3052_%28cropped%29.jpg/330px-Jens_Lehmann_-_2019202184453_2019-07-21_Champions_for_Charity_-_3017_-_B70I3052_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Emiliano Martínez",
    "position": "GK",
    "rating": 91,
    "era": "2021-2024",
    "club": "Aston Villa / Argentina",
    "flag": "🇦🇷",
    "stats": {
      "pac": 86,
      "sho": 62,
      "pas": 82,
      "dri": 82,
      "def": 91,
      "phy": 90
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Emiliano_Martinez_Argentina_v_Egypt_7_July_2026-093_%28cropped%29.jpg/330px-Emiliano_Martinez_Argentina_v_Egypt_7_July_2026-093_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all"
    ]
  },
  {
    "name": "Dani Alves",
    "position": "RB",
    "rating": 96,
    "era": "2008-2015",
    "club": "Barcelona / Brazil",
    "flag": "🇧🇷",
    "stats": {
      "pac": 94,
      "sho": 82,
      "pas": 91,
      "dri": 92,
      "def": 88,
      "phy": 86
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/d/dd/07_07_2019_Final_da_Copa_Am%C3%A9rica_2019_%2848226649586%29_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "categories": [
      "all"
    ]
  },
  {
    "name": "Philipp Lahm",
    "position": "RB",
    "rating": 95,
    "era": "2006-2014",
    "club": "Bayern Munich / Germany",
    "flag": "🇩🇪",
    "stats": {
      "pac": 89,
      "sho": 75,
      "pas": 93,
      "dri": 90,
      "def": 94,
      "phy": 82
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Philipp_Lahm_auf_der_Berlinale_2024%2C_Ausschnitt.jpg/330px-Philipp_Lahm_auf_der_Berlinale_2024%2C_Ausschnitt.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Cafu",
    "position": "RB",
    "rating": 95,
    "era": "2000-2005",
    "club": "AC Milan / Brazil",
    "flag": "🇧🇷",
    "stats": {
      "pac": 93,
      "sho": 77,
      "pas": 87,
      "dri": 89,
      "def": 91,
      "phy": 92
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Cafu_-_26.02.2026_-_Cerim%C3%B4nia_de_apresenta%C3%A7%C3%A3o_das_ta%C3%A7as_da_Copa_do_Mundo_de_2026.jpg/330px-Cafu_-_26.02.2026_-_Cerim%C3%B4nia_de_apresenta%C3%A7%C3%A3o_das_ta%C3%A7as_da_Copa_do_Mundo_de_2026.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "legends"
    ]
  },
  {
    "name": "Javier Zanetti",
    "position": "RB",
    "rating": 94,
    "era": "1995-2014",
    "club": "Inter Milan / Argentina",
    "flag": "🇦🇷",
    "stats": {
      "pac": 90,
      "sho": 72,
      "pas": 88,
      "dri": 89,
      "def": 94,
      "phy": 92
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Javier_Zanetti_2011.jpg/330px-Javier_Zanetti_2011.jpg",
    "categories": [
      "all",
      "legends"
    ]
  },
  {
    "name": "Dani Carvajal",
    "position": "RB",
    "rating": 93,
    "era": "2016-2024",
    "club": "Real Madrid / Spain",
    "flag": "🇪🇸",
    "stats": {
      "pac": 88,
      "sho": 70,
      "pas": 85,
      "dri": 85,
      "def": 92,
      "phy": 89
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/UEFA_EURO_qualifiers_Sweden_vs_Spain_20191015_Dani_Carvajal_10_%28cropped%29.jpg/330px-UEFA_EURO_qualifiers_Sweden_vs_Spain_20191015_Dani_Carvajal_10_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Achraf Hakimi",
    "position": "RB",
    "rating": 93,
    "era": "2020-2025",
    "club": "PSG / Inter / Real Madrid / Morocco",
    "flag": "🇲🇦",
    "stats": {
      "pac": 97,
      "sho": 82,
      "pas": 88,
      "dri": 90,
      "def": 88,
      "phy": 87
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/Achraf_Hakimi_2022.jpg/330px-Achraf_Hakimi_2022.jpg",
    "categories": [
      "all",
      "arab"
    ]
  },
  {
    "name": "Trent Alexander-Arnold",
    "position": "RB",
    "rating": 92,
    "era": "2019-2024",
    "club": "Liverpool / England",
    "flag": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "stats": {
      "pac": 84,
      "sho": 83,
      "pas": 96,
      "dri": 86,
      "def": 82,
      "phy": 80
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/5/5d/Trent_Alexander-Arnold_2018_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Kyle Walker",
    "position": "RB",
    "rating": 92,
    "era": "2017-2023",
    "club": "Manchester City / England",
    "flag": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "stats": {
      "pac": 96,
      "sho": 71,
      "pas": 80,
      "dri": 82,
      "def": 89,
      "phy": 91
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/Kyle_Walker.jpg/330px-Kyle_Walker.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Maicon",
    "position": "RB",
    "rating": 93,
    "era": "2008-2011",
    "club": "Inter Milan / Brazil",
    "flag": "🇧🇷",
    "stats": {
      "pac": 91,
      "sho": 82,
      "pas": 84,
      "dri": 87,
      "def": 88,
      "phy": 91
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Maicon_Douglas_Sisenando_-_Inter_Mailand_%282%29.jpg/330px-Maicon_Douglas_Sisenando_-_Inter_Mailand_%282%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all"
    ]
  },
  {
    "name": "Gary Neville",
    "position": "RB",
    "rating": 90,
    "era": "2000-2007",
    "club": "Manchester United / England",
    "flag": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "stats": {
      "pac": 83,
      "sho": 65,
      "pas": 84,
      "dri": 79,
      "def": 90,
      "phy": 86
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Gary_Neville_2012.jpg/330px-Gary_Neville_2012.jpg",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Gianluca Zambrotta",
    "position": "RB",
    "rating": 92,
    "era": "2003-2008",
    "club": "Juventus / Italy",
    "flag": "🇮🇹",
    "stats": {
      "pac": 90,
      "sho": 76,
      "pas": 85,
      "dri": 86,
      "def": 90,
      "phy": 88
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Gianluca_Zambrotta_2019_%28cropped%29.jpg/330px-Gianluca_Zambrotta_2019_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "César Azpilicueta",
    "position": "RB",
    "rating": 90,
    "era": "2015-2020",
    "club": "Chelsea / Spain",
    "flag": "🇪🇸",
    "stats": {
      "pac": 82,
      "sho": 66,
      "pas": 81,
      "dri": 80,
      "def": 91,
      "phy": 87
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/C%C3%A9sar_Azpilicueta%2C_Al_Hilal_SFC_vs_Chelsea_F.C.%2C_9_February_2022.jpg/330px-C%C3%A9sar_Azpilicueta%2C_Al_Hilal_SFC_vs_Chelsea_F.C.%2C_9_February_2022.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Jeremie Frimpong",
    "position": "RB",
    "rating": 89,
    "era": "2023-2025",
    "club": "Leverkusen / Netherlands",
    "flag": "🇳🇱",
    "stats": {
      "pac": 97,
      "sho": 78,
      "pas": 83,
      "dri": 90,
      "def": 78,
      "phy": 79
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Jeremie_Frimpong_04012026_%283%29_%28cropped%29.jpg/330px-Jeremie_Frimpong_04012026_%283%29_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Sergio Ramos",
    "position": "CB",
    "rating": 96,
    "era": "2012-2020",
    "club": "Real Madrid / Spain",
    "flag": "🇪🇸",
    "stats": {
      "pac": 85,
      "sho": 82,
      "pas": 84,
      "dri": 81,
      "def": 96,
      "phy": 94
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Sergio_Ramos_Interview_2021_%28cropped%29.jpg/330px-Sergio_Ramos_Interview_2021_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Paolo Maldini",
    "position": "CB",
    "rating": 97,
    "era": "2000-2007",
    "club": "AC Milan / Italy",
    "flag": "🇮🇹",
    "stats": {
      "pac": 87,
      "sho": 62,
      "pas": 82,
      "dri": 79,
      "def": 98,
      "phy": 92
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Paolo_Maldini_AC_Milan_Technical_director_2018.jpg/330px-Paolo_Maldini_AC_Milan_Technical_director_2018.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european",
      "legends"
    ]
  },
  {
    "name": "Alessandro Nesta",
    "position": "CB",
    "rating": 96,
    "era": "2000-2007",
    "club": "AC Milan / Italy",
    "flag": "🇮🇹",
    "stats": {
      "pac": 84,
      "sho": 55,
      "pas": 78,
      "dri": 76,
      "def": 97,
      "phy": 91
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Alessandro_Nesta_as_Miami_FC_Manager.jpg/330px-Alessandro_Nesta_as_Miami_FC_Manager.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european",
      "legends"
    ]
  },
  {
    "name": "Fabio Cannavaro",
    "position": "CB",
    "rating": 96,
    "era": "2002-2006",
    "club": "Juventus / Italy",
    "flag": "🇮🇹",
    "stats": {
      "pac": 86,
      "sho": 58,
      "pas": 74,
      "dri": 75,
      "def": 97,
      "phy": 92
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/Fabio_Cannavaro_2011.jpg/330px-Fabio_Cannavaro_2011.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european",
      "legends"
    ]
  },
  {
    "name": "Carles Puyol",
    "position": "CB",
    "rating": 95,
    "era": "2005-2011",
    "club": "Barcelona / Spain",
    "flag": "🇪🇸",
    "stats": {
      "pac": 83,
      "sho": 55,
      "pas": 76,
      "dri": 74,
      "def": 96,
      "phy": 95
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Premios_Goya_2020_-_Carles_Pujol.jpg/330px-Premios_Goya_2020_-_Carles_Pujol.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european",
      "legends"
    ]
  },
  {
    "name": "Virgil van Dijk",
    "position": "CB",
    "rating": 95,
    "era": "2018-2022",
    "club": "Liverpool / Netherlands",
    "flag": "🇳🇱",
    "stats": {
      "pac": 85,
      "sho": 68,
      "pas": 82,
      "dri": 79,
      "def": 96,
      "phy": 95
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/20160604_AUT_NED_8876_%28cropped%29.jpg/330px-20160604_AUT_NED_8876_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Nemanja Vidić",
    "position": "CB",
    "rating": 94,
    "era": "2007-2012",
    "club": "Manchester United / Serbia",
    "flag": "🇷🇸",
    "stats": {
      "pac": 80,
      "sho": 58,
      "pas": 70,
      "dri": 68,
      "def": 96,
      "phy": 97
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Vidi%C4%87_%28cropped%29.jpg/330px-Vidi%C4%87_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all"
    ]
  },
  {
    "name": "Rio Ferdinand",
    "position": "CB",
    "rating": 94,
    "era": "2004-2010",
    "club": "Manchester United / England",
    "flag": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "stats": {
      "pac": 86,
      "sho": 56,
      "pas": 80,
      "dri": 78,
      "def": 95,
      "phy": 90
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Web_Summit_2015_-_Dublin%2C_Ireland_-_22183056474_%28cropped%29.jpg/330px-Web_Summit_2015_-_Dublin%2C_Ireland_-_22183056474_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "John Terry",
    "position": "CB",
    "rating": 94,
    "era": "2004-2012",
    "club": "Chelsea / England",
    "flag": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "stats": {
      "pac": 78,
      "sho": 64,
      "pas": 76,
      "dri": 70,
      "def": 96,
      "phy": 94
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/John_Terry_at_pro-am_Wentworth_golf_course_September_2023_%28cropped%29.jpg/330px-John_Terry_at_pro-am_Wentworth_golf_course_September_2023_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Gerard Piqué",
    "position": "CB",
    "rating": 93,
    "era": "2009-2016",
    "club": "Barcelona / Spain",
    "flag": "🇪🇸",
    "stats": {
      "pac": 78,
      "sho": 70,
      "pas": 84,
      "dri": 78,
      "def": 94,
      "phy": 89
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Gerard_Piqu%C3%A9_Euro_2012_vs_France_01.jpg/330px-Gerard_Piqu%C3%A9_Euro_2012_vs_France_01.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Giorgio Chiellini",
    "position": "CB",
    "rating": 93,
    "era": "2012-2020",
    "club": "Juventus / Italy",
    "flag": "🇮🇹",
    "stats": {
      "pac": 80,
      "sho": 52,
      "pas": 72,
      "dri": 68,
      "def": 95,
      "phy": 95
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/Chiellini_Mancini_Gravina_Mattarella_2021_%28Giorgio_Chiellini%29.jpg/330px-Chiellini_Mancini_Gravina_Mattarella_2021_%28Giorgio_Chiellini%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Thiago Silva",
    "position": "CB",
    "rating": 93,
    "era": "2011-2018",
    "club": "PSG / Brazil",
    "flag": "🇧🇷",
    "stats": {
      "pac": 82,
      "sho": 60,
      "pas": 83,
      "dri": 80,
      "def": 94,
      "phy": 88
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/20180610_FIFA_Friendly_Match_Austria_vs._Brazil_Thiago_Silva_850_1582.jpg/330px-20180610_FIFA_Friendly_Match_Austria_vs._Brazil_Thiago_Silva_850_1582.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all"
    ]
  },
  {
    "name": "Pepe",
    "position": "CB",
    "rating": 92,
    "era": "2011-2017",
    "club": "Real Madrid / Portugal",
    "flag": "🇵🇹",
    "stats": {
      "pac": 84,
      "sho": 58,
      "pas": 72,
      "dri": 70,
      "def": 93,
      "phy": 95
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Pepe_2018.jpg/330px-Pepe_2018.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Diego Godín",
    "position": "CB",
    "rating": 92,
    "era": "2013-2018",
    "club": "Atlético Madrid / Uruguay",
    "flag": "🇺🇾",
    "stats": {
      "pac": 78,
      "sho": 58,
      "pas": 72,
      "dri": 69,
      "def": 94,
      "phy": 92
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c6/Diego_God%C3%ADn_2018_%28cropped%29.jpg/330px-Diego_God%C3%ADn_2018_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all"
    ]
  },
  {
    "name": "Raphaël Varane",
    "position": "CB",
    "rating": 92,
    "era": "2016-2021",
    "club": "Real Madrid / France",
    "flag": "🇫🇷",
    "stats": {
      "pac": 88,
      "sho": 55,
      "pas": 75,
      "dri": 75,
      "def": 93,
      "phy": 89
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Liver-RM_%288%29_%28Varane%29.jpg/330px-Liver-RM_%288%29_%28Varane%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Rúben Dias",
    "position": "CB",
    "rating": 92,
    "era": "2020-2024",
    "club": "Manchester City / Portugal",
    "flag": "🇵🇹",
    "stats": {
      "pac": 80,
      "sho": 55,
      "pas": 79,
      "dri": 77,
      "def": 93,
      "phy": 92
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Diogo_Costa_Ruben_Dias_Croatia_v_Portugal_2_July_2026-181_%28cropped%29.jpg/330px-Diogo_Costa_Ruben_Dias_Croatia_v_Portugal_2_July_2026-181_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Antonio Rüdiger",
    "position": "CB",
    "rating": 91,
    "era": "2021-2024",
    "club": "Real Madrid / Germany",
    "flag": "🇩🇪",
    "stats": {
      "pac": 89,
      "sho": 60,
      "pas": 76,
      "dri": 75,
      "def": 91,
      "phy": 94
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Antonio_Rudiger_Ecuador_v_Germany_25_June_2026-055_%28cropped%29.jpg/330px-Antonio_Rudiger_Ecuador_v_Germany_25_June_2026-055_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "William Saliba",
    "position": "CB",
    "rating": 91,
    "era": "2022-2025",
    "club": "Arsenal / France",
    "flag": "🇫🇷",
    "stats": {
      "pac": 86,
      "sho": 52,
      "pas": 80,
      "dri": 78,
      "def": 92,
      "phy": 89
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/William_Saliba_France_v_Senegal_16_June_2026-336_%28cropped%29.jpg/330px-William_Saliba_France_v_Senegal_16_June_2026-336_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Mats Hummels",
    "position": "CB",
    "rating": 92,
    "era": "2012-2017",
    "club": "Dortmund / Germany",
    "flag": "🇩🇪",
    "stats": {
      "pac": 76,
      "sho": 68,
      "pas": 87,
      "dri": 79,
      "def": 93,
      "phy": 89
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/2023-08-12_TSV_Schott_Mainz_gegen_Borussia_Dortmund_%28DFB-Pokal_2023-24%29_by_Sandro_Halank%E2%80%93103.jpg/330px-2023-08-12_TSV_Schott_Mainz_gegen_Borussia_Dortmund_%28DFB-Pokal_2023-24%29_by_Sandro_Halank%E2%80%93103.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Leonardo Bonucci",
    "position": "CB",
    "rating": 91,
    "era": "2014-2019",
    "club": "Juventus / Italy",
    "flag": "🇮🇹",
    "stats": {
      "pac": 76,
      "sho": 62,
      "pas": 86,
      "dri": 76,
      "def": 92,
      "phy": 88
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/20150616_-_Portugal_-_Italie_-_Gen%C3%A8ve_-_Leonardo_Bonucci_%28cropped_2%29.jpg/330px-20150616_-_Portugal_-_Italie_-_Gen%C3%A8ve_-_Leonardo_Bonucci_%28cropped_2%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Vincent Kompany",
    "position": "CB",
    "rating": 92,
    "era": "2011-2016",
    "club": "Manchester City / Belgium",
    "flag": "🇧🇪",
    "stats": {
      "pac": 80,
      "sho": 60,
      "pas": 78,
      "dri": 74,
      "def": 93,
      "phy": 93
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Vincent_Kompany_Bayern_Munich_%28cropped%29.jpg/330px-Vincent_Kompany_Bayern_Munich_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Jaap Stam",
    "position": "CB",
    "rating": 93,
    "era": "2000-2004",
    "club": "Lazio / Netherlands",
    "flag": "🇳🇱",
    "stats": {
      "pac": 83,
      "sho": 55,
      "pas": 72,
      "dri": 68,
      "def": 94,
      "phy": 97
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Jaap_Stam_-_1.jpg/330px-Jaap_Stam_-_1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Marcelo",
    "position": "LB",
    "rating": 96,
    "era": "2014-2019",
    "club": "Real Madrid / Brazil",
    "flag": "🇧🇷",
    "stats": {
      "pac": 91,
      "sho": 82,
      "pas": 90,
      "dri": 94,
      "def": 86,
      "phy": 85
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Marcelo_2018.jpg/330px-Marcelo_2018.jpg",
    "categories": [
      "all"
    ]
  },
  {
    "name": "Roberto Carlos",
    "position": "LB",
    "rating": 96,
    "era": "2000-2004",
    "club": "Real Madrid / Brazil",
    "flag": "🇧🇷",
    "stats": {
      "pac": 95,
      "sho": 93,
      "pas": 86,
      "dri": 88,
      "def": 88,
      "phy": 93
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/LS3_1288_%2853332367864%29_%28cropped%29.jpg/330px-LS3_1288_%2853332367864%29_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "legends"
    ]
  },
  {
    "name": "Ashley Cole",
    "position": "LB",
    "rating": 93,
    "era": "2002-2012",
    "club": "Chelsea / Arsenal / England",
    "flag": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "stats": {
      "pac": 92,
      "sho": 68,
      "pas": 85,
      "dri": 88,
      "def": 93,
      "phy": 87
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Ashley_Cole_2012.jpg/330px-Ashley_Cole_2012.jpg",
    "categories": [
      "all",
      "european",
      "legends"
    ]
  },
  {
    "name": "Jordi Alba",
    "position": "LB",
    "rating": 93,
    "era": "2014-2019",
    "club": "Barcelona / Spain",
    "flag": "🇪🇸",
    "stats": {
      "pac": 95,
      "sho": 75,
      "pas": 88,
      "dri": 87,
      "def": 86,
      "phy": 82
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Jordi_Alba_NE_Revolution_Inter_Miami_7.9.25-047_%28cropped%29.jpg/330px-Jordi_Alba_NE_Revolution_Inter_Miami_7.9.25-047_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Patrice Evra",
    "position": "LB",
    "rating": 92,
    "era": "2006-2012",
    "club": "Manchester United / France",
    "flag": "🇫🇷",
    "stats": {
      "pac": 89,
      "sho": 70,
      "pas": 82,
      "dri": 84,
      "def": 89,
      "phy": 88
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Patrice_Evra_%2852472689279%29_%28cropped%29.jpg/330px-Patrice_Evra_%2852472689279%29_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Alphonso Davies",
    "position": "LB",
    "rating": 92,
    "era": "2019-2023",
    "club": "Bayern Munich / Canada",
    "flag": "🇨🇦",
    "stats": {
      "pac": 98,
      "sho": 76,
      "pas": 83,
      "dri": 89,
      "def": 84,
      "phy": 86
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/Alphonso_Davies_Canada_v_Qatar_18_June_2026-007_%28cropped%29.jpg/330px-Alphonso_Davies_Canada_v_Qatar_18_June_2026-007_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all"
    ]
  },
  {
    "name": "Theo Hernández",
    "position": "LB",
    "rating": 92,
    "era": "2020-2025",
    "club": "AC Milan / France",
    "flag": "🇫🇷",
    "stats": {
      "pac": 96,
      "sho": 80,
      "pas": 84,
      "dri": 87,
      "def": 85,
      "phy": 90
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Theo_Hernandez_France_v_Norway_26_June_26-122.jpg/330px-Theo_Hernandez_France_v_Norway_26_June_26-122.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Andrew Robertson",
    "position": "LB",
    "rating": 92,
    "era": "2018-2023",
    "club": "Liverpool / Scotland",
    "flag": "🏴󠁧󠁢󠁳󠁣󠁴󠁿",
    "stats": {
      "pac": 89,
      "sho": 68,
      "pas": 88,
      "dri": 83,
      "def": 89,
      "phy": 87
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Andy_Robertson_Scotland_v_Bolivia_6_June_2026-43.jpg/330px-Andy_Robertson_Scotland_v_Bolivia_6_June_2026-43.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all"
    ]
  },
  {
    "name": "David Alaba",
    "position": "LB",
    "rating": 93,
    "era": "2013-2020",
    "club": "Bayern Munich / Austria",
    "flag": "🇦🇹",
    "stats": {
      "pac": 88,
      "sho": 79,
      "pas": 88,
      "dri": 86,
      "def": 89,
      "phy": 85
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/20180610_FIFA_Friendly_Match_Austria_vs._Brazil_David_Alaba_850_1632.jpg/330px-20180610_FIFA_Friendly_Match_Austria_vs._Brazil_David_Alaba_850_1632.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all"
    ]
  },
  {
    "name": "Filipe Luís",
    "position": "LB",
    "rating": 90,
    "era": "2013-2017",
    "club": "Atlético Madrid / Brazil",
    "flag": "🇧🇷",
    "stats": {
      "pac": 84,
      "sho": 70,
      "pas": 83,
      "dri": 84,
      "def": 90,
      "phy": 84
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Filipe_Lu%C3%ADs_2018_%28cropped%29.jpg/330px-Filipe_Lu%C3%ADs_2018_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all"
    ]
  },
  {
    "name": "Alex Sandro",
    "position": "LB",
    "rating": 89,
    "era": "2016-2019",
    "club": "Juventus / Brazil",
    "flag": "🇧🇷",
    "stats": {
      "pac": 88,
      "sho": 72,
      "pas": 82,
      "dri": 84,
      "def": 86,
      "phy": 85
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Alex_Sandro_2018.jpg/330px-Alex_Sandro_2018.jpg",
    "categories": [
      "all"
    ]
  },
  {
    "name": "Aleksandar Kolarov",
    "position": "LB",
    "rating": 89,
    "era": "2013-2018",
    "club": "Manchester City / Serbia",
    "flag": "🇷🇸",
    "stats": {
      "pac": 84,
      "sho": 89,
      "pas": 86,
      "dri": 80,
      "def": 83,
      "phy": 89
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Aleksandar_Kolarov_2018.jpg/330px-Aleksandar_Kolarov_2018.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all"
    ]
  },
  {
    "name": "Sergio Busquets",
    "position": "CDM",
    "rating": 96,
    "era": "2009-2017",
    "club": "Barcelona / Spain",
    "flag": "🇪🇸",
    "stats": {
      "pac": 70,
      "sho": 72,
      "pas": 94,
      "dri": 90,
      "def": 94,
      "phy": 88
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/Sergio_Busquets_NYCFC_Miami_24_Sep_2025-020_%28cropped%29.jpg/330px-Sergio_Busquets_NYCFC_Miami_24_Sep_2025-020_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "N’Golo Kanté",
    "position": "CDM",
    "rating": 95,
    "era": "2016-2021",
    "club": "Chelsea / France",
    "flag": "🇫🇷",
    "stats": {
      "pac": 87,
      "sho": 72,
      "pas": 84,
      "dri": 86,
      "def": 96,
      "phy": 94
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/N%27Golo_Kant%C3%A9_2018.jpg/330px-N%27Golo_Kant%C3%A9_2018.jpg",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Casemiro",
    "position": "CDM",
    "rating": 94,
    "era": "2016-2022",
    "club": "Real Madrid / Brazil",
    "flag": "🇧🇷",
    "stats": {
      "pac": 78,
      "sho": 79,
      "pas": 82,
      "dri": 79,
      "def": 94,
      "phy": 95
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Casemiro_Brazil_V_Morocco_13_June_2026-76_%28cropped%29.jpg/330px-Casemiro_Brazil_V_Morocco_13_June_2026-76_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all"
    ]
  },
  {
    "name": "Claude Makélélé",
    "position": "CDM",
    "rating": 95,
    "era": "2001-2007",
    "club": "Chelsea / France",
    "flag": "🇫🇷",
    "stats": {
      "pac": 82,
      "sho": 60,
      "pas": 83,
      "dri": 80,
      "def": 96,
      "phy": 93
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Claude_Mak%C3%A9l%C3%A9l%C3%A9_%2853557564951%29_%28cropped%29.jpg/330px-Claude_Mak%C3%A9l%C3%A9l%C3%A9_%2853557564951%29_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european",
      "legends"
    ]
  },
  {
    "name": "Xabi Alonso",
    "position": "CDM",
    "rating": 94,
    "era": "2008-2014",
    "club": "Real Madrid / Spain",
    "flag": "🇪🇸",
    "stats": {
      "pac": 72,
      "sho": 84,
      "pas": 96,
      "dri": 82,
      "def": 90,
      "phy": 88
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Los_Caminos_del_f%C3%BAtbol._Xabi_Alonso_%2839666778464%29_%28cropped%29.jpg/330px-Los_Caminos_del_f%C3%BAtbol._Xabi_Alonso_%2839666778464%29_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Rodri",
    "position": "CDM",
    "rating": 95,
    "era": "2021-2025",
    "club": "Manchester City / Spain",
    "flag": "🇪🇸",
    "stats": {
      "pac": 75,
      "sho": 83,
      "pas": 92,
      "dri": 85,
      "def": 94,
      "phy": 93
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Rodri_Argentina_v_Spain_19_July_2026-187_%28cropped%29.jpg/330px-Rodri_Argentina_v_Spain_19_July_2026-187_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Gennaro Gattuso",
    "position": "CDM",
    "rating": 92,
    "era": "2002-2008",
    "club": "AC Milan / Italy",
    "flag": "🇮🇹",
    "stats": {
      "pac": 80,
      "sho": 60,
      "pas": 78,
      "dri": 75,
      "def": 94,
      "phy": 96
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/Lausanne_vs_Sion_27_february_2013_-_Gennaro_Gattuso.jpg/330px-Lausanne_vs_Sion_27_february_2013_-_Gennaro_Gattuso.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Fabinho",
    "position": "CDM",
    "rating": 91,
    "era": "2018-2022",
    "club": "Liverpool / Brazil",
    "flag": "🇧🇷",
    "stats": {
      "pac": 77,
      "sho": 73,
      "pas": 82,
      "dri": 80,
      "def": 92,
      "phy": 91
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Fabinho_2018.jpg/330px-Fabinho_2018.jpg",
    "categories": [
      "all"
    ]
  },
  {
    "name": "Javier Mascherano",
    "position": "CDM",
    "rating": 92,
    "era": "2007-2015",
    "club": "Barcelona / Argentina",
    "flag": "🇦🇷",
    "stats": {
      "pac": 82,
      "sho": 62,
      "pas": 80,
      "dri": 78,
      "def": 93,
      "phy": 93
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Javier_Mascherano_NE_Revolution_Inter_Miami_7.9.25-040_%28cropped%29.jpg/330px-Javier_Mascherano_NE_Revolution_Inter_Miami_7.9.25-040_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all"
    ]
  },
  {
    "name": "Fernandinho",
    "position": "CDM",
    "rating": 91,
    "era": "2015-2020",
    "club": "Manchester City / Brazil",
    "flag": "🇧🇷",
    "stats": {
      "pac": 80,
      "sho": 76,
      "pas": 84,
      "dri": 82,
      "def": 90,
      "phy": 89
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Fernandinho_2018.jpg/330px-Fernandinho_2018.jpg",
    "categories": [
      "all"
    ]
  },
  {
    "name": "Declan Rice",
    "position": "CDM",
    "rating": 91,
    "era": "2022-2025",
    "club": "Arsenal / England",
    "flag": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "stats": {
      "pac": 81,
      "sho": 75,
      "pas": 85,
      "dri": 82,
      "def": 92,
      "phy": 92
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Declan_Rice_England_v_Ghana_23_June_2026-150.jpg/330px-Declan_Rice_England_v_Ghana_23_June_2026-150.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Aurelien Tchouameni",
    "position": "CDM",
    "rating": 90,
    "era": "2022-2025",
    "club": "Real Madrid / France",
    "flag": "🇫🇷",
    "stats": {
      "pac": 80,
      "sho": 77,
      "pas": 84,
      "dri": 82,
      "def": 90,
      "phy": 91
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Aurelien_Tchouameni_France_v_Senegal_16_June_2026-447_%28cropped%29.jpg/330px-Aurelien_Tchouameni_France_v_Senegal_16_June_2026-447_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Xavi Hernández",
    "position": "CM",
    "rating": 97,
    "era": "2008-2013",
    "club": "Barcelona / Spain",
    "flag": "🇪🇸",
    "stats": {
      "pac": 78,
      "sho": 80,
      "pas": 98,
      "dri": 94,
      "def": 82,
      "phy": 80
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Xavi%2C_Persepolis_vs._Al_Sadd%2C_20190520_02_%28cropped%29.jpg/330px-Xavi%2C_Persepolis_vs._Al_Sadd%2C_20190520_02_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european",
      "legends"
    ]
  },
  {
    "name": "Andrés Iniesta",
    "position": "CM",
    "rating": 97,
    "era": "2008-2015",
    "club": "Barcelona / Spain",
    "flag": "🇪🇸",
    "stats": {
      "pac": 86,
      "sho": 82,
      "pas": 97,
      "dri": 97,
      "def": 76,
      "phy": 78
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Andr%C3%A9s_Iniesta_Argentina_v_Spain_19_July_2026-034_%28cropped%29.jpg/330px-Andr%C3%A9s_Iniesta_Argentina_v_Spain_19_July_2026-034_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european",
      "legends"
    ]
  },
  {
    "name": "Luka Modrić",
    "position": "CM",
    "rating": 96,
    "era": "2014-2022",
    "club": "Real Madrid / Croatia",
    "flag": "🇭🇷",
    "stats": {
      "pac": 83,
      "sho": 84,
      "pas": 96,
      "dri": 95,
      "def": 84,
      "phy": 82
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/80/Luka_Modric_Croatia_v_Portugal_2_July_2026-055.jpg/330px-Luka_Modric_Croatia_v_Portugal_2_July_2026-055.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Toni Kroos",
    "position": "CM",
    "rating": 95,
    "era": "2014-2024",
    "club": "Real Madrid / Germany",
    "flag": "🇩🇪",
    "stats": {
      "pac": 68,
      "sho": 88,
      "pas": 98,
      "dri": 89,
      "def": 82,
      "phy": 82
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Toni_Kroos_Real_Madrid_2021.jpg/330px-Toni_Kroos_Real_Madrid_2021.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Andrea Pirlo",
    "position": "CM",
    "rating": 95,
    "era": "2003-2012",
    "club": "AC Milan / Italy",
    "flag": "🇮🇹",
    "stats": {
      "pac": 72,
      "sho": 85,
      "pas": 98,
      "dri": 92,
      "def": 78,
      "phy": 77
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/20150616_-_Portugal_-_Italie_-_Gen%C3%A8ve_-_Andrea_Pirlo_%28cropped%29.jpg/330px-20150616_-_Portugal_-_Italie_-_Gen%C3%A8ve_-_Andrea_Pirlo_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european",
      "legends"
    ]
  },
  {
    "name": "Steven Gerrard",
    "position": "CM",
    "rating": 95,
    "era": "2004-2010",
    "club": "Liverpool / England",
    "flag": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "stats": {
      "pac": 85,
      "sho": 92,
      "pas": 93,
      "dri": 87,
      "def": 86,
      "phy": 92
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Steven_Gerrard_2018.jpg/330px-Steven_Gerrard_2018.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european",
      "legends"
    ]
  },
  {
    "name": "Frank Lampard",
    "position": "CM",
    "rating": 94,
    "era": "2004-2010",
    "club": "Chelsea / England",
    "flag": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "stats": {
      "pac": 80,
      "sho": 94,
      "pas": 91,
      "dri": 85,
      "def": 82,
      "phy": 88
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Frank_Lampard_2019.jpg/330px-Frank_Lampard_2019.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european",
      "legends"
    ]
  },
  {
    "name": "Paul Scholes",
    "position": "CM",
    "rating": 94,
    "era": "2000-2008",
    "club": "Manchester United / England",
    "flag": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "stats": {
      "pac": 76,
      "sho": 93,
      "pas": 96,
      "dri": 86,
      "def": 79,
      "phy": 84
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dc/P_Scholes.jpg/330px-P_Scholes.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european",
      "legends"
    ]
  },
  {
    "name": "Yaya Touré",
    "position": "CM",
    "rating": 94,
    "era": "2011-2015",
    "club": "Manchester City / Ivory Coast",
    "flag": "🇨🇮",
    "stats": {
      "pac": 84,
      "sho": 89,
      "pas": 90,
      "dri": 88,
      "def": 86,
      "phy": 95
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Yaya_Tour%C3%A9_%28cropped%29.jpg/330px-Yaya_Tour%C3%A9_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all"
    ]
  },
  {
    "name": "Kevin De Bruyne",
    "position": "CM",
    "rating": 96,
    "era": "2017-2024",
    "club": "Manchester City / Belgium",
    "flag": "🇧🇪",
    "stats": {
      "pac": 83,
      "sho": 91,
      "pas": 98,
      "dri": 92,
      "def": 78,
      "phy": 85
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/Kevin_De_Bruyne_USMNT_v_Belgium_Mar_28_2026-64_%28cropped%29.jpg/330px-Kevin_De_Bruyne_USMNT_v_Belgium_Mar_28_2026-64_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Jude Bellingham",
    "position": "CM",
    "rating": 93,
    "era": "2022-2025",
    "club": "Real Madrid / England",
    "flag": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "stats": {
      "pac": 86,
      "sho": 88,
      "pas": 89,
      "dri": 91,
      "def": 84,
      "phy": 90
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Jude_Bellingham_England_v_Ghana_23_June_2026-061_%28cropped%29.jpg/330px-Jude_Bellingham_England_v_Ghana_23_June_2026-061_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Federico Valverde",
    "position": "CM",
    "rating": 92,
    "era": "2021-2025",
    "club": "Real Madrid / Uruguay",
    "flag": "🇺🇾",
    "stats": {
      "pac": 92,
      "sho": 86,
      "pas": 87,
      "dri": 86,
      "def": 84,
      "phy": 92
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Federico_Valverde_2021_%28cropped%29.jpg/330px-Federico_Valverde_2021_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all"
    ]
  },
  {
    "name": "Pedri",
    "position": "CM",
    "rating": 92,
    "era": "2021-2025",
    "club": "Barcelona / Spain",
    "flag": "🇪🇸",
    "stats": {
      "pac": 82,
      "sho": 79,
      "pas": 93,
      "dri": 94,
      "def": 76,
      "phy": 75
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/Pedri_France_v_Spain_7.24.26-245.jpg/330px-Pedri_France_v_Spain_7.24.26-245.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Cesc Fàbregas",
    "position": "CM",
    "rating": 93,
    "era": "2007-2015",
    "club": "Arsenal & Barcelona / Spain",
    "flag": "🇪🇸",
    "stats": {
      "pac": 78,
      "sho": 83,
      "pas": 95,
      "dri": 89,
      "def": 76,
      "phy": 78
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/2023_-_Cesc_Fabregas_%28cropped%29.jpg/330px-2023_-_Cesc_Fabregas_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Arturo Vidal",
    "position": "CM",
    "rating": 92,
    "era": "2012-2017",
    "club": "Juventus / Chile",
    "flag": "🇨🇱",
    "stats": {
      "pac": 82,
      "sho": 84,
      "pas": 84,
      "dri": 83,
      "def": 89,
      "phy": 93
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Arturo_Vidal_Copiap%C3%B3_v_Colo-Colo_20241110_13.jpg/330px-Arturo_Vidal_Copiap%C3%B3_v_Colo-Colo_20241110_13.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all"
    ]
  },
  {
    "name": "Bastian Schweinsteiger",
    "position": "CM",
    "rating": 93,
    "era": "2009-2014",
    "club": "Bayern Munich / Germany",
    "flag": "🇩🇪",
    "stats": {
      "pac": 77,
      "sho": 86,
      "pas": 92,
      "dri": 86,
      "def": 86,
      "phy": 89
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Re-publica_23_-_Tag_3_%2852957826298%29_%28cropped%29.jpg/330px-Re-publica_23_-_Tag_3_%2852957826298%29_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Clarence Seedorf",
    "position": "CM",
    "rating": 93,
    "era": "2002-2008",
    "club": "AC Milan / Netherlands",
    "flag": "🇳🇱",
    "stats": {
      "pac": 83,
      "sho": 86,
      "pas": 91,
      "dri": 89,
      "def": 82,
      "phy": 90
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Clarence_Seedorf_Introductory_Press_Conferences%2C_2_June_2025_-_40_%28cropped%29.jpg/330px-Clarence_Seedorf_Introductory_Press_Conferences%2C_2_June_2025_-_40_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european",
      "legends"
    ]
  },
  {
    "name": "Michael Ballack",
    "position": "CM",
    "rating": 93,
    "era": "2001-2008",
    "club": "Bayern Munich / Germany",
    "flag": "🇩🇪",
    "stats": {
      "pac": 81,
      "sho": 90,
      "pas": 88,
      "dri": 84,
      "def": 83,
      "phy": 92
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/10._Tag_der_Legenden_2014_69.jpg/330px-10._Tag_der_Legenden_2014_69.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european",
      "legends"
    ]
  },
  {
    "name": "İlkay Gündoğan",
    "position": "CM",
    "rating": 91,
    "era": "2019-2024",
    "club": "Manchester City / Germany",
    "flag": "🇩🇪",
    "stats": {
      "pac": 79,
      "sho": 84,
      "pas": 91,
      "dri": 89,
      "def": 79,
      "phy": 80
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/20180602_FIFA_Friendly_Match_Austria_vs._Germany_%C4%B0lkay_G%C3%BCndo%C4%9Fan_850_0728.jpg/330px-20180602_FIFA_Friendly_Match_Austria_vs._Germany_%C4%B0lkay_G%C3%BCndo%C4%9Fan_850_0728.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Bernardo Silva",
    "position": "CM",
    "rating": 92,
    "era": "2018-2024",
    "club": "Manchester City / Portugal",
    "flag": "🇵🇹",
    "stats": {
      "pac": 83,
      "sho": 82,
      "pas": 92,
      "dri": 95,
      "def": 77,
      "phy": 80
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Bernardo_Silva_Croatia_v_Portugal_2_July_2026-238.jpg/330px-Bernardo_Silva_Croatia_v_Portugal_2_July_2026-238.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Zinedine Zidane",
    "position": "CAM",
    "rating": 98,
    "era": "2000-2006",
    "club": "Real Madrid / France",
    "flag": "🇫🇷",
    "stats": {
      "pac": 85,
      "sho": 90,
      "pas": 97,
      "dri": 98,
      "def": 75,
      "phy": 89
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Zinedine_Zidane_by_Tasnim_03.jpg/330px-Zinedine_Zidane_by_Tasnim_03.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european",
      "legends"
    ]
  },
  {
    "name": "Ronaldinho",
    "position": "CAM",
    "rating": 98,
    "era": "2003-2007",
    "club": "Barcelona / Brazil",
    "flag": "🇧🇷",
    "stats": {
      "pac": 93,
      "sho": 91,
      "pas": 95,
      "dri": 99,
      "def": 58,
      "phy": 84
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Sports_Festival_2025_-_4_%28cropped%29.jpg/330px-Sports_Festival_2025_-_4_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "legends"
    ]
  },
  {
    "name": "Kaká",
    "position": "CAM",
    "rating": 96,
    "era": "2004-2009",
    "club": "AC Milan / Brazil",
    "flag": "🇧🇷",
    "stats": {
      "pac": 94,
      "sho": 90,
      "pas": 92,
      "dri": 95,
      "def": 60,
      "phy": 83
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Kak%C3%A1_visited_Stadium_St._Petersburg.jpg/330px-Kak%C3%A1_visited_Stadium_St._Petersburg.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "legends"
    ]
  },
  {
    "name": "Mesut Özil",
    "position": "CAM",
    "rating": 94,
    "era": "2010-2016",
    "club": "Real Madrid & Arsenal / Germany",
    "flag": "🇩🇪",
    "stats": {
      "pac": 84,
      "sho": 78,
      "pas": 97,
      "dri": 93,
      "def": 48,
      "phy": 68
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/12/Mesut_%C3%96zil_at_Baku_before_2019_UEFA_Europe_League_Final.jpg/330px-Mesut_%C3%96zil_at_Baku_before_2019_UEFA_Europe_League_Final.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "David Silva",
    "position": "CAM",
    "rating": 94,
    "era": "2011-2019",
    "club": "Manchester City / Spain",
    "flag": "🇪🇸",
    "stats": {
      "pac": 82,
      "sho": 80,
      "pas": 95,
      "dri": 94,
      "def": 65,
      "phy": 72
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/David_Silva_2017.jpg/330px-David_Silva_2017.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Wesley Sneijder",
    "position": "CAM",
    "rating": 94,
    "era": "2008-2012",
    "club": "Inter Milan / Netherlands",
    "flag": "🇳🇱",
    "stats": {
      "pac": 82,
      "sho": 92,
      "pas": 95,
      "dri": 90,
      "def": 65,
      "phy": 78
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Wesley_Sneijder_at_Sports_Festival_2025.jpg/330px-Wesley_Sneijder_at_Sports_Festival_2025.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Bruno Fernandes",
    "position": "CAM",
    "rating": 92,
    "era": "2020-2025",
    "club": "Manchester United / Portugal",
    "flag": "🇵🇹",
    "stats": {
      "pac": 79,
      "sho": 89,
      "pas": 94,
      "dri": 87,
      "def": 74,
      "phy": 80
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Bruno_Fernandes_USMNT_v_Portugal_Mar_31_2026-27_%28cropped%29.jpg/330px-Bruno_Fernandes_USMNT_v_Portugal_Mar_31_2026-27_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Jamal Musiala",
    "position": "CAM",
    "rating": 92,
    "era": "2022-2025",
    "club": "Bayern Munich / Germany",
    "flag": "🇩🇪",
    "stats": {
      "pac": 89,
      "sho": 84,
      "pas": 88,
      "dri": 96,
      "def": 60,
      "phy": 75
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Jamal_Musiala_Ecuador_v_Germany_25_June_2026-174_%28cropped%29.jpg/330px-Jamal_Musiala_Ecuador_v_Germany_25_June_2026-174_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Florian Wirtz",
    "position": "CAM",
    "rating": 92,
    "era": "2023-2025",
    "club": "Leverkusen / Germany",
    "flag": "🇩🇪",
    "stats": {
      "pac": 85,
      "sho": 85,
      "pas": 92,
      "dri": 94,
      "def": 62,
      "phy": 74
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Florian_Wirtz_Ecuador_v_Germany_25_June_2026-181_%28cropped%29.jpg/330px-Florian_Wirtz_Ecuador_v_Germany_25_June_2026-181_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Juan Román Riquelme",
    "position": "CAM",
    "rating": 93,
    "era": "2001-2007",
    "club": "Villarreal & Boca / Argentina",
    "flag": "🇦🇷",
    "stats": {
      "pac": 72,
      "sho": 86,
      "pas": 97,
      "dri": 93,
      "def": 52,
      "phy": 80
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Juan_Rom%C3%A1n_Riquelme_-_2019.jpg/330px-Juan_Rom%C3%A1n_Riquelme_-_2019.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all"
    ]
  },
  {
    "name": "Deco",
    "position": "CAM",
    "rating": 92,
    "era": "2003-2008",
    "club": "Porto & Barcelona / Portugal",
    "flag": "🇵🇹",
    "stats": {
      "pac": 82,
      "sho": 82,
      "pas": 93,
      "dri": 91,
      "def": 74,
      "phy": 80
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Deco_com_o_Fluminense_em_2013_%28cropped%29.jpg/330px-Deco_com_o_Fluminense_em_2013_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "James Rodríguez",
    "position": "CAM",
    "rating": 91,
    "era": "2014-2018",
    "club": "Real Madrid / Colombia",
    "flag": "🇨🇴",
    "stats": {
      "pac": 80,
      "sho": 89,
      "pas": 92,
      "dri": 88,
      "def": 55,
      "phy": 76
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Argentina_-_Colombia_2022_%2828%29_%28cropped_2%29.jpg/330px-Argentina_-_Colombia_2022_%2828%29_%28cropped_2%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all"
    ]
  },
  {
    "name": "Christian Eriksen",
    "position": "CAM",
    "rating": 90,
    "era": "2016-2020",
    "club": "Tottenham / Denmark",
    "flag": "🇩🇰",
    "stats": {
      "pac": 77,
      "sho": 84,
      "pas": 93,
      "dri": 88,
      "def": 62,
      "phy": 74
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/d/d8/EriksenTottenham2016%28cropped%29_2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Lionel Messi",
    "position": "RW",
    "rating": 99,
    "era": "2009-2019",
    "club": "Barcelona / Argentina",
    "flag": "🇦🇷",
    "stats": {
      "pac": 96,
      "sho": 98,
      "pas": 97,
      "dri": 99,
      "def": 50,
      "phy": 82
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Leo_Messi_Argentina_v_Egypt_7_July_2026-1.jpg/330px-Leo_Messi_Argentina_v_Egypt_7_July_2026-1.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all"
    ]
  },
  {
    "name": "Arjen Robben",
    "position": "RW",
    "rating": 96,
    "era": "2009-2015",
    "club": "Bayern Munich / Netherlands",
    "flag": "🇳🇱",
    "stats": {
      "pac": 96,
      "sho": 92,
      "pas": 87,
      "dri": 96,
      "def": 45,
      "phy": 78
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/2019147183036_2019-05-27_Fussball_1.FC_Kaiserslautern_vs_FC_Bayern_M%C3%BCnchen_-_Sven_-_1D_X_MK_II_-_0196_-_B70I8495_%28cropped%29.jpg/330px-2019147183036_2019-05-27_Fussball_1.FC_Kaiserslautern_vs_FC_Bayern_M%C3%BCnchen_-_Sven_-_1D_X_MK_II_-_0196_-_B70I8495_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Mohamed Salah",
    "position": "RW",
    "rating": 96,
    "era": "2017-2024",
    "club": "Liverpool / Egypt",
    "flag": "🇪🇬",
    "stats": {
      "pac": 96,
      "sho": 94,
      "pas": 89,
      "dri": 94,
      "def": 52,
      "phy": 82
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Mohamed_Salah_Argentina_v_Egypt_7_July_2026-163_%28cropped%29.jpg/330px-Mohamed_Salah_Argentina_v_Egypt_7_July_2026-163_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "egyptian",
      "arab"
    ]
  },
  {
    "name": "Gareth Bale",
    "position": "RW",
    "rating": 95,
    "era": "2013-2018",
    "club": "Real Madrid / Wales",
    "flag": "🏴󠁧󠁢󠁷󠁬󠁳󠁿",
    "stats": {
      "pac": 97,
      "sho": 93,
      "pas": 87,
      "dri": 91,
      "def": 65,
      "phy": 88
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/2022_FIFA_World_Cup_United_States_1%E2%80%931_Wales_-_%2832%29_%28cropped%29.jpg/330px-2022_FIFA_World_Cup_United_States_1%E2%80%931_Wales_-_%2832%29_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Ángel Di María",
    "position": "RW",
    "rating": 93,
    "era": "2013-2022",
    "club": "Real Madrid & PSG / Argentina",
    "flag": "🇦🇷",
    "stats": {
      "pac": 91,
      "sho": 85,
      "pas": 91,
      "dri": 93,
      "def": 60,
      "phy": 74
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/NIG-ARG_%285%29.jpg/330px-NIG-ARG_%285%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all"
    ]
  },
  {
    "name": "Riyad Mahrez",
    "position": "RW",
    "rating": 92,
    "era": "2015-2023",
    "club": "Leicester & Man City / Algeria",
    "flag": "🇩🇿",
    "stats": {
      "pac": 88,
      "sho": 86,
      "pas": 90,
      "dri": 95,
      "def": 48,
      "phy": 68
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/Mahrez_2021.jpg/330px-Mahrez_2021.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "arab"
    ]
  },
  {
    "name": "Lamine Yamal",
    "position": "RW",
    "rating": 92,
    "era": "2024-2026",
    "club": "Barcelona / Spain",
    "flag": "🇪🇸",
    "stats": {
      "pac": 93,
      "sho": 84,
      "pas": 89,
      "dri": 96,
      "def": 45,
      "phy": 72
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/13/Lamine_Yamal_France_v_Spain_7.24.26-142.jpg/330px-Lamine_Yamal_France_v_Spain_7.24.26-142.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Bukayo Saka",
    "position": "RW",
    "rating": 92,
    "era": "2022-2025",
    "club": "Arsenal / England",
    "flag": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "stats": {
      "pac": 91,
      "sho": 87,
      "pas": 88,
      "dri": 91,
      "def": 62,
      "phy": 80
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Bukayo_Saka_England_v_Panama_27_June_26-108_%28cropped%29.jpg/330px-Bukayo_Saka_England_v_Panama_27_June_26-108_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Luis Figo",
    "position": "RW",
    "rating": 94,
    "era": "2000-2005",
    "club": "Real Madrid / Portugal",
    "flag": "🇵🇹",
    "stats": {
      "pac": 89,
      "sho": 86,
      "pas": 92,
      "dri": 94,
      "def": 55,
      "phy": 82
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Luis_Figo_2023.jpg/330px-Luis_Figo_2023.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Ousmane Dembélé",
    "position": "RW",
    "rating": 90,
    "era": "2022-2025",
    "club": "PSG / France",
    "flag": "🇫🇷",
    "stats": {
      "pac": 95,
      "sho": 80,
      "pas": 85,
      "dri": 93,
      "def": 42,
      "phy": 68
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Ousmane_Dembele_France_v_Senegal_16_June_2026-341_%28cropped%29_2.jpg/330px-Ousmane_Dembele_France_v_Senegal_16_June_2026-341_%28cropped%29_2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Rodrygo",
    "position": "RW",
    "rating": 91,
    "era": "2022-2025",
    "club": "Real Madrid / Brazil",
    "flag": "🇧🇷",
    "stats": {
      "pac": 92,
      "sho": 86,
      "pas": 85,
      "dri": 91,
      "def": 48,
      "phy": 74
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Rodrygo_2023_%28cropped%29.jpg/330px-Rodrygo_2023_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all"
    ]
  },
  {
    "name": "Leroy Sané",
    "position": "RW",
    "rating": 90,
    "era": "2018-2023",
    "club": "Bayern Munich / Germany",
    "flag": "🇩🇪",
    "stats": {
      "pac": 96,
      "sho": 84,
      "pas": 83,
      "dri": 90,
      "def": 45,
      "phy": 78
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Leroy_Sane_Ecuador_v_Germany_25_June_2026-119_%28cropped%29.jpg/330px-Leroy_Sane_Ecuador_v_Germany_25_June_2026-119_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Cristiano Ronaldo",
    "position": "LW",
    "rating": 99,
    "era": "2008-2018",
    "club": "Real Madrid & Man Utd / Portugal",
    "flag": "🇵🇹",
    "stats": {
      "pac": 96,
      "sho": 98,
      "pas": 88,
      "dri": 95,
      "def": 48,
      "phy": 92
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Cristiano_Ronaldo_Croatia_v_Portugal_2_July_2026-075_%28cropped%29.jpg/330px-Cristiano_Ronaldo_Croatia_v_Portugal_2_July_2026-075_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Neymar Jr",
    "position": "LW",
    "rating": 97,
    "era": "2014-2020",
    "club": "Barcelona & PSG / Brazil",
    "flag": "🇧🇷",
    "stats": {
      "pac": 94,
      "sho": 89,
      "pas": 92,
      "dri": 98,
      "def": 45,
      "phy": 72
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Neymar_Junior_Brazil_V_Morocco_13_June_2026-40.jpg/330px-Neymar_Junior_Brazil_V_Morocco_13_June_2026-40.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all"
    ]
  },
  {
    "name": "Franck Ribéry",
    "position": "LW",
    "rating": 95,
    "era": "2008-2014",
    "club": "Bayern Munich / France",
    "flag": "🇫🇷",
    "stats": {
      "pac": 94,
      "sho": 87,
      "pas": 91,
      "dri": 96,
      "def": 52,
      "phy": 78
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bc/Franck_Ribery_2019_%28cropped%29.jpg/330px-Franck_Ribery_2019_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Eden Hazard",
    "position": "LW",
    "rating": 95,
    "era": "2014-2019",
    "club": "Chelsea / Belgium",
    "flag": "🇧🇪",
    "stats": {
      "pac": 92,
      "sho": 86,
      "pas": 89,
      "dri": 97,
      "def": 45,
      "phy": 78
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Eden_Hazard_at_Baku_before_2019_UEFA_Europe_League_Final.jpg/330px-Eden_Hazard_at_Baku_before_2019_UEFA_Europe_League_Final.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Vinícius Júnior",
    "position": "LW",
    "rating": 95,
    "era": "2021-2025",
    "club": "Real Madrid / Brazil",
    "flag": "🇧🇷",
    "stats": {
      "pac": 98,
      "sho": 88,
      "pas": 86,
      "dri": 96,
      "def": 44,
      "phy": 79
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/Vin%C3%ADcius_J%C3%BAnior_Brazil_V_Morocco_13_June_2026-207_%28cropped%29.jpg/330px-Vin%C3%ADcius_J%C3%BAnior_Brazil_V_Morocco_13_June_2026-207_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all"
    ]
  },
  {
    "name": "Sadio Mané",
    "position": "LW",
    "rating": 93,
    "era": "2018-2022",
    "club": "Liverpool / Senegal",
    "flag": "🇸🇳",
    "stats": {
      "pac": 95,
      "sho": 89,
      "pas": 84,
      "dri": 91,
      "def": 55,
      "phy": 84
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/Sadio_Mane_France_v_Senegal_16_June_2026-450.jpg/330px-Sadio_Mane_France_v_Senegal_16_June_2026-450.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all"
    ]
  },
  {
    "name": "Son Heung-min",
    "position": "LW",
    "rating": 93,
    "era": "2019-2024",
    "club": "Tottenham / South Korea",
    "flag": "🇰🇷",
    "stats": {
      "pac": 92,
      "sho": 92,
      "pas": 85,
      "dri": 89,
      "def": 52,
      "phy": 78
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b0/BFA_2023_-2_Heung-Min_Son_%28cropped%29.jpg/330px-BFA_2023_-2_Heung-Min_Son_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all"
    ]
  },
  {
    "name": "Rafael Leão",
    "position": "LW",
    "rating": 91,
    "era": "2022-2025",
    "club": "AC Milan / Portugal",
    "flag": "🇵🇹",
    "stats": {
      "pac": 96,
      "sho": 84,
      "pas": 81,
      "dri": 93,
      "def": 40,
      "phy": 84
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/RafaelLe%C3%A3oPortugal23.jpg/330px-RafaelLe%C3%A3oPortugal23.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Ryan Giggs",
    "position": "LW",
    "rating": 93,
    "era": "2000-2008",
    "club": "Manchester United / Wales",
    "flag": "🏴󠁧󠁢󠁷󠁬󠁳󠁿",
    "stats": {
      "pac": 91,
      "sho": 82,
      "pas": 90,
      "dri": 92,
      "def": 60,
      "phy": 77
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/1/13/Ryan_Giggs_2015_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "categories": [
      "all",
      "european",
      "legends"
    ]
  },
  {
    "name": "Marco Reus",
    "position": "LW",
    "rating": 92,
    "era": "2012-2018",
    "club": "Dortmund / Germany",
    "flag": "🇩🇪",
    "stats": {
      "pac": 91,
      "sho": 89,
      "pas": 87,
      "dri": 90,
      "def": 52,
      "phy": 74
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/2023-08-12_TSV_Schott_Mainz_gegen_Borussia_Dortmund_%28DFB-Pokal_2023-24%29_by_Sandro_Halank%E2%80%93126.jpg/330px-2023-08-12_TSV_Schott_Mainz_gegen_Borussia_Dortmund_%28DFB-Pokal_2023-24%29_by_Sandro_Halank%E2%80%93126.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Nani",
    "position": "LW",
    "rating": 90,
    "era": "2008-2013",
    "club": "Manchester United / Portugal",
    "flag": "🇵🇹",
    "stats": {
      "pac": 92,
      "sho": 83,
      "pas": 84,
      "dri": 91,
      "def": 45,
      "phy": 74
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Nani_2018.jpg/330px-Nani_2018.jpg",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Khvicha Kvaratskhelia",
    "position": "LW",
    "rating": 90,
    "era": "2022-2025",
    "club": "Napoli / Georgia",
    "flag": "🇬🇪",
    "stats": {
      "pac": 89,
      "sho": 84,
      "pas": 85,
      "dri": 93,
      "def": 48,
      "phy": 76
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Kvaratskhelia_asse_psg_2425.png/330px-Kvaratskhelia_asse_psg_2425.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Ronaldo Nazário",
    "position": "ST",
    "rating": 98,
    "era": "2000-2004",
    "club": "Real Madrid & Inter / Brazil",
    "flag": "🇧🇷",
    "stats": {
      "pac": 97,
      "sho": 97,
      "pas": 84,
      "dri": 98,
      "def": 45,
      "phy": 88
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/12.12.2025_%E2%80%93_Cerim%C3%B4nia_de_lan%C3%A7amento_do_SBT_News_-_54980664160_%28cropped2%29.jpg/330px-12.12.2025_%E2%80%93_Cerim%C3%B4nia_de_lan%C3%A7amento_do_SBT_News_-_54980664160_%28cropped2%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "legends"
    ]
  },
  {
    "name": "Thierry Henry",
    "position": "ST",
    "rating": 97,
    "era": "2001-2006",
    "club": "Arsenal / France",
    "flag": "🇫🇷",
    "stats": {
      "pac": 97,
      "sho": 95,
      "pas": 88,
      "dri": 94,
      "def": 50,
      "phy": 86
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Thierry_Henry_%2851649035951%29_%28cropped%29.jpg/330px-Thierry_Henry_%2851649035951%29_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european",
      "legends"
    ]
  },
  {
    "name": "Luis Suárez",
    "position": "ST",
    "rating": 97,
    "era": "2013-2017",
    "club": "Liverpool & Barcelona / Uruguay",
    "flag": "🇺🇾",
    "stats": {
      "pac": 89,
      "sho": 97,
      "pas": 86,
      "dri": 92,
      "def": 60,
      "phy": 91
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f7/Luis_Su%C3%A1rez_2026_%28cropped%29.jpg/330px-Luis_Su%C3%A1rez_2026_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all"
    ]
  },
  {
    "name": "Robert Lewandowski",
    "position": "ST",
    "rating": 97,
    "era": "2016-2022",
    "club": "Bayern Munich / Poland",
    "flag": "🇵🇱",
    "stats": {
      "pac": 87,
      "sho": 97,
      "pas": 82,
      "dri": 89,
      "def": 52,
      "phy": 89
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/2019147183134_2019-05-27_Fussball_1.FC_Kaiserslautern_vs_FC_Bayern_M%C3%BCnchen_-_Sven_-_1D_X_MK_II_-_0228_-_B70I8527_%28cropped%29.jpg/330px-2019147183134_2019-05-27_Fussball_1.FC_Kaiserslautern_vs_FC_Bayern_M%C3%BCnchen_-_Sven_-_1D_X_MK_II_-_0228_-_B70I8527_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Karim Benzema",
    "position": "ST",
    "rating": 96,
    "era": "2018-2022",
    "club": "Real Madrid / France",
    "flag": "🇫🇷",
    "stats": {
      "pac": 86,
      "sho": 94,
      "pas": 89,
      "dri": 92,
      "def": 50,
      "phy": 85
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Karim_Benzema_Pick.jpg/330px-Karim_Benzema_Pick.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Kylian Mbappé",
    "position": "ST",
    "rating": 97,
    "era": "2020-2025",
    "club": "PSG & Real Madrid / France",
    "flag": "🇫🇷",
    "stats": {
      "pac": 99,
      "sho": 95,
      "pas": 85,
      "dri": 95,
      "def": 46,
      "phy": 84
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/Kylian_Mbappe_France_v_Senegal_16_June_2026-391_%28cropped%29.jpg/330px-Kylian_Mbappe_France_v_Senegal_16_June_2026-391_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Erling Haaland",
    "position": "ST",
    "rating": 96,
    "era": "2022-2025",
    "club": "Manchester City / Norway",
    "flag": "🇳🇴",
    "stats": {
      "pac": 94,
      "sho": 98,
      "pas": 74,
      "dri": 84,
      "def": 50,
      "phy": 95
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Erling_Haaland_Morocco_v_Norway_7_June_2026-51.jpg/330px-Erling_Haaland_Morocco_v_Norway_7_June_2026-51.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Zlatan Ibrahimović",
    "position": "ST",
    "rating": 96,
    "era": "2008-2016",
    "club": "PSG & Inter / Sweden",
    "flag": "🇸🇪",
    "stats": {
      "pac": 84,
      "sho": 96,
      "pas": 85,
      "dri": 90,
      "def": 48,
      "phy": 96
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ce/Zlatan_Ibrahimovi%C4%87_nyc.jpg/330px-Zlatan_Ibrahimovi%C4%87_nyc.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Samuel Eto’o",
    "position": "ST",
    "rating": 95,
    "era": "2004-2010",
    "club": "Barcelona & Inter / Cameroon",
    "flag": "🇨🇲",
    "stats": {
      "pac": 96,
      "sho": 93,
      "pas": 82,
      "dri": 90,
      "def": 52,
      "phy": 87
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Sammuel_Eto%27o_Fils_02.jpg/330px-Sammuel_Eto%27o_Fils_02.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "legends"
    ]
  },
  {
    "name": "Didier Drogba",
    "position": "ST",
    "rating": 94,
    "era": "2006-2012",
    "club": "Chelsea / Ivory Coast",
    "flag": "🇨🇮",
    "stats": {
      "pac": 89,
      "sho": 93,
      "pas": 80,
      "dri": 84,
      "def": 55,
      "phy": 96
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Didier_Drogba_%282019%29_%28cropped2%29.jpg/330px-Didier_Drogba_%282019%29_%28cropped2%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "legends"
    ]
  },
  {
    "name": "Wayne Rooney",
    "position": "ST",
    "rating": 95,
    "era": "2006-2012",
    "club": "Manchester United / England",
    "flag": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "stats": {
      "pac": 89,
      "sho": 93,
      "pas": 87,
      "dri": 88,
      "def": 68,
      "phy": 92
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Wayne_Rooney_%2850121495731%29_%28cropped%29.jpg/330px-Wayne_Rooney_%2850121495731%29_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european",
      "legends"
    ]
  },
  {
    "name": "Sergio Agüero",
    "position": "ST",
    "rating": 95,
    "era": "2011-2019",
    "club": "Manchester City / Argentina",
    "flag": "🇦🇷",
    "stats": {
      "pac": 91,
      "sho": 95,
      "pas": 82,
      "dri": 92,
      "def": 44,
      "phy": 84
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Ag%C3%BCero_in_2018.jpg/330px-Ag%C3%BCero_in_2018.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all"
    ]
  },
  {
    "name": "Harry Kane",
    "position": "ST",
    "rating": 94,
    "era": "2017-2025",
    "club": "Tottenham & Bayern / England",
    "flag": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "stats": {
      "pac": 78,
      "sho": 96,
      "pas": 90,
      "dri": 86,
      "def": 55,
      "phy": 86
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/Harry_Kane_England_v_Ghana_23_June_2026-219_%28cropped%29.jpg/330px-Harry_Kane_England_v_Ghana_23_June_2026-219_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Ruud van Nistelrooy",
    "position": "ST",
    "rating": 94,
    "era": "2001-2007",
    "club": "Manchester United / Netherlands",
    "flag": "🇳🇱",
    "stats": {
      "pac": 88,
      "sho": 95,
      "pas": 75,
      "dri": 83,
      "def": 45,
      "phy": 88
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Ruud_van_Nistelrooy_2017.jpg/330px-Ruud_van_Nistelrooy_2017.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european",
      "legends"
    ]
  },
  {
    "name": "Andriy Shevchenko",
    "position": "ST",
    "rating": 95,
    "era": "2000-2006",
    "club": "AC Milan / Ukraine",
    "flag": "🇺🇦",
    "stats": {
      "pac": 93,
      "sho": 95,
      "pas": 80,
      "dri": 89,
      "def": 46,
      "phy": 86
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/%D0%90%D0%BD%D0%B4%D1%80%D1%96%D0%B9_%D0%A8%D0%B5%D0%B2%D1%87%D0%B5%D0%BD%D0%BA%D0%BE_2024_%28cropped%29.png/330px-%D0%90%D0%BD%D0%B4%D1%80%D1%96%D0%B9_%D0%A8%D0%B5%D0%B2%D1%87%D0%B5%D0%BD%D0%BA%D0%BE_2024_%28cropped%29.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european",
      "legends"
    ]
  },
  {
    "name": "Fernando Torres",
    "position": "ST",
    "rating": 93,
    "era": "2007-2010",
    "club": "Liverpool / Spain",
    "flag": "🇪🇸",
    "stats": {
      "pac": 95,
      "sho": 91,
      "pas": 78,
      "dri": 88,
      "def": 45,
      "phy": 84
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/5/57/Fernando_Torres_2017.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Radamel Falcao",
    "position": "ST",
    "rating": 93,
    "era": "2011-2014",
    "club": "Atlético Madrid / Colombia",
    "flag": "🇨🇴",
    "stats": {
      "pac": 87,
      "sho": 95,
      "pas": 76,
      "dri": 86,
      "def": 48,
      "phy": 88
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Radamel_Falcao_Garc%C3%ADa_en_Millonarios.jpg/330px-Radamel_Falcao_Garc%C3%ADa_en_Millonarios.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all"
    ]
  },
  {
    "name": "Robin van Persie",
    "position": "ST",
    "rating": 93,
    "era": "2011-2014",
    "club": "Arsenal & Man Utd / Netherlands",
    "flag": "🇳🇱",
    "stats": {
      "pac": 85,
      "sho": 94,
      "pas": 84,
      "dri": 90,
      "def": 46,
      "phy": 80
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Loco-Fener_%2810%29.jpg/330px-Loco-Fener_%2810%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "David Villa",
    "position": "ST",
    "rating": 93,
    "era": "2008-2012",
    "club": "Valencia & Barcelona / Spain",
    "flag": "🇪🇸",
    "stats": {
      "pac": 90,
      "sho": 93,
      "pas": 82,
      "dri": 89,
      "def": 48,
      "phy": 78
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Spain-Tahiti%2C_Confederations_Cup_2013_%2802%29_%28Villa_crop%29.jpg/330px-Spain-Tahiti%2C_Confederations_Cup_2013_%2802%29_%28Villa_crop%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "european"
    ]
  },
  {
    "name": "Hernán Crespo",
    "position": "ST",
    "rating": 92,
    "era": "2000-2006",
    "club": "Lazio & Chelsea / Argentina",
    "flag": "🇦🇷",
    "stats": {
      "pac": 87,
      "sho": 93,
      "pas": 75,
      "dri": 84,
      "def": 46,
      "phy": 86
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9f/Chelsea_Legends_1_Inter_Forever_4_%2827457022797%29.jpg/330px-Chelsea_Legends_1_Inter_Forever_4_%2827457022797%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "legends"
    ]
  },
  {
    "name": "Gonzalo Higuaín",
    "position": "ST",
    "rating": 91,
    "era": "2013-2017",
    "club": "Napoli & Juventus / Argentina",
    "flag": "🇦🇷",
    "stats": {
      "pac": 84,
      "sho": 93,
      "pas": 78,
      "dri": 84,
      "def": 42,
      "phy": 82
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/7/72/Gonzalo_Higua%C3%ADn_2019.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "categories": [
      "all"
    ]
  },
  {
    "name": "Diego Forlán",
    "position": "ST",
    "rating": 92,
    "era": "2008-2011",
    "club": "Atlético Madrid / Uruguay",
    "flag": "🇺🇾",
    "stats": {
      "pac": 86,
      "sho": 94,
      "pas": 83,
      "dri": 86,
      "def": 48,
      "phy": 84
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/U10_Diego_Forl%C3%A1n_7524.jpg/330px-U10_Diego_Forl%C3%A1n_7524.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "categories": [
      "all",
      "legends"
    ]
  },
  {
    "name": "Mohamed Aboutrika",
    "position": "CAM",
    "rating": 94,
    "era": "2005-2012",
    "club": "Al Ahly / Egypt",
    "flag": "🇪🇬",
    "stats": {
      "pac": 85,
      "sho": 92,
      "pas": 96,
      "dri": 95,
      "def": 55,
      "phy": 78
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Mohamed_Aboutrika_2013.jpg/330px-Mohamed_Aboutrika_2013.jpg",
    "categories": [
      "all",
      "egyptian",
      "arab",
      "legends"
    ]
  },
  {
    "name": "Essam El-Hadary",
    "position": "GK",
    "rating": 93,
    "era": "2006-2010",
    "club": "Al Ahly / Egypt",
    "flag": "🇪🇬",
    "stats": {
      "pac": 88,
      "sho": 60,
      "pas": 75,
      "dri": 80,
      "def": 94,
      "phy": 90
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Essam_El-Hadary_2018.jpg/330px-Essam_El-Hadary_2018.jpg",
    "categories": [
      "all",
      "egyptian",
      "arab",
      "legends"
    ]
  },
  {
    "name": "Hossam Hassan",
    "position": "ST",
    "rating": 93,
    "era": "1990-2006",
    "club": "Al Ahly / Zamalek / Egypt",
    "flag": "🇪🇬",
    "stats": {
      "pac": 89,
      "sho": 94,
      "pas": 80,
      "dri": 88,
      "def": 45,
      "phy": 89
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Hossam_Hassan_2019.jpg/330px-Hossam_Hassan_2019.jpg",
    "categories": [
      "all",
      "egyptian",
      "arab",
      "legends"
    ]
  },
  {
    "name": "Mahmoud El-Khatib",
    "position": "LW",
    "rating": 95,
    "era": "1975-1987",
    "club": "Al Ahly / Egypt",
    "flag": "🇪🇬",
    "stats": {
      "pac": 92,
      "sho": 95,
      "pas": 90,
      "dri": 96,
      "def": 42,
      "phy": 80
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Mahmoud_El_Khatib.jpg/330px-Mahmoud_El_Khatib.jpg",
    "categories": [
      "all",
      "egyptian",
      "arab",
      "legends"
    ]
  },
  {
    "name": "Mohamed Barakat",
    "position": "RW",
    "rating": 91,
    "era": "2005-2011",
    "club": "Al Ahly / Ismaily / Egypt",
    "flag": "🇪🇬",
    "stats": {
      "pac": 95,
      "sho": 86,
      "pas": 90,
      "dri": 94,
      "def": 60,
      "phy": 76
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/43/Mohamed_Barakat_2008.jpg/330px-Mohamed_Barakat_2008.jpg",
    "categories": [
      "all",
      "egyptian",
      "arab",
      "legends"
    ]
  },
  {
    "name": "Shikabala",
    "position": "CAM",
    "rating": 90,
    "era": "2007-2016",
    "club": "Zamalek / Egypt",
    "flag": "🇪🇬",
    "stats": {
      "pac": 91,
      "sho": 89,
      "pas": 93,
      "dri": 95,
      "def": 45,
      "phy": 75
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Shikabala_2018.jpg/330px-Shikabala_2018.jpg",
    "categories": [
      "all",
      "egyptian",
      "arab",
      "legends"
    ]
  },
  {
    "name": "Hazem Emam",
    "position": "CAM",
    "rating": 91,
    "era": "1998-2004",
    "club": "Zamalek / Udinese / Egypt",
    "flag": "🇪🇬",
    "stats": {
      "pac": 89,
      "sho": 87,
      "pas": 94,
      "dri": 95,
      "def": 48,
      "phy": 73
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Hazem_Emam_2012.jpg/330px-Hazem_Emam_2012.jpg",
    "categories": [
      "all",
      "egyptian",
      "arab",
      "legends"
    ]
  },
  {
    "name": "Wael Gomaa",
    "position": "CB",
    "rating": 92,
    "era": "2005-2012",
    "club": "Al Ahly / Egypt",
    "flag": "🇪🇬",
    "stats": {
      "pac": 80,
      "sho": 50,
      "pas": 72,
      "dri": 70,
      "def": 95,
      "phy": 94
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Wael_Gomaa_2011.jpg/330px-Wael_Gomaa_2011.jpg",
    "categories": [
      "all",
      "egyptian",
      "arab",
      "legends"
    ]
  },
  {
    "name": "Hany Ramzy",
    "position": "CB",
    "rating": 90,
    "era": "1994-2002",
    "club": "Kaiserslautern / Werder Bremen / Egypt",
    "flag": "🇪🇬",
    "stats": {
      "pac": 82,
      "sho": 60,
      "pas": 80,
      "dri": 76,
      "def": 92,
      "phy": 89
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Hany_Ramzy_2018.jpg/330px-Hany_Ramzy_2018.jpg",
    "categories": [
      "all",
      "egyptian",
      "arab",
      "legends"
    ]
  },
  {
    "name": "Ahmed Fathi",
    "position": "RB",
    "rating": 90,
    "era": "2008-2014",
    "club": "Al Ahly / Egypt",
    "flag": "🇪🇬",
    "stats": {
      "pac": 88,
      "sho": 75,
      "pas": 84,
      "dri": 82,
      "def": 91,
      "phy": 93
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Ahmed_Fathi_2018.jpg/330px-Ahmed_Fathi_2018.jpg",
    "categories": [
      "all",
      "egyptian",
      "arab",
      "legends"
    ]
  },
  {
    "name": "Sayed Moawad",
    "position": "LB",
    "rating": 89,
    "era": "2008-2012",
    "club": "Al Ahly / Ismaily / Egypt",
    "flag": "🇪🇬",
    "stats": {
      "pac": 91,
      "sho": 70,
      "pas": 86,
      "dri": 88,
      "def": 86,
      "phy": 82
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Sayed_Moawad.jpg/330px-Sayed_Moawad.jpg",
    "categories": [
      "all",
      "egyptian",
      "arab",
      "legends"
    ]
  },
  {
    "name": "Hossam Ghaly",
    "position": "CDM",
    "rating": 89,
    "era": "2006-2014",
    "club": "Al Ahly / Tottenham / Feyenoord",
    "flag": "🇪🇬",
    "stats": {
      "pac": 81,
      "sho": 78,
      "pas": 90,
      "dri": 87,
      "def": 88,
      "phy": 89
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Hossam_Ghaly_2018.jpg/330px-Hossam_Ghaly_2018.jpg",
    "categories": [
      "all",
      "egyptian",
      "arab",
      "legends"
    ]
  },
  {
    "name": "Hosny Abd Rabo",
    "position": "CM",
    "rating": 91,
    "era": "2008-2011",
    "club": "Ismaily / Strasbourg / Egypt",
    "flag": "🇪🇬",
    "stats": {
      "pac": 84,
      "sho": 89,
      "pas": 92,
      "dri": 88,
      "def": 87,
      "phy": 89
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Hosny_Abd_Rabo_2011.jpg/330px-Hosny_Abd_Rabo_2011.jpg",
    "categories": [
      "all",
      "egyptian",
      "arab",
      "legends"
    ]
  },
  {
    "name": "Ahmed Hassan",
    "position": "CM",
    "rating": 92,
    "era": "2004-2010",
    "club": "Anderlecht / Besiktas / Al Ahly",
    "flag": "🇪🇬",
    "stats": {
      "pac": 85,
      "sho": 88,
      "pas": 93,
      "dri": 89,
      "def": 82,
      "phy": 87
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Ahmed_Hassan_2010.jpg/330px-Ahmed_Hassan_2010.jpg",
    "categories": [
      "all",
      "egyptian",
      "arab",
      "legends"
    ]
  },
  {
    "name": "Emad Moteab",
    "position": "ST",
    "rating": 90,
    "era": "2005-2011",
    "club": "Al Ahly / Egypt",
    "flag": "🇪🇬",
    "stats": {
      "pac": 86,
      "sho": 93,
      "pas": 78,
      "dri": 85,
      "def": 42,
      "phy": 84
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Emad_Moteab_2018.jpg/330px-Emad_Moteab_2018.jpg",
    "categories": [
      "all",
      "egyptian",
      "arab",
      "legends"
    ]
  },
  {
    "name": "Amr Zaki",
    "position": "ST",
    "rating": 90,
    "era": "2006-2009",
    "club": "Wigan Athletic / Zamalek / Egypt",
    "flag": "🇪🇬",
    "stats": {
      "pac": 91,
      "sho": 92,
      "pas": 75,
      "dri": 84,
      "def": 45,
      "phy": 93
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Amr_Zaki_2008.jpg/330px-Amr_Zaki_2008.jpg",
    "categories": [
      "all",
      "egyptian",
      "arab",
      "legends"
    ]
  },
  {
    "name": "Mohamed Zidan",
    "position": "ST",
    "rating": 89,
    "era": "2007-2011",
    "club": "Borussia Dortmund / Mainz / Egypt",
    "flag": "🇪🇬",
    "stats": {
      "pac": 92,
      "sho": 88,
      "pas": 85,
      "dri": 93,
      "def": 40,
      "phy": 76
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Mohamed_Zidan_2010.jpg/330px-Mohamed_Zidan_2010.jpg",
    "categories": [
      "all",
      "egyptian",
      "arab",
      "legends"
    ]
  },
  {
    "name": "Mohamed El-Shenawy",
    "position": "GK",
    "rating": 89,
    "era": "2018-2024",
    "club": "Al Ahly / Egypt",
    "flag": "🇪🇬",
    "stats": {
      "pac": 86,
      "sho": 55,
      "pas": 78,
      "dri": 78,
      "def": 90,
      "phy": 89
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Mohamed_El_Shenawy_2018.jpg/330px-Mohamed_El_Shenawy_2018.jpg",
    "categories": [
      "all",
      "egyptian",
      "arab"
    ]
  },
  {
    "name": "Ahmed Sayed Zizo",
    "position": "RW",
    "rating": 89,
    "era": "2020-2025",
    "club": "Zamalek / Egypt",
    "flag": "🇪🇬",
    "stats": {
      "pac": 92,
      "sho": 87,
      "pas": 90,
      "dri": 91,
      "def": 65,
      "phy": 82
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Ahmed_Sayed_Zizo_2021.jpg/330px-Ahmed_Sayed_Zizo_2021.jpg",
    "categories": [
      "all",
      "egyptian",
      "arab"
    ]
  },
  {
    "name": "Omar Marmoush",
    "position": "LW",
    "rating": 90,
    "era": "2023-2025",
    "club": "Eintracht Frankfurt / Egypt",
    "flag": "🇪🇬",
    "stats": {
      "pac": 94,
      "sho": 89,
      "pas": 86,
      "dri": 92,
      "def": 52,
      "phy": 83
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Omar_Marmoush_2024.jpg/330px-Omar_Marmoush_2024.jpg",
    "categories": [
      "all",
      "egyptian",
      "arab"
    ]
  },
  {
    "name": "Emam Ashour",
    "position": "CM",
    "rating": 88,
    "era": "2022-2025",
    "club": "Al Ahly / Midtjylland / Egypt",
    "flag": "🇪🇬",
    "stats": {
      "pac": 87,
      "sho": 86,
      "pas": 89,
      "dri": 89,
      "def": 81,
      "phy": 85
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Emam_Ashour_2023.jpg/330px-Emam_Ashour_2023.jpg",
    "categories": [
      "all",
      "egyptian",
      "arab"
    ]
  },
  {
    "name": "Mohamed Abdelmonem",
    "position": "CB",
    "rating": 88,
    "era": "2021-2025",
    "club": "Nice / Al Ahly / Egypt",
    "flag": "🇪🇬",
    "stats": {
      "pac": 84,
      "sho": 55,
      "pas": 80,
      "dri": 78,
      "def": 90,
      "phy": 88
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Mohamed_Abdelmonem_2022.jpg/330px-Mohamed_Abdelmonem_2022.jpg",
    "categories": [
      "all",
      "egyptian",
      "arab"
    ]
  },
  {
    "name": "Tarek Hamed",
    "position": "CDM",
    "rating": 88,
    "era": "2016-2022",
    "club": "Zamalek / Al Ittihad / Egypt",
    "flag": "🇪🇬",
    "stats": {
      "pac": 79,
      "sho": 60,
      "pas": 82,
      "dri": 79,
      "def": 91,
      "phy": 94
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/Tarek_Hamed_2018.jpg/330px-Tarek_Hamed_2018.jpg",
    "categories": [
      "all",
      "egyptian",
      "arab"
    ]
  },
  {
    "name": "Mohamed Elneny",
    "position": "CDM",
    "rating": 87,
    "era": "2016-2023",
    "club": "Arsenal / Basel / Egypt",
    "flag": "🇪🇬",
    "stats": {
      "pac": 78,
      "sho": 74,
      "pas": 88,
      "dri": 83,
      "def": 87,
      "phy": 85
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Mohamed_Elneny_2018.jpg/330px-Mohamed_Elneny_2018.jpg",
    "categories": [
      "all",
      "egyptian",
      "arab"
    ]
  },
  {
    "name": "Mohamed Abdel-Shafy",
    "position": "LB",
    "rating": 87,
    "era": "2010-2018",
    "club": "Zamalek / Al Ahli Saudi / Egypt",
    "flag": "🇪🇬",
    "stats": {
      "pac": 85,
      "sho": 65,
      "pas": 84,
      "dri": 83,
      "def": 87,
      "phy": 83
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/Mohamed_Abdel-Shafy_2018.jpg/330px-Mohamed_Abdel-Shafy_2018.jpg",
    "categories": [
      "all",
      "egyptian",
      "arab"
    ]
  },
  {
    "name": "Rabah Madjer",
    "position": "ST",
    "rating": 94,
    "era": "1982-1990",
    "club": "FC Porto / Algeria",
    "flag": "🇩🇿",
    "stats": {
      "pac": 92,
      "sho": 94,
      "pas": 88,
      "dri": 95,
      "def": 45,
      "phy": 83
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/Rabah_Madjer_2017.jpg/330px-Rabah_Madjer_2017.jpg",
    "categories": [
      "all",
      "arab",
      "legends"
    ]
  },
  {
    "name": "Majed Abdullah",
    "position": "ST",
    "rating": 94,
    "era": "1980-1994",
    "club": "Al Nassr / Saudi Arabia",
    "flag": "🇸🇦",
    "stats": {
      "pac": 90,
      "sho": 95,
      "pas": 82,
      "dri": 91,
      "def": 42,
      "phy": 88
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Majed_Abdullah_2018.jpg/330px-Majed_Abdullah_2018.jpg",
    "categories": [
      "all",
      "arab",
      "legends"
    ]
  },
  {
    "name": "Yassine Bounou",
    "position": "GK",
    "rating": 92,
    "era": "2020-2025",
    "club": "Sevilla / Al Hilal / Morocco",
    "flag": "🇲🇦",
    "stats": {
      "pac": 87,
      "sho": 60,
      "pas": 82,
      "dri": 84,
      "def": 93,
      "phy": 89
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Yassine_Bounou_2022.jpg/330px-Yassine_Bounou_2022.jpg",
    "categories": [
      "all",
      "arab"
    ]
  },
  {
    "name": "Mohamed Al-Deayea",
    "position": "GK",
    "rating": 92,
    "era": "1994-2006",
    "club": "Al Hilal / Saudi Arabia",
    "flag": "🇸🇦",
    "stats": {
      "pac": 89,
      "sho": 58,
      "pas": 77,
      "dri": 82,
      "def": 93,
      "phy": 88
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Mohamed_Al-Deayea.jpg/330px-Mohamed_Al-Deayea.jpg",
    "categories": [
      "all",
      "arab",
      "legends"
    ]
  },
  {
    "name": "Medhi Benatia",
    "position": "CB",
    "rating": 91,
    "era": "2013-2018",
    "club": "Juventus / Bayern Munich / Roma / Morocco",
    "flag": "🇲🇦",
    "stats": {
      "pac": 80,
      "sho": 55,
      "pas": 76,
      "dri": 75,
      "def": 93,
      "phy": 92
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/15/Medhi_Benatia_2018.jpg/330px-Medhi_Benatia_2018.jpg",
    "categories": [
      "all",
      "arab",
      "legends"
    ]
  },
  {
    "name": "Noureddine Naybet",
    "position": "CB",
    "rating": 91,
    "era": "1998-2004",
    "club": "Deportivo La Coruña / Tottenham / Morocco",
    "flag": "🇲🇦",
    "stats": {
      "pac": 81,
      "sho": 50,
      "pas": 78,
      "dri": 74,
      "def": 93,
      "phy": 91
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Noureddine_Naybet.jpg/330px-Noureddine_Naybet.jpg",
    "categories": [
      "all",
      "arab",
      "legends"
    ]
  },
  {
    "name": "Ramy Bensebaini",
    "position": "LB",
    "rating": 88,
    "era": "2019-2024",
    "club": "Borussia Dortmund / Gladbach / Algeria",
    "flag": "🇩🇿",
    "stats": {
      "pac": 85,
      "sho": 77,
      "pas": 83,
      "dri": 82,
      "def": 88,
      "phy": 88
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Ramy_Bensebaini_2019.jpg/330px-Ramy_Bensebaini_2019.jpg",
    "categories": [
      "all",
      "arab"
    ]
  },
  {
    "name": "Yasser Al-Shahrani",
    "position": "LB",
    "rating": 87,
    "era": "2015-2022",
    "club": "Al Hilal / Saudi Arabia",
    "flag": "🇸🇦",
    "stats": {
      "pac": 91,
      "sho": 68,
      "pas": 82,
      "dri": 84,
      "def": 85,
      "phy": 82
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Yasser_Al-Shahrani_2018.jpg/330px-Yasser_Al-Shahrani_2018.jpg",
    "categories": [
      "all",
      "arab"
    ]
  },
  {
    "name": "Sofyan Amrabat",
    "position": "CDM",
    "rating": 90,
    "era": "2022-2025",
    "club": "Fenerbahçe / Man United / Fiorentina / Morocco",
    "flag": "🇲🇦",
    "stats": {
      "pac": 83,
      "sho": 70,
      "pas": 86,
      "dri": 85,
      "def": 91,
      "phy": 94
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Sofyan_Amrabat_2022.jpg/330px-Sofyan_Amrabat_2022.jpg",
    "categories": [
      "all",
      "arab"
    ]
  },
  {
    "name": "Ismaël Bennacer",
    "position": "CM",
    "rating": 89,
    "era": "2019-2024",
    "club": "AC Milan / Algeria",
    "flag": "🇩🇿",
    "stats": {
      "pac": 84,
      "sho": 78,
      "pas": 89,
      "dri": 90,
      "def": 86,
      "phy": 84
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Isma%C3%ABl_Bennacer_2019.jpg/330px-Isma%C3%ABl_Bennacer_2019.jpg",
    "categories": [
      "all",
      "arab"
    ]
  },
  {
    "name": "Nawaf Al-Temyat",
    "position": "CM",
    "rating": 90,
    "era": "2000-2006",
    "club": "Al Hilal / Saudi Arabia",
    "flag": "🇸🇦",
    "stats": {
      "pac": 87,
      "sho": 86,
      "pas": 91,
      "dri": 92,
      "def": 75,
      "phy": 82
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Nawaf_Al-Temyat.jpg/330px-Nawaf_Al-Temyat.jpg",
    "categories": [
      "all",
      "arab",
      "legends"
    ]
  },
  {
    "name": "Tarek El-Taib",
    "position": "CAM",
    "rating": 91,
    "era": "2002-2009",
    "club": "Al Hilal / CS Sfaxien / Libya",
    "flag": "🇱🇾",
    "stats": {
      "pac": 88,
      "sho": 85,
      "pas": 95,
      "dri": 96,
      "def": 45,
      "phy": 74
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Tariq_Al-Taib.jpg/330px-Tariq_Al-Taib.jpg",
    "categories": [
      "all",
      "arab",
      "legends"
    ]
  },
  {
    "name": "Hakim Ziyech",
    "position": "RW",
    "rating": 91,
    "era": "2018-2023",
    "club": "Galatasaray / Chelsea / Ajax / Morocco",
    "flag": "🇲🇦",
    "stats": {
      "pac": 86,
      "sho": 88,
      "pas": 94,
      "dri": 92,
      "def": 58,
      "phy": 75
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Hakim_Ziyech_2022.jpg/330px-Hakim_Ziyech_2022.jpg",
    "categories": [
      "all",
      "arab"
    ]
  },
  {
    "name": "Salem Al-Dawsari",
    "position": "LW",
    "rating": 91,
    "era": "2018-2025",
    "club": "Al Hilal / Saudi Arabia",
    "flag": "🇸🇦",
    "stats": {
      "pac": 93,
      "sho": 89,
      "pas": 89,
      "dri": 94,
      "def": 55,
      "phy": 80
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Salem_Al-Dawsari_2022.jpg/330px-Salem_Al-Dawsari_2022.jpg",
    "categories": [
      "all",
      "arab"
    ]
  },
  {
    "name": "Youcef Belaïli",
    "position": "LW",
    "rating": 89,
    "era": "2019-2024",
    "club": "Espérance / Brest / Algeria",
    "flag": "🇩🇿",
    "stats": {
      "pac": 90,
      "sho": 87,
      "pas": 90,
      "dri": 94,
      "def": 48,
      "phy": 82
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Youcef_Bela%C3%AFli_2019.jpg/330px-Youcef_Bela%C3%AFli_2019.jpg",
    "categories": [
      "all",
      "arab"
    ]
  },
  {
    "name": "Sami Al-Jaber",
    "position": "ST",
    "rating": 91,
    "era": "1994-2006",
    "club": "Al Hilal / Wolves / Saudi Arabia",
    "flag": "🇸🇦",
    "stats": {
      "pac": 89,
      "sho": 92,
      "pas": 85,
      "dri": 89,
      "def": 45,
      "phy": 81
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Sami_Al-Jaber_2018.jpg/330px-Sami_Al-Jaber_2018.jpg",
    "categories": [
      "all",
      "arab",
      "legends"
    ]
  },
  {
    "name": "Youssef En-Nesyri",
    "position": "ST",
    "rating": 90,
    "era": "2020-2025",
    "club": "Fenerbahçe / Sevilla / Morocco",
    "flag": "🇲🇦",
    "stats": {
      "pac": 91,
      "sho": 91,
      "pas": 74,
      "dri": 82,
      "def": 55,
      "phy": 90
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Youssef_En-Nesyri_2022.jpg/330px-Youssef_En-Nesyri_2022.jpg",
    "categories": [
      "all",
      "arab"
    ]
  },
  {
    "name": "Baghdad Bounedjah",
    "position": "ST",
    "rating": 89,
    "era": "2018-2024",
    "club": "Al Shamal / Al Sadd / Algeria",
    "flag": "🇩🇿",
    "stats": {
      "pac": 88,
      "sho": 92,
      "pas": 79,
      "dri": 85,
      "def": 48,
      "phy": 91
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Baghdad_Bounedjah_2019.jpg/330px-Baghdad_Bounedjah_2019.jpg",
    "categories": [
      "all",
      "arab"
    ]
  },
  {
    "name": "Omar Al Somah",
    "position": "ST",
    "rating": 90,
    "era": "2015-2021",
    "club": "Al Ahli Saudi / Syria",
    "flag": "🇸🇾",
    "stats": {
      "pac": 86,
      "sho": 94,
      "pas": 78,
      "dri": 84,
      "def": 44,
      "phy": 90
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Omar_Al_Somah_2019.jpg/330px-Omar_Al_Somah_2019.jpg",
    "categories": [
      "all",
      "arab"
    ]
  },
  {
    "name": "Akram Afif",
    "position": "LW",
    "rating": 90,
    "era": "2019-2025",
    "club": "Al Sadd / Villarreal / Qatar",
    "flag": "🇶🇦",
    "stats": {
      "pac": 93,
      "sho": 87,
      "pas": 91,
      "dri": 93,
      "def": 50,
      "phy": 77
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Akram_Afif_2024.jpg/330px-Akram_Afif_2024.jpg",
    "categories": [
      "all",
      "arab"
    ]
  },
  {
    "name": "Ahmed Elmohamady",
    "position": "RB",
    "rating": 87,
    "era": "2010-2019",
    "club": "Aston Villa / Hull City / Egypt",
    "flag": "🇪🇬",
    "stats": {
      "pac": 88,
      "sho": 70,
      "pas": 84,
      "dri": 82,
      "def": 85,
      "phy": 84
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Ahmed_Elmohamady_2018.jpg/330px-Ahmed_Elmohamady_2018.jpg",
    "categories": [
      "all",
      "egyptian",
      "arab"
    ]
  },
  {
    "name": "Omar Gaber",
    "position": "RB",
    "rating": 86,
    "era": "2015-2024",
    "club": "Zamalek / Basel / Egypt",
    "flag": "🇪🇬",
    "stats": {
      "pac": 87,
      "sho": 68,
      "pas": 83,
      "dri": 84,
      "def": 84,
      "phy": 81
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Omar_Gaber_2018.jpg/330px-Omar_Gaber_2018.jpg",
    "categories": [
      "all",
      "egyptian",
      "arab"
    ]
  },
  {
    "name": "Ahmed Hegazi",
    "position": "CB",
    "rating": 89,
    "era": "2017-2024",
    "club": "West Brom / Al Ittihad / Egypt",
    "flag": "🇪🇬",
    "stats": {
      "pac": 78,
      "sho": 50,
      "pas": 75,
      "dri": 72,
      "def": 91,
      "phy": 93
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Ahmed_Hegazi_2018.jpg/330px-Ahmed_Hegazi_2018.jpg",
    "categories": [
      "all",
      "egyptian",
      "arab"
    ]
  },
  {
    "name": "Ibrahim Saeed",
    "position": "CB",
    "rating": 88,
    "era": "2000-2008",
    "club": "Al Ahly / Zamalek / Everton / Egypt",
    "flag": "🇪🇬",
    "stats": {
      "pac": 83,
      "sho": 72,
      "pas": 84,
      "dri": 85,
      "def": 89,
      "phy": 87
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Ibrahim_Saeed.jpg/330px-Ibrahim_Saeed.jpg",
    "categories": [
      "all",
      "egyptian",
      "arab",
      "legends"
    ]
  },
  {
    "name": "Ahmed Fatouh",
    "position": "LB",
    "rating": 87,
    "era": "2021-2025",
    "club": "Zamalek / Egypt",
    "flag": "🇪🇬",
    "stats": {
      "pac": 89,
      "sho": 68,
      "pas": 84,
      "dri": 86,
      "def": 85,
      "phy": 80
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Ahmed_Fatouh_2022.jpg/330px-Ahmed_Fatouh_2022.jpg",
    "categories": [
      "all",
      "egyptian",
      "arab"
    ]
  },
  {
    "name": "Mahmoud Trezeguet",
    "position": "LW",
    "rating": 89,
    "era": "2018-2025",
    "club": "Aston Villa / Trabzonspor / Al Rayyan / Egypt",
    "flag": "🇪🇬",
    "stats": {
      "pac": 92,
      "sho": 87,
      "pas": 85,
      "dri": 89,
      "def": 60,
      "phy": 82
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8f/Mahmoud_Trezeguet_2018.jpg/330px-Mahmoud_Trezeguet_2018.jpg",
    "categories": [
      "all",
      "egyptian",
      "arab"
    ]
  },
  {
    "name": "Walid Soliman",
    "position": "RW",
    "rating": 88,
    "era": "2012-2020",
    "club": "Al Ahly / ENPPI / Egypt",
    "flag": "🇪🇬",
    "stats": {
      "pac": 88,
      "sho": 86,
      "pas": 89,
      "dri": 91,
      "def": 52,
      "phy": 75
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Walid_Soliman_2018.jpg/330px-Walid_Soliman_2018.jpg",
    "categories": [
      "all",
      "egyptian",
      "arab",
      "legends"
    ]
  },
  {
    "name": "Hamdy Fathy",
    "position": "CDM",
    "rating": 88,
    "era": "2020-2025",
    "club": "Al Wakrah / Al Ahly / Egypt",
    "flag": "🇪🇬",
    "stats": {
      "pac": 80,
      "sho": 74,
      "pas": 83,
      "dri": 81,
      "def": 90,
      "phy": 91
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Hamdy_Fathy_2021.jpg/330px-Hamdy_Fathy_2021.jpg",
    "categories": [
      "all",
      "egyptian",
      "arab"
    ]
  },
  {
    "name": "Nader El-Sayed",
    "position": "GK",
    "rating": 89,
    "era": "1996-2004",
    "club": "Club Brugge / Zamalek / Egypt",
    "flag": "🇪🇬",
    "stats": {
      "pac": 85,
      "sho": 50,
      "pas": 74,
      "dri": 75,
      "def": 90,
      "phy": 86
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Nader_El-Sayed.jpg/330px-Nader_El-Sayed.jpg",
    "categories": [
      "all",
      "egyptian",
      "arab",
      "legends"
    ]
  },
  {
    "name": "Roy Keane",
    "position": "CDM",
    "rating": 93,
    "era": "1993-2005",
    "club": "Manchester United / Ireland",
    "flag": "🇮🇪",
    "stats": {
      "pac": 82,
      "sho": 80,
      "pas": 88,
      "dri": 84,
      "def": 94,
      "phy": 96
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Roy_Keane_2016.jpg/330px-Roy_Keane_2016.jpg",
    "categories": [
      "all",
      "european",
      "legends"
    ]
  },
  {
    "name": "George Best",
    "position": "RW",
    "rating": 95,
    "era": "1965-1974",
    "club": "Manchester United / Northern Ireland",
    "flag": "🇬🇧",
    "stats": {
      "pac": 95,
      "sho": 93,
      "pas": 90,
      "dri": 98,
      "def": 55,
      "phy": 80
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/George_Best_1976.jpg/330px-George_Best_1976.jpg",
    "categories": [
      "all",
      "european",
      "legends"
    ]
  },
  {
    "name": "Pavel Nedvěd",
    "position": "LW",
    "rating": 94,
    "era": "2001-2009",
    "club": "Juventus / Czech Republic",
    "flag": "🇨🇿",
    "stats": {
      "pac": 89,
      "sho": 92,
      "pas": 92,
      "dri": 93,
      "def": 75,
      "phy": 88
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Pavel_Nedv%C4%9Bd_2015.jpg/330px-Pavel_Nedv%C4%9Bd_2015.jpg",
    "categories": [
      "all",
      "european",
      "legends"
    ]
  },
  {
    "name": "Ali Al-Habsi",
    "position": "GK",
    "rating": 90,
    "era": "2006-2016",
    "club": "Wigan / Bolton / Al Hilal / Oman",
    "flag": "🇴🇲",
    "stats": {
      "pac": 86,
      "sho": 55,
      "pas": 78,
      "dri": 78,
      "def": 90,
      "phy": 88
    },
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Ali_Al-Habsi_2012.jpg/330px-Ali_Al-Habsi_2012.jpg",
    "categories": [
      "all",
      "arab",
      "legends"
    ]
  }
];

export const coaches = [
  {
    "name": "Pep Guardiola",
    "rating": 98,
    "style": "تيكي تاكا واستحواذ شامل",
    "era": "Barcelona / Man City",
    "flag": "🇪🇸"
  },
  {
    "name": "Carlo Ancelotti",
    "rating": 98,
    "style": "إدارة أبطال وشخصية الفوز في دوري الأبطال",
    "era": "Real Madrid / AC Milan",
    "flag": "🇮🇹"
  },
  {
    "name": "Sir Alex Ferguson",
    "rating": 99,
    "style": "هيمنة تكتيكية وعقلية انتصارية تاريخية",
    "era": "Manchester United",
    "flag": "🏴󠁧󠁢󠁳󠁣󠁴󠁿"
  },
  {
    "name": "José Mourinho",
    "rating": 96,
    "style": "تنظيم دفاعي حديدي ومرتدات قاتلة",
    "era": "Inter Milan / Chelsea / Real Madrid",
    "flag": "🇵🇹"
  },
  {
    "name": "Jürgen Klopp",
    "rating": 96,
    "style": "الضغط العالي الشامل (Gegenpressing)",
    "era": "Liverpool / Dortmund",
    "flag": "🇩🇪"
  },
  {
    "name": "Zinedine Zidane",
    "rating": 96,
    "style": "ثلاثية دوري أبطال أوروبا التاريخية ومرونة تكتيكية",
    "era": "Real Madrid",
    "flag": "🇫🇷"
  },
  {
    "name": "Diego Simeone",
    "rating": 93,
    "style": "روح قتالية ودفاع صلب كالصخر",
    "era": "Atlético Madrid",
    "flag": "🇦🇷"
  },
  {
    "name": "Luis Enrique",
    "rating": 93,
    "style": "كرة هجومية ساحقة وثلاثية تاريخية",
    "era": "Barcelona / Spain",
    "flag": "🇪🇸"
  },
  {
    "name": "Xabi Alonso",
    "rating": 92,
    "style": "بناء لعب عبقري وموسم تاريخي بدون هزيمة",
    "era": "Bayer Leverkusen",
    "flag": "🇪🇸"
  },
  {
    "name": "Mikel Arteta",
    "rating": 91,
    "style": "انضباط تكتيكي وتطوير مذهل للمواهب",
    "era": "Arsenal",
    "flag": "🇪🇸"
  },
  {
    "name": "Hansi Flick",
    "rating": 93,
    "style": "سداسية تاريخية وهجوم كاسح سريع",
    "era": "Bayern Munich / Barcelona",
    "flag": "🇩🇪"
  },
  {
    "name": "Antonio Conte",
    "rating": 91,
    "style": "نظام 3-5-2 الصارم والشغف الحماسي",
    "era": "Juventus / Chelsea / Inter",
    "flag": "🇮🇹"
  },
  {
    "name": "Arsène Wenger",
    "rating": 95,
    "style": "كرة قدم فنية ممتعة وموسم الذهب بدون هزيمة",
    "era": "Arsenal",
    "flag": "🇫🇷"
  },
  {
    "name": "Unai Emery",
    "rating": 89,
    "style": "ملك الدوري الأوروبي والتنظيم التكتيكي",
    "era": "Sevilla / Aston Villa",
    "flag": "🇪🇸"
  },
  {
    "name": "Roberto De Zerbi",
    "rating": 86,
    "style": "شجاعة الخروج بالكرة تحت الضغط",
    "era": "Brighton / Marseille",
    "flag": "🇮🇹"
  },
  {
    "name": "Luciano Spalletti",
    "rating": 89,
    "style": "كرة قدم هجومية إيطالية ممتعة وسكوديتو نابولي",
    "era": "Napoli / Italy",
    "flag": "🇮🇹"
  }
];
