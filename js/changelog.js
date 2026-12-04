// "What's new" - shown in Profile → What's new, grouped by date, newest first.
// HOW TO UPDATE (developers): when a change that users can notice is shipped, add it to the entry for that day
// (create the entry at the TOP if there is none), in both languages, then bump VERSION in sw.js as usual.
//   new   = "New features"            (something users can do now that they couldn't before)
//   fixes = "Minor changes & fixes"   (tweaks, wording, layout, bug fixes)
// Users read this, so write for them: what changed for them, in plain words.
// Do NOT mention moderator-only tools, hidden switches or flags, badge names/conditions (they are a surprise),
// backend/Sheet/Drive details, or internal data migrations.
window.CHANGELOG = [
  { date: '2026-12-04',
    en: {
      new: [
        'Profile picture: after choosing a photo, move and zoom it to pick the part that goes in the circle',
      ],
      fixes: [
        'Establishment photos are saved in higher resolution',
        'Forms show the same clear message under a field that needs fixing on every phone and computer, and Save takes you straight to the first such field',
      ],
    },
    ru: {
      new: [
        'Аватар: после выбора фото его можно сдвинуть и увеличить, чтобы выбрать, что попадёт в круг',
      ],
      fixes: [
        'Фото заведений сохраняются в более высоком качестве',
        'Формы на любом телефоне и компьютере показывают одинаковую понятную подсказку под полем, которое нужно исправить, а «Сохранить» сразу переводит к первому такому полю',
      ],
    },
  },
  { date: '2026-12-02',
    en: {
      new: [
        'The Wall: the newest dish and establishment reviews in one feed, plus a hello when someone new joins Kotletka',
        'Establishments can have a short description and up to 3 photos - swipe to see them all. Anyone can add a photo while there are fewer than 3',
        'On the Wall, an establishment review without its own photo shows the establishment’s photos',
        '📍 Want to visit: save an establishment from its page or from a friend’s review. It shares one list with “Want to try” in your profile',
        'What’s new (this page) and About the author, in your profile',
      ],
      fixes: [
        'The Wall comes first in the Top tab; “Latest reviews” is now called “The Wall”',
        'When you add a dish together with your review, the photo is saved once: your review shows the dish photo',
        'The review form shows a clear “Photo (optional)” field',
        'Tap the friendly message at the top to close it',
        'The language is switched only with the EN/RU button at the top of the screen (no longer in your profile)',
        'Profile has a new order: theme, What’s new and About the author come right after your name, then your lists, badges, places and reviews',
        'Shorter profiles: “Want to try & visit” shows the 5 newest, added places the 3 newest, badges two rows - tap “Show more” for the rest',
        'On a PC, times are entered in 24-hour format (no AM/PM): type 9, 930 or 21:00',
      ],
    },
    ru: {
      new: [
        'Стена: новые отзывы о блюдах и заведениях в одной ленте, а ещё приветствие, когда в Котлетку приходит новый человек',
        'У заведения может быть краткое описание и до 3 фото - листайте, чтобы посмотреть все. Добавить фото может любой, пока их меньше 3',
        'На Стене отзыв о заведении без своего фото показывает фото заведения',
        '📍 Хочу посетить: сохраните заведение с его страницы или из отзыва друга. Оно попадёт в тот же список, что и «Хочу попробовать», в профиле',
        'Раздел «Что нового» (эта страница) и «Об авторе» в профиле',
      ],
      fixes: [
        'Стена теперь первая во вкладке «Топ»; «Новые отзывы» теперь называются «Стена»',
        'Если добавить блюдо вместе с отзывом, фото сохраняется один раз: в отзыве показывается фото блюда',
        'В форме отзыва появилось понятное поле «Фото (необязательно)»',
        'Дружеское сообщение вверху теперь закрывается касанием',
        'Язык переключается только кнопкой EN/RU вверху экрана (в профиле его больше нет)',
        'Новый порядок в профиле: тема, «Что нового» и «Об авторе» сразу под именем, затем списки, значки, места и отзывы',
        'Профили стали короче: в «Хочу попробовать и посетить» 5 последних, в добавленных местах 3 последних, значки в два ряда - остальное по кнопке «Показать ещё»',
        'На ПК время теперь вводится в 24-часовом формате (без AM/PM): например 9, 930 или 21:00',
      ],
    },
  },
  { date: '2026-12-01',
    en: {
      new: [
        'Mark a dish as “Part of the business lunch” and keep its real category; a “Business lunch” filter appears in dish lists',
        'Write your review right in the “Add dish” form',
        'Sort establishments by rating or by the number of reviews',
        'Profiles show 🤡 received and the establishments the person added',
        'EN/RU language switch in the header',
      ],
      fixes: [
        'Ratings are now 1–10',
        '“Business lunch” is no longer a dish category (use the mark instead)',
        'After choosing a dish category, the subcategory list opens by itself',
        'Removed the “Open now” filter (establishments still show Open / Closed)',
        'Reviews show when they were edited',
        'Map pins are easier to tap',
        'Lists keep their scroll position when you come back',
        'Photos that are already small keep their quality',
        'The feed shows the dish photo on reviews without their own photo',
      ],
    },
    ru: {
      new: [
        'Блюдо можно отметить «Входит в бизнес-ланч», сохранив его настоящую категорию; в списках блюд появился фильтр «Бизнес-ланч»',
        'Отзыв можно написать прямо в форме «Добавить блюдо»',
        'Сортировка заведений по рейтингу или по числу отзывов',
        'В профилях видно полученные 🤡 и добавленные человеком заведения',
        'Переключатель языка EN/RU в шапке',
      ],
      fixes: [
        'Оценки теперь от 1 до 10',
        '«Бизнес-ланч» больше не категория блюд (вместо неё - отметка)',
        'После выбора категории блюда список подкатегорий открывается сам',
        'Убран фильтр «Открыто сейчас» (заведения по-прежнему показывают Открыто / Закрыто)',
        'В отзывах видно, когда их изменили',
        'По меткам на карте легче попасть пальцем',
        'Списки помнят, где вы остановились, когда вы возвращаетесь',
        'Лёгкие фото сохраняются без потери качества',
        'В ленте у отзывов без своего фото показывается фото блюда',
      ],
    },
  },
  { date: '2026-11-27',
    en: {
      new: [
        'You can put both ❤️ and 🤡 on the same review',
        'New logo',
      ],
      fixes: [
        'Editing an establishment or dish no longer pops up the keyboard',
        'Establishment name and address are limited to 30 characters',
        'A hint in the dish description: describe the dish, the review goes below',
        'Friendly messages appear at most once an hour',
        'The refresh button in the header looks like a button',
      ],
    },
    ru: {
      new: [
        'На один отзыв можно поставить и ❤️, и 🤡',
        'Новый логотип',
      ],
      fixes: [
        'При редактировании заведения или блюда больше не выскакивает клавиатура',
        'Название и адрес заведения - не длиннее 30 символов',
        'Подсказка в описании блюда: здесь описание, а отзыв - ниже',
        'Дружеские сообщения появляются не чаще раза в час',
        'Кнопка обновления в шапке теперь выглядит как кнопка',
      ],
    },
  },
  { date: '2026-11-26',
    en: {
      new: [
        'Rate and review establishments themselves, not only their dishes',
        'Promotions on the establishment page - anyone can keep them up to date',
        'Dark theme (Profile → Theme)',
        'Authors can edit their establishments and dishes, including the location on the map and opening hours',
        'The address is filled in from the map point',
        'Sort dishes by rating or by the number of reviews',
        'You stay signed in for weeks instead of an hour',
      ],
      fixes: [
        '“Places” are now “Establishments”',
        'Forms close only with ✕, so a stray tap doesn’t lose what you typed',
        'Reviews keep line breaks',
        'Prices are easier to see',
        'Reactions, “Want to try” and deleting a review happen instantly',
        'The map shows establishments right away on start',
      ],
    },
    ru: {
      new: [
        'Можно оценить само заведение, а не только его блюда',
        'Акции на странице заведения - обновить их может любой',
        'Тёмная тема (Профиль → Тема)',
        'Авторы могут редактировать свои заведения и блюда, включая место на карте и часы работы',
        'Адрес подставляется по точке на карте',
        'Сортировка блюд по рейтингу или по числу отзывов',
        'Вход сохраняется на недели, а не на час',
      ],
      fixes: [
        '«Места» теперь называются «Заведения»',
        'Формы закрываются только крестиком, чтобы случайное касание не стёрло написанное',
        'В отзывах сохраняются переносы строк',
        'Цены стало лучше видно',
        'Реакции, «Хочу попробовать» и удаление отзыва срабатывают мгновенно',
        'Карта сразу показывает заведения при запуске',
      ],
    },
  },
  { date: '2026-11-25',
    en: {
      new: [],
      fixes: [
        'Easier Google sign-in on phones',
        'Badges show correctly on PC',
        'Updated app logo',
      ],
    },
    ru: {
      new: [],
      fixes: [
        'Вход через Google на телефонах стал надёжнее',
        'Значки теперь корректно отображаются на ПК',
        'Обновлён логотип приложения',
      ],
    },
  },
  { date: '2026-11-24',
    en: {
      new: [
        'Kotletka is open: a map of Krasnoyarsk establishments, dishes rated 1–10 with comments and photos, Top dishes',
        'Business lunch info for establishments',
        'Profiles with badges - some of them are a surprise',
        'Friendly messages when you open the app',
      ],
      fixes: [
        'Photos are shrunk before upload, so they load fast',
      ],
    },
    ru: {
      new: [
        'Котлетка открылась: карта заведений Красноярска, оценки блюд от 1 до 10 с комментариями и фото, Топ блюд',
        'Информация о бизнес-ланчах в заведениях',
        'Профили со значками - некоторые из них сюрприз',
        'Дружеские сообщения при открытии приложения',
      ],
      fixes: [
        'Фото сжимаются перед загрузкой, поэтому быстро открываются',
      ],
    },
  },
];

// "About the author" page (Profile → About the author). Edit freely; each string is a paragraph.
window.ABOUT = {
  en: [
    'Thanks for using Kotletka, I hope you like it!',
    'If you have an idea or found a bug, please tell me about it.',
    'I wish you to find new tastes and try a lot of new gread dishes!',
    'Bon appetit! 🍽',
  ],
  ru: [
    'Спасибо, что пользуетесь Котлеткой, надеюсь, она вам нравится!',
    'Если у вас есть идея или вы нашли ошибку, пожалуйста, расскажите мне.',
    'Желаю найти новые вкусы и попробовать много новых классных блюд!',
    'Бон аппеит! 🍽',
  ],
};
