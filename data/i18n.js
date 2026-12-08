export const languages = ["az", "ru"];

export const dict = {
  az: {
    nav: { catalog: "Kolleksiya", sale: "Endirim", visit: "Ünvan", call: "Zəng et" },
    hero: {
      badge: "Endirimlər −50%",
      title: ["Kişi", "kostyumları"],
      text: "Azərbaycan prospekti 73A, Bakı. Hər gün 10:00 – 21:00.",
      primary: "Kolleksiyaya bax",
      secondary: "Instagram-dan yaz",
    },
    services: [
      { title: "Stilistdən obraz seçimi", text: "Stilistimiz sizə uyğun kostyumu və obrazı birlikdə seçir." },
      { title: "Dərzi xidməti", text: "Kostyumunuz ölçünüzə görə mağazada düzəldilir." },
      { title: "Pulsuz parkinq", text: "Binanın arxasında özəl parkinq. Şlaqbaum zənglə açılır." },
    ],
    catalog: { title: "Kolleksiya", ask: "Modelləri soruş" },
    sale: { title: "Endirimdə", sizes: "Ölçülər", currency: "AZN", ask: "Soruş" },
    visit: {
      title: "Mağazaya gəlin",
      address: "Azərbaycan prospekti 73A, Bakı",
      hours: "Hər gün 10:00 – 21:00",
      parking: "Pulsuz parkinq binanın arxasındadır",
      map: "Xəritədə aç",
      call: "Zəng et",
    },
    footer: { tagline: "Kişi kostyumları, smoking və paltolar. Bakı.", visit: "Ünvan", contact: "Əlaqə", services: "Xidmətlər" },
    message: (name) => `Salam! "${name}" ilə maraqlanıram.`,
  },
  ru: {
    nav: { catalog: "Коллекция", sale: "Скидки", visit: "Адрес", call: "Позвонить" },
    hero: {
      badge: "Скидки −50%",
      title: ["Мужские", "костюмы"],
      text: "Проспект Азербайджан 73A, Баку. Ежедневно 10:00 – 21:00.",
      primary: "Смотреть коллекцию",
      secondary: "Написать в Instagram",
    },
    services: [
      { title: "Подбор образа со стилистом", text: "Наш стилист поможет подобрать костюм и образ." },
      { title: "Услуги портного", text: "Костюм подгоняется по вашей фигуре прямо в магазине." },
      { title: "Бесплатная парковка", text: "Частная парковка за зданием. Шлагбаум открывается по звонку." },
    ],
    catalog: { title: "Коллекция", ask: "Узнать о моделях" },
    sale: { title: "Со скидкой", sizes: "Размеры", currency: "AZN", ask: "Узнать" },
    visit: {
      title: "Приходите в магазин",
      address: "Проспект Азербайджан 73A, Баку",
      hours: "Ежедневно 10:00 – 21:00",
      parking: "Бесплатная парковка за зданием",
      map: "Открыть на карте",
      call: "Позвонить",
    },
    footer: { tagline: "Мужские костюмы, смокинги и пальто. Баку.", visit: "Адрес", contact: "Контакты", services: "Услуги" },
    message: (name) => `Здравствуйте! Меня интересует «${name}».`,
  },
};
