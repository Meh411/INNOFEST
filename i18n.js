(() => {
  const translations = {
    'Smart City Кызылорда — AI-Диспетчер обращений 109': 'Smart City Қызылорда — 109 өтініштерін AI арқылы сұрыптау',
    'Smart City Кызылорда · AI-сортировщик обращений': 'Smart City Қызылорда · Өтініштерді AI арқылы сұрыптау',
    'Локальный режим': 'Жергілікті режим',
    'Онлайн': 'Желіде',
    '💬 Чат с ИИ': '💬 AI чат',
    '⚙ Настройки ИИ': '⚙ AI баптаулары',
    'Чат с ИИ': 'AI чат',
    'Настройки ИИ': 'AI баптаулары',
    'Сменить тему': 'Тақырыпты өзгерту',
    'Удалить': 'Жою',
    'Удалить новость': 'Жаңалықты жою',
    'Новое обращение': 'Жаңа өтініш',
    'Район / микрорайон / населённый пункт': 'Аудан / шағын аудан / елді мекен',
    'мкр. Акмешит': 'Ақмешіт шағын ауданы',
    'мкр. Мерей': 'Мерей шағын ауданы',
    'мкр. Арай': 'Арай шағын ауданы',
    'мкр. Шугыла': 'Шұғыла шағын ауданы',
    'Центр (ул. Абая / пр. Назарбаева)': 'Орталық (Абай көшесі / Назарбаев даңғылы)',
    'пос. Тасбогет': 'Тасбөгет кенті',
    'р-н Титова': 'Титов ауданы',
    'пос. Теренозек (Сырдарьинский р-н)': 'Тереңөзек кенті (Сырдария ауданы)',
    'пос. Шиели': 'Шиелі кенті',
    'Время обращения': 'Өтініш уақыты',
    'Описание проблемы / жалоба': 'Мәселенің сипаттамасы / шағым',
    'Опишите проблему': 'Мәселені сипаттаңыз',
    'Добавить обращение': 'Өтінішті қосу',
    'Примеры обращений': 'Өтініш үлгілері',
    'Что самое критичное?': 'Ең шұғыл мәселе қандай?',
    'Проблемный район': 'Мәселесі көп аудан',
    'Загрузка служб': 'Қызметтердің жүктемесі',
    'ИИ:': 'AI:',
    'Справка': 'Анықтама',
    'Лампочка': 'Шам',
    'Мусор': 'Қоқыс',
    'Открытый люк': 'Ашық құдық',
    'Прорыв трубы': 'Құбыр жарылды',
    'Сбросить демо': 'Демо деректерін қалпына келтіру',
    'Новости': 'Жаңалықтар',
    'Не проверено': 'Тексерілмеген',
    'Период': 'Кезең',
    'Период новостей': 'Жаңалықтар кезеңі',
    'Сегодня': 'Бүгін',
    'Эта неделя': 'Осы апта',
    'Этот месяц': 'Осы ай',
    'Этот год': 'Осы жыл',
      'Последние 5 лет': 'Соңғы 5 жыл',
    'Проверить': 'Тексеру',
    'Количество': 'Саны',
    'Удалить все': 'Барлығын жою',
    'Нет новостей': 'Жаңалықтар жоқ',
    'Нет новостей за сегодня': 'Бүгінгі жаңалықтар жоқ',
    'Нет новостей за неделю': 'Осы аптада жаңалықтар жоқ',
    'Нет новостей за месяц': 'Осы айда жаңалықтар жоқ',
    'Нет новостей за год': 'Осы жылы жаңалықтар жоқ',
    'Нет новостей за последние 5 лет': 'Соңғы 5 жылда жаңалықтар жоқ',
    'Поиск обращений': 'Өтініштерді іздеу',
    'Заявки: 0': 'Өтініштер: 0',
    '0. Мелочь': '0. Ұсақ мәселе',
    '1. Лёгкая': '1. Жеңіл',
    '2. Средняя': '2. Орташа',
    '3. Тяжёлая': '3. Ауыр',
    '4. Большая': '4. Ірі мәселе',
    'Настройка ИИ-модели (BYOK)': 'AI моделін баптау (BYOK)',
    'Провайдер / режим': 'Провайдер / режим',
    'Модель': 'Модель',
    'Например: gemini-2.5-flash': 'Мысалы: gemini-2.5-flash',
    'API-ключ': 'API кілті',
    'Вставьте ключ (AIza... / gsk_... / sk-or-...)': 'Кілтті енгізіңіз (AIza... / gsk_... / sk-or-...)',
    'Ключ хранится в браузере. При сбое включается локальный режим.': 'Кілт браузерде сақталады. Қате болса, жергілікті режим қосылады.',
    'Очистить ключ': 'Кілтті тазалау',
    'Сохранить': 'Сақтау',
    'Очистить': 'Тазалау',
    'Что сейчас самое критичное?': 'Қазір ең шұғыл мәселе қандай?',
    'Какой район самый проблемный и почему?': 'Қай ауданда мәселе көп және неге?',
    'Какие службы сейчас больше всего загружены?': 'Қазір қай қызметтердің жүктемесі көп?',
    'Что самое критичное?': 'Ең шұғыл мәселе қандай?',
    'Проблемный район': 'Мәселесі көп аудан',
    'Загрузка служб': 'Қызметтердің жүктемесі',
    'Сообщение...': 'Хабарлама...',
    'Отправить': 'Жіберу',
    'Нет обращений в этой категории': 'Бұл санатта өтініш жоқ',
    'Подробнее': 'Толығырақ',
    'Открыть публикацию': 'Жарияланымды ашу',
    'ИИ анализирует публикацию...': 'AI жарияланымды талдап жатыр...',
    'Обращение удалено': 'Өтініш жойылды',
    'Демо-обращения восстановлены': 'Демо өтініштері қалпына келтірілді',
    'Ключ очищен': 'Кілт тазартылды',
    'Настройки ИИ сохранены': 'AI баптаулары сақталды',
    'Чат не меняет обращения.': 'Чат өтініштерді өзгертпейді.',
    'ИИ думает...': 'AI жауап дайындап жатыр...',
    'Анализ...': 'Талдау...',
    'Проверяю...': 'Тексеріліп жатыр...',
    'Проверка...': 'Тексеру...',
    'Нет связи': 'Байланыс жоқ',
    'Ошибка': 'Қате',
    'Список очищен': 'Тізім тазартылды',
    'Удалить все новости из списка?': 'Тізімдегі барлық жаңалық жойылсын ба?',
    'Обращение удалено': 'Өтініш жойылды'
  };

  const dynamicTranslations = [
    [/^Заявки: (\d+)$/, 'Өтініштер: $1'],
    [/^Анализ: (\d+)$/, 'Талдау: $1'],
    [/^Новых: (\d+) из (\d+)$/, 'Жаңа: $1 / $2'],
    [/^API недоступен — сработал резервный ИИ: (\d+)\. Мелочь$/, 'API қолжетімсіз — қосалқы AI іске қосылды: $1. Ұсақ мәселе'],
    [/^API недоступен — сработал резервный ИИ: (\d+)\. Лёгкая$/, 'API қолжетімсіз — қосалқы AI іске қосылды: $1. Жеңіл'],
    [/^API недоступен — сработал резервный ИИ: (\d+)\. Средняя$/, 'API қолжетімсіз — қосалқы AI іске қосылды: $1. Орташа'],
    [/^API недоступен — сработал резервный ИИ: (\d+)\. Тяжёлая$/, 'API қолжетімсіз — қосалқы AI іске қосылды: $1. Ауыр'],
    [/^API недоступен — сработал резервный ИИ: (\d+)\. Большая проблема$/, 'API қолжетімсіз — қосалқы AI іске қосылды: $1. Үлкен мәселе'],
    [/^Распределено в категорию: (\d+)\. Мелочь$/, 'Санатқа бөлінді: $1. Ұсақ мәселе'],
    [/^Распределено в категорию: (\d+)\. Лёгкая$/, 'Санатқа бөлінді: $1. Жеңіл'],
    [/^Распределено в категорию: (\d+)\. Средняя$/, 'Санатқа бөлінді: $1. Орташа'],
    [/^Распределено в категорию: (\d+)\. Тяжёлая$/, 'Санатқа бөлінді: $1. Ауыр'],
    [/^Распределено в категорию: (\d+)\. Большая проблема$/, 'Санатқа бөлінді: $1. Үлкен мәселе'],
    [/^Уровень (\d+):\s*/, 'Деңгей $1: '],
    [/^Уровень (\d+)$/, 'Деңгей $1'],
    [/^Служба: /, 'Қызмет: '],
    [/^API недоступен — сработал резервный ИИ: /, 'API қолжетімсіз — қосалқы AI іске қосылды: '],
    [/^Распределено в категорию: /, 'Санатқа бөлінді: ']
  ];

  const languageKey = 'smartcity_language';
  const originalText = new WeakMap();
  const translatedText = new WeakMap();
  const originalAttributes = new WeakMap();
  const translatedAttributes = new WeakMap();
  const translatableAttributes = ['placeholder', 'title', 'aria-label'];
  let language = localStorage.getItem(languageKey) || 'kk';

  function translateValue(value) {
    if (language !== 'kk') return value;
    if (Object.prototype.hasOwnProperty.call(translations, value)) return translations[value];
    for (const [pattern, replacement] of dynamicTranslations) {
      if (pattern.test(value)) return value.replace(pattern, replacement);
    }
    return value;
  }

  function translateNode(node) {
    const current = node.data;
    const previousTranslation = translatedText.get(node);
    const original = originalText.get(node);
    const source = original !== undefined && current === previousTranslation ? original : current;
    originalText.set(node, source);

    const whitespace = source.match(/^\s*|\s*$/g) || ['', ''];
    const leading = whitespace[0];
    const trailing = whitespace[1];
    const content = source.slice(leading.length, source.length - trailing.length || undefined);
    const result = leading + translateValue(content) + trailing;
    if (result !== current) node.data = result;
    translatedText.set(node, result);
  }

  function translateAttributes(element) {
    let originals = originalAttributes.get(element);
    let previousTranslations = translatedAttributes.get(element);
    if (!originals) {
      originals = new Map();
      originalAttributes.set(element, originals);
    }
    if (!previousTranslations) {
      previousTranslations = new Map();
      translatedAttributes.set(element, previousTranslations);
    }

    for (const name of translatableAttributes) {
      if (!element.hasAttribute(name)) continue;
      const current = element.getAttribute(name);
      const source = originals.has(name) && previousTranslations.get(name) === current
        ? originals.get(name)
        : current;
      originals.set(name, source);
      const result = translateValue(source);
      if (result !== current) element.setAttribute(name, result);
      previousTranslations.set(name, result);
    }
  }

  function translateTree(root = document.body) {
    if (root.nodeType === Node.ELEMENT_NODE) translateAttributes(root);
    root.querySelectorAll?.('*').forEach(translateAttributes);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) translateNode(node);
    document.documentElement.lang = language;
  }

  function setLanguage(nextLanguage) {
    language = nextLanguage === 'ru' ? 'ru' : 'kk';
    localStorage.setItem(languageKey, language);
    document.title = translateValue('Smart City Кызылорда — AI-Диспетчер обращений 109');
    translateTree();
    const button = document.getElementById('btnLang');
    if (button) {
      button.textContent = language === 'kk' ? 'РУС' : 'ҚАЗ';
      button.title = language === 'kk' ? 'Орысшаға ауысу' : 'Қазақшаға ауысу';
      button.setAttribute('aria-label', button.title);
    }
  }

  const observer = new MutationObserver(records => {
    for (const record of records) {
      if (record.type === 'characterData') translateNode(record.target);
      if (record.type === 'attributes') translateAttributes(record.target);
      for (const node of record.addedNodes || []) {
        if (node.nodeType === Node.TEXT_NODE) translateNode(node);
        else if (node.nodeType === Node.ELEMENT_NODE) translateTree(node);
      }
    }
  });

  document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('btnLang');
    if (button) button.addEventListener('click', () => setLanguage(language === 'kk' ? 'ru' : 'kk'));
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: translatableAttributes,
      childList: true,
      characterData: true,
      subtree: true
    });
    setLanguage(language);
  }, { once: true });
})();
