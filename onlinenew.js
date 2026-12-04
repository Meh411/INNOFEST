/**
 * Модуль мониторинга новостей и Telegram для Smart City Кызылорда
 * Читает XML напрямую (без ограничения в 10 постов) + поддерживает региональные СМИ Кызылорды
 */

const buildHost = (parts, path) => 'https://' + parts.join('.') + '/' + path.join('/');

const TG_DETECTOR_CONFIG = {
  // 1. Токен вашего Telegram-бота от @BotFather (если используете свой Telegram-канал)
  botToken: '',

  // 2. Региональные СМИ Кызылорды + крупные казахстанские ленты
  rssFeeds: [
     {
      name: 'Кызылординские вести',
      url: buildHost(['news', 'google', 'com'], ['rss', 'search?q=site:kzvesti.kz&hl=ru&gl=KZ&ceid=KZ:ru']),
      isLocalRegion: true
    },
    {
      name: 'Kyzylorda-news.kz',
      url: buildHost(['news', 'google', 'com'], ['rss', 'search?q=site:kyzylorda-news.kz&hl=ru&gl=KZ&ceid=KZ:ru']),
      isLocalRegion: true
    },
    {
      name: 'Сыр бойы (Қызылорда)',
      url: buildHost(['news', 'google', 'com'], ['rss', 'search?q=site:syrboyi.kz&hl=kk&gl=KZ&ceid=KZ:kk']),
      isLocalRegion: true
    },
    {
      name: 'Новости Кызылорды (Агрегатор)',
      url: buildHost(['news', 'google', 'com'], ['rss', 'search?q=' + encodeURIComponent('Кызылорда ЖКХ OR авария OR проблема OR ремонт') + '&hl=ru&gl=KZ&ceid=KZ:ru']),
      isLocalRegion: true
    },

    // --- Республиканские СМИ ---
    {
      name: 'Tengrinews',
      url: buildHost(['tengrinews', 'kz'], ['news.rss'])
    },
  { 
    name: '24.kz (KAZ)', 
    url: buildHost(['24', 'kz'], ['kz', 'zha-aly-tar?format=feed&type=rss']) 
  },

    {
      name: 'Nur.kz',
      url: buildHost(['www', 'nur', 'kz'], ['rss', 'all.rss'])
    },
  { 
    name: 'Хабар (KAZ)', 
    url: buildHost(['khabar', 'kz'], ['kk', 'news?format=feed&type=rss']) 
  },

      { 
    name: 'Хабар (Khabar.kz)', 
    url: buildHost(['khabar', 'kz'], ['ru', 'news?format=feed&type=rss']) 
  },
  { 
    name: 'Время (Time.kz)', 
    url: buildHost(['time', 'kz'], ['rss']) // без .xml
  },
  { 
    name: 'Sadaq.kz (Новости РК)', 
    url: buildHost(['sadaq', 'kz'], ['ru', 'rss', 'latest-posts']) 
  },
  { 
    name: 'The Astana Times', 
    url: buildHost(['astanatimes', 'com'], ['feed', 'atom']) 
  },
  ],

  pollInterval: 60000,

  cityPattern: /(?:кызыл|қызыл)[\s-]*орд|акмешит|ақмешіт|мерей|мкр\.?\s*арай|шугыла|шұғыла|тасбогет|тасбөгет|титов|белк[её]л|кби|спмк|наурыз|жаппасбай|г?агарин/iu,
  excludedRegionPattern: /аральск|арал(?:ьск)?(?=$|[\s,.:;!?])|казалинск|қазалы|кармакш|қармақшы|жалагаш|жалағаш|теренозек|тереңөзек|шиели|шиелі|жанакорган|жаңақорған|байконур|байқоңыр|сырдарьинск|сырдаринск/iu,
  excludedTopicPattern: /спорт|футбол|хоккей|матч|чемпион|турнир|концерт|театр|фестивал|выставк|культур|поздрав|юбилей|праздник|награжден|әнші|мәдениет|құттықтау/iu,
  incidentPattern: /жкх|коммунал|авари|чп\b|чрезвычайн|жалоб|проблем|не работает|не горит|отключ|прорыв|пожар|дтп|дорог|ям[аыуе]|люк|мусор|свалк|вод[аыуе]|водопровод|тепл|отоплен|свет|электр|фонар|транспорт|автобус|остановк|канализац|затоп|подтоп|голол[её]д|обрыв|провод|светофор|тротуар|уборк|вывоз|ағын су|су құбыры|жол|қоқыс|жарық|жылу|өрт|апат|шағым|автобус|кәріз/iu,

  districtsMap: [
    { name: 'мкр. Акмешит', triggers: ['акмешит', 'ақмешіт'] },
    { name: 'мкр. Мерей', triggers: ['мерей'] },
    { name: 'мкр. Арай', triggers: ['арай'] },
    { name: 'мкр. Шугыла', triggers: ['шугыла', 'шұғыла'] },
    { name: 'Центр (ул. Абая / пр. Назарбаева)', triggers: ['абая', 'назарбаев', 'желтоксан', 'жахаева', 'центр', 'орталық', 'байтурсынова'] },
    { name: 'пос. Тасбогет', triggers: ['тасбогет', 'тасбөгет'] },
    { name: 'р-н Титова', triggers: ['титов'] },
    { name: 'г. Кызылорда', triggers: ['кызылорд', 'қызылорд'] },
    { name: 'г. Кызылорда', triggers: ['белкел', 'белкөл', 'кби', 'спмк', 'наурыз', 'жаппасбай', 'гагарин'] }
  ]
};

class TelegramIncidentDetector {
  constructor(config, onIncidentFound) {
    this.config = config;
    this.onIncidentFound = onIncidentFound;
    let addedCount = 0;
    try {
      const saved = JSON.parse(localStorage.getItem('sc_kzo_seen_tg_posts') || '[]');
      this.seenPosts = new Set(Array.isArray(saved) ? saved : []);
    } catch {
      this.seenPosts = new Set();
    }
    this.timer = null;
    this.checkPromise = null;
    this.historyVersion = 0;
    window.activeTgDetector = this;
  }

  detectDistrict(text) {
    const lower = text.toLowerCase();
    for (const district of this.config.districtsMap) {
      if (district.triggers.some(word => lower.includes(word))) {
        return district.name;
      }
    }
    return 'г. Кызылорда (район не указан)';
  }

isRelevant(text, feed = {}) {
  // 1. Отсекаем только явный спорт и концерты
  if (this.config.excludedTopicPattern.test(text)) {
    return false;
  }

  // 2. Если лента уже региональная (Кызылординские вести, Сыр бойы, Агрегатор),
  // не требуем обязательного повторения слова "Кызылорда" в заголовке
  if (feed.isLocalRegion) {
    return this.config.incidentPattern.test(text) || this.config.cityPattern.test(text);
  }

  // 3. Для республиканских СМИ (Tengrinews, Nur.kz и т.д.) оставляем проверку на город
  return this.config.cityPattern.test(text) && this.config.incidentPattern.test(text);
}


  isWithinPeriod(timestamp, period, now = new Date()) {
    const publishedAt = new Date(timestamp);
    if (Number.isNaN(publishedAt.getTime())) return false;

    const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    if (period === 'week') {
      start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
    } else if (period === 'month') {
      start.setDate(1);
    } else if (period === 'year') {
      start.setMonth(0, 1);
    } else if (period === 'fiveYears') {
      start.setFullYear(start.getFullYear() - 5);
    }
    return publishedAt >= start;
  }

  async fetchWithTimeout(url, timeoutMs = 7000) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      return await fetch(url, { signal: controller.signal });
    } finally {
      clearTimeout(timer);
    }
  }

  // Пробует несколько независимых прокси, прежде чем переключиться на rss2json.
  async fetchRawXmlItems(feedUrl) {
    const proxies = [
      u => 'https://workers.dev' + encodeURIComponent(u)
    ];


    for (const buildProxy of proxies) {
      try {
        const res = await this.fetchWithTimeout(buildProxy(feedUrl));
        if (!res.ok) continue;
        const xmlText = await res.text();
        if (!xmlText || !xmlText.includes('<')) continue;

        const doc = new DOMParser().parseFromString(xmlText, 'text/xml');
        if (doc.querySelector('parsererror')) continue;

        const rawNodes = [...doc.querySelectorAll('item, entry')];
        if (!rawNodes.length) continue;

        return rawNodes.map(node => {
          const getTag = sel => node.querySelector(sel)?.textContent?.trim() || '';
          const linkNode = node.querySelector('link');
          const link = linkNode?.getAttribute('href') || linkNode?.textContent?.trim() || '';
          return {
            guid: getTag('guid') || getTag('id') || link,
            link,
            title: getTag('title'),
            description: getTag('description') || getTag('summary') || getTag('content'),
            pubDate: getTag('pubDate') || getTag('published') || getTag('updated')
          };
        });
      } catch (e) {
        // Пробуем следующий прокси
      }
    }
    return null;
  }

  // Запасной вариант через rss2json (если XML-прокси недоступны)
  async fetchRss2JsonItems(feedUrl) {
    const apiBase = buildHost(['api', 'rss2json', 'com'], ['v1', 'api.json']);
    const endpoint = new URL(apiBase);
    endpoint.searchParams.set('rss_url', feedUrl);
    const res = await this.fetchWithTimeout(endpoint.toString());
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    if (data.status !== 'ok' || !Array.isArray(data.items)) {
      throw new Error('Некорректный ответ RSS');
    }
    return data.items;
  }

  // Источник 1: Прямой Telegram Bot API
  async fetchFromTelegramBot(period, limit) {
    if (!this.config.botToken) return { success: false, addedCount: 0 };

    const historyVersion = this.historyVersion;
    let addedCount = 0;
    try {
      const apiBase = buildHost(['api', 'telegram', 'org'], ['bot' + this.config.botToken, 'getUpdates']);
      const res = await this.fetchWithTimeout(apiBase);
      if (!res.ok) throw new Error('HTTP ' + res.status);

      const data = await res.json();
      if (historyVersion !== this.historyVersion) return { success: true, addedCount };
      if (!data.ok || !Array.isArray(data.result)) return { success: false, addedCount: 0 };

      for (const update of data.result) {
        if (historyVersion !== this.historyVersion) break;
        if (addedCount >= limit) break;
        const msg = update.channel_post || update.message;
        if (!msg) continue;

        const text = (msg.text || msg.caption || '').trim();
        if (!text) continue;

        const postId = 'tg_' + msg.chat.id + '_' + msg.message_id;
        if (this.seenPosts.has(postId)) continue;

        const time = new Date(msg.date * 1000).toISOString();
        if (!this.isWithinPeriod(time, period)) continue;

        if (this.isRelevant(text)) {
          this.markAsSeen(postId);
          const chatTitle = msg.chat.username ? '@' + msg.chat.username : (msg.chat.title || 'Telegram');
          const link = msg.chat.username ? buildHost(['t', 'me'], [msg.chat.username, String(msg.message_id)]) : '';

          await this.onIncidentFound({
            id: postId,
            source: chatTitle,
            link: link,
            district: this.detectDistrict(text),
            time: time,
            text: text
          });
          addedCount++;
        }
      }
      return { success: true, addedCount };
    } catch (err) {
      console.warn('[TG-Detector] Ошибка Telegram Bot API:', err.message);
      return { success: false, addedCount };
    }
  }

  // Источник 2: Официальные и региональные новостные ленты
  async fetchFromRssFeed(feed, period, limit) {
    const historyVersion = this.historyVersion;
    let addedCount = 0;
    try {
      let items = await this.fetchRawXmlItems(feed.url);
      if (!items) {
        items = await this.fetchRss2JsonItems(feed.url);
      }
      if (historyVersion !== this.historyVersion) return { success: true, addedCount };

      let skippedSeen = 0;
      let skippedDate = 0;

      for (const item of items) {
        if (historyVersion !== this.historyVersion) break;
        if (addedCount >= limit) break;
        const postId = item.guid || item.link;
        if (!postId || this.seenPosts.has(postId)) {
          skippedSeen++;
          continue;
        }

        const parsedDate = item.pubDate ? new Date(item.pubDate) : null;
        if (!parsedDate || Number.isNaN(parsedDate.getTime())) {
          skippedDate++;
          continue;
        }
        const time = parsedDate.toISOString();

        if (!this.isWithinPeriod(time, period)) {
          skippedDate++;
          continue;
        }

        const tmp = document.createElement('div');
        tmp.innerHTML = (item.title || '') + '. ' + (item.description || '');
        const text = tmp.textContent.replace(/\s+/g, ' ').trim();

        if (this.isRelevant(text, feed)) {
          this.markAsSeen(postId);
          addedCount++;
          await this.onIncidentFound({
            id: postId,
            source: feed.name,
            link: item.link || '',
            district: this.detectDistrict(text),
            time: time,
            text: text
          });
        }
      }

      console.log(`[TG-Detector] ${feed.name}: всего в ленте — ${items.length}, добавлено — ${addedCount} (дублей: ${skippedSeen}, вне периода: ${skippedDate})`);
      return { success: true, addedCount };
    } catch (err) {
      console.warn('[TG-Detector] Ошибка ленты ' + feed.name + ':', err.message);
      return { success: false, addedCount };
    }
  }

  markAsSeen(postId) {
    this.seenPosts.add(postId);
    const arr = Array.from(this.seenPosts).slice(-1000);
    localStorage.setItem('sc_kzo_seen_tg_posts', JSON.stringify(arr));
  }

  resetHistory() {
    this.historyVersion++;
    this.seenPosts.clear();
    localStorage.removeItem('sc_kzo_seen_tg_posts');
    console.log('[TG-Detector] История просмотренных новостей полностью очищена.');
  }

  start(periodProvider = () => 'today') {
    this.checkAll(periodProvider());
    this.timer = setInterval(() => this.checkAll(periodProvider()), this.config.pollInterval);
  }

  stop() {
    if (this.timer) clearInterval(this.timer);
  }

  async checkAll(period = 'today', limit = 5) {
    if (this.checkPromise) return this.checkPromise;
    const safeLimit = Math.max(1, Math.min(50, Math.floor(Number(limit) || 5)));
    const historyVersion = this.historyVersion;
    this.checkPromise = (async () => {
      let successfulChannels = 0;
      let addedCount = 0;
      const totalChannels = this.config.rssFeeds.length + (this.config.botToken ? 1 : 0);

      if (this.config.botToken && addedCount < safeLimit) {
        const telegramResult = await this.fetchFromTelegramBot(period, safeLimit - addedCount);
        if (telegramResult.success) successfulChannels++;
        addedCount += telegramResult.addedCount;
      }

      for (const feed of this.config.rssFeeds) {
        if (historyVersion !== this.historyVersion) break;
        if (addedCount >= safeLimit) break;
        const result = await this.fetchFromRssFeed(feed, period, safeLimit - addedCount);
        if (result.success) successfulChannels++;
        addedCount += result.addedCount;
      }
      return { successfulChannels, totalChannels, addedCount, limit: safeLimit };
    })();
    try {
      return await this.checkPromise;
    } finally {
      this.checkPromise = null;
    }
  }
}

window.TelegramIncidentDetector = TelegramIncidentDetector;
window.TG_DETECTOR_CONFIG = TG_DETECTOR_CONFIG;