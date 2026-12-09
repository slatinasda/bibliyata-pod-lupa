// Сезон 01: данните идват от стратегическия документ. Сайтът ги чете от /api/season.
// За нов сезон: смени SEASON и EPISODES. Форматът остава същият.

const SEASON = {
  number: '01',
  title: 'Такъв ли е Бог?',
  time: '18:00',
  address: 'ЦАСД София-Запад, ул. „Добри Немиров“ 5',
};

const EPISODES = [
  { id: 1, date: '2026-10-31', host: 'Мирослав Милков', question: 'Иска ли Бог зли хора в небето?', video: { id: 'mIWeVg2PYOk', uploaded: '2026-11-04', duration: 'PT37M16S' } },
  { id: 2, date: '2026-11-07', host: 'Мирослав Милков', question: 'Какво наистина ядосва Бог?', video: { id: 'IQavpKMwNb0', uploaded: '2026-11-10', duration: 'PT51M42S' } },
  { id: 3, date: '2026-11-14', host: 'Мирослав Милков', question: 'Кога Бог се отказва от теб?', video: { id: 'zKwsO2JjNXs', uploaded: '2026-11-17', duration: 'PT48M53S', btn: [75, 55] } },
  { id: 4, date: '2026-11-21', host: 'Стоян Петков', question: 'Как ни изпитва Бог?', video: { id: '5TNDowEkkp8', uploaded: '2026-11-26', duration: 'PT50M1S', btn: [79, 62] } },
  { id: 5, date: '2026-11-28', host: 'Михаил Гърков', question: 'Кой е непростимият грях?', video: { id: 'OPx-aA-bzdU', uploaded: '2026-12-03', duration: 'PT45M24S', btn: [73, 62] } },
  { id: 6, date: '2026-12-05', host: 'Стоян Петков', question: 'Защо Исус трябваше да умре?', video: { id: 'Vn_vMoGe45o', uploaded: '2026-12-06', duration: 'PT41M44S', btn: [77, 70] } },
  {
    id: 7,
    date: '2026-12-12',
    host: 'Мирослав Милков, Стоян Петков',
    question: 'Ами ако сме грешали за Бог?',
    final: 'Финалът на сезона + въпроси и отговори',
  },
];

function sofiaToday(now = new Date()) {
  return now.toLocaleDateString('sv-SE', { timeZone: 'Europe/Sofia' }); // YYYY-MM-DD
}

// Следващият епизод е първият, чиято дата е днес или по-късно (по софийско време).
function nextEpisode(now = new Date()) {
  const today = sofiaToday(now);
  return EPISODES.find((e) => e.date >= today) || null;
}

function findEpisode(id) {
  return EPISODES.find((e) => e.id === Number(id)) || null;
}

module.exports = { SEASON, EPISODES, nextEpisode, findEpisode, sofiaToday };
