/*
 * Пошлая Молли — фан-портал
 * © 2026 bazove. Все права защищены.
 * Копирование, перепродажа и выдача кода сайта за свой без разрешения автора запрещены.
 */
(function () {
    // Не даём встраивать сайт во фрейм на чужих страницах
    try {
        if (window.top !== window.self) { window.top.location = window.self.location; }
    } catch (e) { /* чужой фрейм не разрешил — игнорируем */ }
    if (window.console && console.log) {
        console.log('%c© bazove', 'font-size:16px;font-weight:bold;color:#a855f7', '— фан-портал «Пошлая Молли». Код защищён авторским правом.');
    }
})();

// Альбомы группы «Пошлая Молли» со всеми твоими iframe-кодами
const albumsData = [
    {
        id: 1,
        title: "8 способов как бросить...",
        year: "2017",
        cover: "https://lastfm-img.freetls.fastly.net/i/u/300x300/0b3888fa01eda856648f485b40e9f8c4.jpg",
        tracks: [
            { 
                name: "Любимая песня твоей сестры", 
                iframe: `<iframe frameborder="0" allow="clipboard-write" style="border:none;width:614px;height:244px;" width="614" height="244" src="https://music.yandex.kz/iframe/album/25431818/track/41502787">Слушайте <a href="https://music.yandex.kz/album/25431818/track/41502787?utm_source=web&utm_medium=copy_link">Любимая песня твоей сестры</a> — <a href="https://music.yandex.kz/artist/4952161">Пошлая Молли</a> на Яндекс Музыке</iframe>` 
            },
            { 
                name: "Даже моя бэйби не знает", 
                iframe: `<iframe frameborder="0" allow="clipboard-write" style="border:none;width:614px;height:244px;" width="614" height="244" src="https://music.yandex.kz/iframe/album/25431818/track/41502788">Слушайте <a href="https://music.yandex.kz/album/25431818/track/41502788?utm_source=web&utm_medium=copy_link">Даже моя бэйби не знает</a> — <a href="https://music.yandex.kz/artist/4952161">Пошлая Молли</a> на Яндекс Музыке</iframe>` 
            },
            { 
                name: "Нон стоп", 
                iframe: `<iframe frameborder="0" allow="clipboard-write" style="border:none;width:614px;height:244px;" width="614" height="244" src="https://music.yandex.kz/iframe/album/25431818/track/41502789">Слушайте <a href="https://music.yandex.kz/album/25431818/track/41502789?utm_source=web&utm_medium=copy_link">Нон стоп</a> — <a href="https://music.yandex.kz/artist/4952161">Пошлая Молли</a> на Яндекс Музыке</iframe>` 
            },
            { 
                name: "Ханнамонтана", 
                iframe: `<iframe frameborder="0" allow="clipboard-write" style="border:none;width:614px;height:244px;" width="614" height="244" src="https://music.yandex.kz/iframe/album/25431818/track/41502790">Слушайте <a href="https://music.yandex.kz/album/25431818/track/41502790?utm_source=web&utm_medium=copy_link">Ханнамонтана</a> — <a href="https://music.yandex.kz/artist/4952161">Пошлая Молли</a> на Яндекс Музыке</iframe>` 
            },
            { 
                name: "Супермаркет", 
                iframe: `<iframe frameborder="0" allow="clipboard-write" style="border:none;width:614px;height:244px;" width="614" height="244" src="https://music.yandex.kz/iframe/album/25431818/track/41502791">Слушайте <a href="https://music.yandex.kz/album/25431818/track/41502791?utm_source=web&utm_medium=copy_link">Супермаркет</a> — <a href="https://music.yandex.kz/artist/4952161">Пошлая Молли</a> на Яндекс Музыке</iframe>` 
            },
            { 
                name: "Паки пуси", 
                iframe: `<iframe frameborder="0" allow="clipboard-write" style="border:none;width:614px;height:244px;" width="614" height="244" src="https://music.yandex.kz/iframe/album/25431818/track/41502792">Слушайте <a href="https://music.yandex.kz/album/25431818/track/41502792?utm_source=web&utm_medium=copy_link">Паки пуси</a> — <a href="https://music.yandex.kz/artist/4952161">Пошлая Молли</a> на Яндекс Музыке</iframe>` 
            },
            { 
                name: "Молли", 
                iframe: `<iframe frameborder="0" allow="clipboard-write" style="border:none;width:614px;height:244px;" width="614" height="244" src="https://music.yandex.kz/iframe/album/25431818/track/41502793">Слушайте <a href="https://music.yandex.kz/album/25431818/track/41502793?utm_source=web&utm_medium=copy_link">Молли</a> — <a href="https://music.yandex.kz/artist/4952161">Пошлая Молли</a> на Яндекс Музыке</iframe>` 
            },
            { 
                name: "Тмстс", 
                iframe: `<iframe frameborder="0" allow="clipboard-write" style="border:none;width:614px;height:244px;" width="614" height="244" src="https://music.yandex.kz/iframe/album/25431818/track/41502794">Слушайте <a href="https://music.yandex.kz/album/25431818/track/41502794?utm_source=web&utm_medium=copy_link">Тмстс</a> — <a href="https://music.yandex.kz/artist/4952161">Пошлая Молли</a> на Яндекс Музыке</iframe>` 
            }
        ]
    },
    {
        id: 2,
        title: "Грустная девчонка с глазами как у собаки",
        year: "2018",
        cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwIAeBMJx_q7LGq5eToE3XLlXBFj7yXwZI2J0QPsHTLg&s=10",
        tracks: [
            { 
                name: "Значит дружба", 
                iframe: `<iframe frameborder="0" allow="clipboard-write" style="border:none;width:614px;height:244px;" width="614" height="244" src="https://music.yandex.kz/iframe/album/24718425/track/38931995">Слушайте <a href="https://music.yandex.kz/album/24718425/track/38931995?utm_source=web&utm_medium=copy_link">Значит дружба</a> — <a href="https://music.yandex.kz/artist/4952161">Пошлая Молли</a> на Яндекс Музыке</iframe>` 
            },
            { 
                name: "Все хотят меня поцеловать", 
                iframe: `<iframe frameborder="0" allow="clipboard-write" style="border:none;width:614px;height:244px;" width="614" height="244" src="https://music.yandex.kz/iframe/album/24718425/track/38931996">Слушайте <a href="https://music.yandex.kz/album/24718425/track/38931996?utm_source=web&utm_medium=copy_link">Все хотят меня поцеловать</a> — <a href="https://music.yandex.kz/artist/4952161">Пошлая Молли</a> на Яндекс Музыке</iframe>` 
            },
            { 
                name: "Райские цветы", 
                iframe: `<iframe frameborder="0" allow="clipboard-write" style="border:none;width:614px;height:244px;" width="614" height="244" src="https://music.yandex.kz/iframe/album/24718425/track/38931997">Слушайте <a href="https://music.yandex.kz/album/24718425/track/38931997?utm_source=web&utm_medium=copy_link">Райские цветы</a> — <a href="https://music.yandex.kz/artist/4952161">Пошлая Молли</a> на Яндекс Музыке</iframe>` 
            },
            { 
                name: "Типичная вечеринка с бассейном", 
                iframe: `<iframe frameborder="0" allow="clipboard-write" style="border:none;width:614px;height:244px;" width="614" height="244" src="https://music.yandex.kz/iframe/album/24718425/track/38931998">Слушайте <a href="https://music.yandex.kz/album/24718425/track/38931998?utm_source=web&utm_medium=copy_link">Типичная вечеринка с бассейном</a> — <a href="https://music.yandex.kz/artist/4952161">Пошлая Молли</a> на Яндекс Музыке</iframe>` 
            },
            { 
                name: "Гласс", 
                iframe: `<iframe frameborder="0" allow="clipboard-write" style="border:none;width:614px;height:244px;" width="614" height="244" src="https://music.yandex.kz/iframe/album/24718425/track/38931999">Слушайте <a href="https://music.yandex.kz/album/24718425/track/38931999?utm_source=web&utm_medium=copy_link">Гласс</a> — <a href="https://music.yandex.kz/artist/4952161">Пошлая Молли</a> на Яндекс Музыке</iframe>` 
            },
            { 
                name: "Буду твоим пёсиком", 
                iframe: `<iframe frameborder="0" allow="clipboard-write" style="border:none;width:614px;height:244px;" width="614" height="244" src="https://music.yandex.kz/iframe/album/24718425/track/38932000">Слушайте <a href="https://music.yandex.kz/album/24718425/track/38932000?utm_source=web&utm_medium=copy_link">Буду твоим пёсиком</a> — <a href="https://music.yandex.kz/artist/4952161">Пошлая Молли</a> на Яндекс Музыке</iframe>` 
            }
        ]
    },
    {
        id: 3,
        title: "ОЧЕНЬ СТРАШНАЯ МОЛЛИ 3, Ч. 1",
        year: "2018",
        cover: "https://upload.wikimedia.org/wikipedia/ru/a/a2/%D0%9E%D1%87%D0%B5%D0%BD%D1%8C_%D1%81%D1%82%D1%80%D0%B0%D1%88%D0%BD%D0%B0%D1%8F_%D0%9C%D0%BE%D0%BB%D0%BB%D0%B8_3_%28%D0%A7%D0%B0%D1%81%D1%82%D1%8C_1%29.jpg?utm_source=ru.wikipedia.org&utm_campaign=index&utm_content=original",
        tracks: [
            { 
                name: "Лол", 
                iframe: `<iframe frameborder="0" allow="clipboard-write" style="border:none;width:614px;height:244px;" width="614" height="244" src="https://music.yandex.kz/iframe/album/28129819/track/45541231">Слушайте <a href="https://music.yandex.kz/album/28129819/track/45541231?utm_source=web&utm_medium=copy_link">Лол</a> — <a href="https://music.yandex.kz/artist/4952161">Пошлая Молли</a> на Яндекс Музыке</iframe>` 
            },
            { 
                name: "Ctrl+Zzz", 
                iframe: `<iframe frameborder="0" allow="clipboard-write" style="border:none;width:614px;height:244px;" width="614" height="244" src="https://music.yandex.kz/iframe/album/28129819/track/45541232">Слушайте <a href="https://music.yandex.kz/album/28129819/track/45541232?utm_source=web&utm_medium=copy_link">Ctrl+Zzz</a> — <a href="https://music.yandex.kz/artist/4952161">Пошлая Молли</a> на Яндекс Музыке</iframe>` 
            },
            { 
                name: "Порнхаб Крисмас клаб", 
                iframe: `<iframe frameborder="0" allow="clipboard-write" style="border:none;width:614px;height:244px;" width="614" height="244" src="https://music.yandex.kz/iframe/album/28129819/track/45541233">Слушайте <a href="https://music.yandex.kz/album/28129819/track/45541233?utm_source=web&utm_medium=copy_link">Порнхаб Крисмас клаб</a> — <a href="https://music.yandex.kz/artist/4952161">Пошлая Молли</a> на Яндекс Музыке</iframe>` 
            },
            { 
                name: "Все хотят меня поцеловать", 
                iframe: `<iframe frameborder="0" allow="clipboard-write" style="border:none;width:614px;height:244px;" width="614" height="244" src="https://music.yandex.kz/iframe/album/28129819/track/45541234">Слушайте <a href="https://music.yandex.kz/album/28129819/track/45541234?utm_source=web&utm_medium=copy_link">Все хотят меня поцеловать</a> — <a href="https://music.yandex.kz/artist/4952161">Пошлая Молли</a> на Яндекс Музыке</iframe>` 
            }
        ]
    },
    {
        id: 4,
        title: "PAYCHECK",
        year: "2020",
        cover: "https://upload.wikimedia.org/wikipedia/ru/5/53/PAYCHECK.jpg?utm_source=ru.wikipedia.org&utm_campaign=index&utm_content=original",
        tracks: [
            { 
                name: "Самый лучший эмо панк", 
                iframe: `<iframe frameborder="0" allow="clipboard-write" style="border:none;width:614px;height:244px;" width="614" height="244" src="https://music.yandex.kz/iframe/album/9928325/track/62774310">Слушайте <a href="https://music.yandex.kz/album/9928325/track/62774310?utm_source=web&utm_medium=copy_link">Самый лучший эмо панк</a> — <a href="https://music.yandex.kz/artist/4952161">Пошлая Молли</a> на Яндекс Музыке</iframe>` 
            },
            { 
                name: "Беспечный рыцарь тьмы", 
                iframe: `<iframe frameborder="0" allow="clipboard-write" style="border:none;width:614px;height:244px;" width="614" height="244" src="https://music.yandex.kz/iframe/album/9928325/track/62774311">Слушайте <a href="https://music.yandex.kz/album/9928325/track/62774311?utm_source=web&utm_medium=copy_link">Беспечный рыцарь тьмы</a> — <a href="https://music.yandex.kz/artist/4952161">Пошлая Молли</a> на Яндекс Музыке</iframe>` 
            },
            { 
                name: "Стрип клаб", 
                iframe: `<iframe frameborder="0" allow="clipboard-write" style="border:none;width:614px;height:244px;" width="614" height="244" src="https://music.yandex.kz/iframe/album/9928325/track/62774312">Слушайте <a href="https://music.yandex.kz/album/9928325/track/62774312?utm_source=web&utm_medium=copy_link">Стрип клаб</a> — <a href="https://music.yandex.kz/artist/4952161">Пошлая Молли</a> на Яндекс Музыке</iframe>` 
            },
            { 
                name: "Клеопатри", 
                iframe: `<iframe frameborder="0" allow="clipboard-write" style="border:none;width:614px;height:244px;" width="614" height="244" src="https://music.yandex.kz/iframe/album/9928325/track/62774313">Слушайте <a href="https://music.yandex.kz/album/9928325/track/62774313?utm_source=web&utm_medium=copy_link">Клеопатри</a> — <a href="https://music.yandex.kz/artist/4952161">Пошлая Молли</a> на Яндекс Музыке</iframe>` 
            },
            { 
                name: "Мишка", 
                iframe: `<iframe frameborder="0" allow="clipboard-write" style="border:none;width:614px;height:244px;" width="614" height="244" src="https://music.yandex.kz/iframe/album/9928325/track/61028147">Слушайте <a href="https://music.yandex.kz/album/9928325/track/61028147?utm_source=web&utm_medium=copy_link">Мишка</a> — <a href="https://music.yandex.kz/artist/4952161">Пошлая Молли</a> на Яндекс Музыке</iframe>` 
            },
            { 
                name: "Ты разбила папину машину", 
                iframe: `<iframe frameborder="0" allow="clipboard-write" style="border:none;width:614px;height:244px;" width="614" height="244" src="https://music.yandex.kz/iframe/album/9928325/track/62774314">Слушайте <a href="https://music.yandex.kz/album/9928325/track/62774314?utm_source=web&utm_medium=copy_link">Ты разбила папину машину</a> — <a href="https://music.yandex.kz/artist/4952161">Пошлая Молли</a> на Яндекс Музыке</iframe>` 
            }
        ]
    },
    {
        id: 5,
        title: "RATT#WHORE",
        year: "2024",
        cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTt96TNQ_f9NajCssGJlZSIqzjiRHm47UqSl4saGhhV09t2XhQQ4dvvn39q&s=10",
        tracks: [
            { 
                name: "Прокля Табыла", 
                iframe: `<iframe frameborder="0" allow="clipboard-write" style="border:none;width:614px;height:244px;" width="614" height="244" src="https://music.yandex.kz/iframe/album/33607058/track/131932333">Слушайте <a href="https://music.yandex.kz/album/33607058/track/131932333?utm_source=web&utm_medium=copy_link">Прокля Табыла</a> — <a href="https://music.yandex.kz/artist/4952161">Пошлая Молли</a> на Яндекс Музыке</iframe>` 
            },
            { 
                name: "Не обижай господина министра", 
                iframe: `<iframe frameborder="0" allow="clipboard-write" style="border:none;width:614px;height:244px;" width="614" height="244" src="https://music.yandex.kz/iframe/album/33607058/track/131932341">Слушайте <a href="https://music.yandex.kz/album/33607058/track/131932341?utm_source=web&utm_medium=copy_link">Не обижай господина министра</a> — <a href="https://music.yandex.kz/artist/4952161">Пошлая Молли</a> на Яндекс Музыке</iframe>` 
            },
            { 
                name: "Радио Жажда", 
                iframe: `<iframe frameborder="0" allow="clipboard-write" style="border:none;width:614px;height:244px;" width="614" height="244" src="https://music.yandex.kz/iframe/album/33607058/track/131932357">Слушайте <a href="https://music.yandex.kz/album/33607058/track/131932357?utm_source=web&utm_medium=copy_link">Радио Жажда</a> — <a href="https://music.yandex.kz/artist/4952161">Пошлая Молли</a> на Яндекс Музыке</iframe>` 
            },
            { 
                name: "Банда Крыс", 
                iframe: `<iframe frameborder="0" allow="clipboard-write" style="border:none;width:614px;height:244px;" width="614" height="244" src="https://music.yandex.kz/iframe/album/33607058/track/131932388">Слушайте <a href="https://music.yandex.kz/album/33607058/track/131932388?utm_source=web&utm_medium=copy_link">Банда Крыс</a> — <a href="https://music.yandex.kz/artist/4952161">Пошлая Молли</a> на Яндекс Музыке</iframe>` 
            },
            { 
                name: "Адская колыбельная", 
                iframe: `<iframe frameborder="0" allow="clipboard-write" style="border:none;width:614px;height:244px;" width="614" height="244" src="https://music.yandex.kz/iframe/album/33607058/track/130488335">Слушайте <a href="https://music.yandex.kz/album/33607058/track/130488335?utm_source=web&utm_medium=copy_link">Адская колыбельная</a> — <a href="https://music.yandex.kz/artist/4952161">Пошлая Молли</a> на Яндекс Музыке</iframe>` 
            },
            { 
                name: "To Hell and Back", 
                iframe: `<iframe frameborder="0" allow="clipboard-write" style="border:none;width:614px;height:244px;" width="614" height="244" src="https://music.yandex.kz/iframe/album/33607058/track/131932421">Слушайте <a href="https://music.yandex.kz/album/33607058/track/131932421?utm_source=web&utm_medium=copy_link">To Hell and Back</a> — <a href="https://music.yandex.kz/artist/4952161">Пошлая Молли</a> на Яндекс Музыке</iframe>` 
            }
        ]
    }
];

// Плеер Яндекс Музыки для всего альбома целиком
function albumPlayer(albumId) {
    return `<iframe class="full-album-frame" frameborder="0" allow="clipboard-write" style="border:none;width:614px;height:420px;" width="614" height="420" src="https://music.yandex.kz/iframe/album/${albumId}">Яндекс Музыка</iframe>`;
}

// Данные об участниках группы (возраст — числом, чтобы он переводился)
const membersData = [
    { name: { ru: "Кирилл Бледный", en: "Kirill Bledny" }, roleKey: "role.vocal", age: 29, photo: "https://upload.wikimedia.org/wikipedia/commons/a/a5/%D0%91%D0%BB%D0%B5%D0%B4%D0%BD%D1%8B%D0%B9_%D0%BD%D0%B0_%D1%81%D1%86%D0%B5%D0%BD%D0%B5.jpg?utm_source=ru.wikipedia.org&utm_campaign=index&utm_content=original" },
    { name: { ru: "Константин Пыжов", en: "Konstantin Pyzhov" }, roleKey: "role.guitar", age: 36, photo: "https://mesmika.com/upload/011/u1199/4/c/7c33800d.jpg" },
    { name: { ru: "Дмитрий Гончаренко", en: "Dmitry Goncharenko" }, roleKey: "role.bass", age: 30, photo: "https://mesmika.com/upload/011/u1199/5/3/5383f7a0.jpg" },
    { name: { ru: "Павел Холодаев", en: "Pavel Kholodaev" }, roleKey: "role.drums", age: 33, photo: "https://i.pinimg.com/736x/16/e6/86/16e68634f3ab3df84935be025648a967.jpg" }
];

// Хронология и совместные работы (тексты лежат в translations)
const timelineYears = ["2016", "2017", "2018", "2019", "2020", "2021", "2022", "2024"];
const factKeys = ["founded", "founder", "genres", "label", "video", "rise"];
const collabsData = [
    { name: { ru: "Катя Кищук", en: "Katya Kishchuk" }, song: "«Мишка»" },
    { name: { ru: "Элджей", en: "Eljay" }, song: "«Chupa Chups»" },
    { name: { ru: "Молодой Платон", en: "Molodoy Platon" }, song: "«Школьник»" },
    { name: { ru: "VACÍO", en: "VACÍO" }, song: "«Уу-хуу»" },
    { name: { ru: "HOFMANNITA", en: "HOFMANNITA" }, song: "«#HABIBATI»" }
];

/* =====================================================
   ПЕРЕВОДЫ: русский / английский / казахский
   ===================================================== */
const translations = {
    ru: {
        "page.title": "Пошлая Молли | Официальный фан-портал",
        "page.desc": "Фан-портал группы «Пошлая Молли»: альбомы, участники, история и хронология.",
        "nav.home": "Главная", "nav.albums": "Альбомы", "nav.members": "Участники", "nav.about": "О группе", "nav.timeline": "Хронология",
        "hero.subtitle": "Школьный роман, гитарный драйв и школьные дискотеки.",
        "hero.cta": "Слушать альбомы", "hero.random": "Случайный трек",
        "albums.title": "ПОПУЛЯРНЫЕ АЛЬБОМЫ",
        "albums.meta": "Год: {year} • Треков: {count}",
        "modal.hint": "Нажми на трек для прослушивания",
        "modal.listen": "▶ Слушать",
        "modal.fullAlbum": "Слушать альбом целиком",
        "modal.noPlayer": "Плеер для этого альбома пока не подключён. Попробуй найти его на Яндекс Музыке.",
        "modal.noPlayerBtn": "Найти на Яндекс Музыке",
        "player.warnTitle": "Осторожно, может быть громко!",
        "player.warnText": "Рекомендуем убавить звук на устройстве перед прослушиванием.",
        "members.title": "УЧАСТНИКИ ГРУППЫ",
        "members.age": "{n} лет",
        "role.vocal": "Вокалист, фронтмен, гитарист", "role.guitar": "Гитарист", "role.bass": "Бас-гитарист", "role.drums": "Барабанщик",
        "about.title": "О ГРУППЕ",
        "about.p1": "«Пошлая Молли» — украинская русскоязычная рок-группа, созданная Кириллом Бледным в 2016 году. Коллектив мгновенно взорвал чарты своим уникальным миксом синт-панка, электроники и подростковой романтики.",
        "about.p2": "Группа родом из Харькова. Основатель — Кирилл Тимошенко (Кирилл Бледный) — родился в Змиёве 31 марта 1997 года. Первые концерты собирали в основном друзей и знакомых, но на следующем выступлении музыканты ждали около 150 зрителей, а пришло 400.",
        "about.p3": "В 2018 году группа начала работать с Warner Music Russia, а билеты на туры разлетались так быстро, что концертов пришлось добавить вдвое больше. В 2020 году вышел Paycheck, а в 2024-м группа вернулась с синглом «Адская колыбельная» и мини-альбомом RATT#WHORE.",
        "about.btn": "Слушать на Яндекс Музыке",
        "facts.title": "КОРОТКО О ГРУППЕ",
        "fact.founded.l": "Основана", "fact.founded.v": "Февраль 2016, Харьков",
        "fact.founder.l": "Основатель", "fact.founder.v": "Кирилл Бледный (Кирилл Тимошенко)",
        "fact.genres.l": "Жанры", "fact.genres.v": "Поп-панк, синти-панк, электроник-рок",
        "fact.label.l": "Лейбл", "fact.label.v": "Warner Music Russia (2018–2021), DROPBLED",
        "fact.video.l": "Первый клип", "fact.video.v": "«Любимая песня твоей сестры», 9 июня 2017",
        "fact.rise.l": "Взлёт популярности", "fact.rise.v": "2017 год, благодаря «ВКонтакте»",
        "collabs.title": "СОВМЕСТНЫЕ РАБОТЫ",
        "timeline.title": "ХРОНОЛОГИЯ",
        "tl.2016": "Кирилл Бледный создаёт группу в Харькове. Первые концерты проходят для друзей и знакомых.",
        "tl.2017": "Выходят дебютный альбом «8 способов как бросить…» и первый клип «Любимая песня твоей сестры». Группа набирает популярность во «ВКонтакте».",
        "tl.2018": "Выходят «Грустная девчонка с глазами как у собаки» и «Очень страшная Молли 3, ч. 1» (23 ноября). Начинается работа с Warner Music Russia, туры по Украине и России.",
        "tl.2019": "20 декабря выходит сингл «Мишка» при участии Кати Кищук.",
        "tl.2020": "В январе группа снимается в «MTV Музыкант года». В феврале выходит мини-альбом Paycheck из шести треков.",
        "tl.2021": "24 декабря выходит совместный сингл с Элджеем «Chupa Chups».",
        "tl.2022": "Выходят совместные синглы «Школьник» (Молодой Платон), «Уу-хуу» (VACÍO) и «#HABIBATI» (HOFMANNITA).",
        "tl.2024": "30 августа выходит «Адская колыбельная», 11 октября — мини-альбом RATT#WHORE.",
        "footer.text": "© 2026 bazove. Фан-сайт «Пошлая Молли». Все права защищены.",
        "footer.rights": "Копирование материалов и кода сайта без разрешения автора запрещено.",
        "aria.theme": "Сменить тему", "aria.lang": "Язык", "aria.close": "Закрыть", "aria.top": "Наверх",
        "cover.alt": "Обложка альбома", "zoom.alt": "Увеличенное фото"
    },
    en: {
        "page.title": "Poshlaya Molly | Official Fan Portal",
        "page.desc": "Fan portal of the band Poshlaya Molly: albums, members, history and timeline.",
        "nav.home": "Home", "nav.albums": "Albums", "nav.members": "Members", "nav.about": "About", "nav.timeline": "Timeline",
        "hero.subtitle": "School romance, guitar drive and school discos.",
        "hero.cta": "Listen to albums", "hero.random": "Random track",
        "albums.title": "POPULAR ALBUMS",
        "albums.meta": "Year: {year} • Tracks: {count}",
        "modal.hint": "Tap a track to listen",
        "modal.listen": "▶ Listen",
        "modal.fullAlbum": "Play the full album",
        "modal.noPlayer": "The player for this album isn't connected yet. Try finding it on Yandex Music.",
        "modal.noPlayerBtn": "Search on Yandex Music",
        "player.warnTitle": "Careful, it might be loud!",
        "player.warnText": "We recommend turning the volume down on your device before listening.",
        "members.title": "BAND MEMBERS",
        "members.age": "{n} years old",
        "role.vocal": "Vocalist, frontman, guitarist", "role.guitar": "Guitarist", "role.bass": "Bassist", "role.drums": "Drummer",
        "about.title": "ABOUT THE BAND",
        "about.p1": "“Poshlaya Molly” is a Ukrainian Russian-language rock band founded by Kirill Bledny in 2016. The band quickly made a splash with its unique mix of synth-punk, electronics and teenage romance.",
        "about.p2": "The band comes from Kharkiv. Its founder, Kirill Timoshenko (Kirill Bledny), was born in Zmiiv on 31 March 1997. The first shows were mostly for friends and acquaintances, but at the next one the band expected about 150 people and 400 turned up.",
        "about.p3": "In 2018 the band started working with Warner Music Russia, and tour tickets sold so fast that the number of shows had to be doubled. Paycheck came out in 2020, and in 2024 the band returned with the single “Адская колыбельная” (“Infernal Lullaby”) and the RATT#WHORE EP.",
        "about.btn": "Listen on Yandex Music",
        "facts.title": "QUICK FACTS",
        "fact.founded.l": "Formed", "fact.founded.v": "February 2016, Kharkiv",
        "fact.founder.l": "Founder", "fact.founder.v": "Kirill Bledny (Kirill Timoshenko)",
        "fact.genres.l": "Genres", "fact.genres.v": "Pop-punk, synth-punk, electronic rock",
        "fact.label.l": "Label", "fact.label.v": "Warner Music Russia (2018–2021), DROPBLED",
        "fact.video.l": "First music video", "fact.video.v": "“Любимая песня твоей сестры”, 9 June 2017",
        "fact.rise.l": "Breakthrough", "fact.rise.v": "2017, thanks to VKontakte",
        "collabs.title": "COLLABORATIONS",
        "timeline.title": "TIMELINE",
        "tl.2016": "Kirill Bledny founds the band in Kharkiv. The first shows are for friends and acquaintances.",
        "tl.2017": "The debut album “8 способов как бросить…” and the first video “Любимая песня твоей сестры” come out. The band takes off on VKontakte.",
        "tl.2018": "“Грустная девчонка с глазами как у собаки” and “Очень страшная Молли 3, ч. 1” (23 November) are released. The band starts working with Warner Music Russia and tours Ukraine and Russia.",
        "tl.2019": "On 20 December the single “Мишка” comes out, featuring Katya Kishchuk.",
        "tl.2020": "In January the band appears on “MTV Musician of the Year”. In February the six-track EP Paycheck is released.",
        "tl.2021": "On 24 December the collaboration single with Eljay, “Chupa Chups”, comes out.",
        "tl.2022": "Collaboration singles “Школьник” (Molodoy Platon), “Уу-хуу” (VACÍO) and “#HABIBATI” (HOFMANNITA) are released.",
        "tl.2024": "“Адская колыбельная” comes out on 30 August, followed by the RATT#WHORE EP on 11 October.",
        "footer.text": "© 2026 bazove. Poshlaya Molly fan site. All rights reserved.",
        "footer.rights": "Copying the site's content or code without the author's permission is prohibited.",
        "aria.theme": "Switch theme", "aria.lang": "Language", "aria.close": "Close", "aria.top": "Back to top",
        "cover.alt": "Album cover", "zoom.alt": "Enlarged photo"
    },
    kk: {
        "page.title": "Пошлая Молли | Ресми жанкүйерлер порталы",
        "page.desc": "«Пошлая Молли» тобының жанкүйерлер порталы: альбомдар, қатысушылар, тарих және хронология.",
        "nav.home": "Басты бет", "nav.albums": "Альбомдар", "nav.members": "Қатысушылар", "nav.about": "Топ туралы", "nav.timeline": "Хронология",
        "hero.subtitle": "Мектептегі махаббат, гитара драйвы және мектеп дискотекалары.",
        "hero.cta": "Альбомдарды тыңдау", "hero.random": "Кездейсоқ трек",
        "albums.title": "ТАНЫМАЛ АЛЬБОМДАР",
        "albums.meta": "Жылы: {year} • Тректер: {count}",
        "modal.hint": "Тыңдау үшін тректі басыңыз",
        "modal.listen": "▶ Тыңдау",
        "modal.fullAlbum": "Альбомды толық тыңдау",
        "modal.noPlayer": "Бұл альбомға плеер әлі қосылмаған. Яндекс Музыкадан іздеп көріңіз.",
        "modal.noPlayerBtn": "Яндекс Музыкадан іздеу",
        "player.warnTitle": "Абайлаңыз, дыбыс қатты болуы мүмкін!",
        "player.warnText": "Тыңдамас бұрын құрылғыдағы дыбыс деңгейін азайтуды ұсынамыз.",
        "members.title": "ТОП ҚАТЫСУШЫЛАРЫ",
        "members.age": "{n} жаста",
        "role.vocal": "Вокалист, фронтмен, гитарист", "role.guitar": "Гитарист", "role.bass": "Бас-гитарист", "role.drums": "Барабаншы",
        "about.title": "ТОП ТУРАЛЫ",
        "about.p1": "«Пошлая Молли» — 2016 жылы Кирилл Бледный құрған украиндық орыстілді рок-топ. Ұжым синт-панк, электроника және жасөспірімдік романтика қоспасымен тез арада көпшіліктің назарын аударды.",
        "about.p2": "Топ Харьковтан шыққан. Негізін қалаушы Кирилл Тимошенко (Кирилл Бледный) 1997 жылы 31 наурызда Змиёв қаласында дүниеге келген. Алғашқы концерттерге көбіне достары мен таныстары келді, ал келесі өнерде музыканттар 150 көрермен күткен, залға 400 адам жиналды.",
        "about.p3": "2018 жылы топ Warner Music Russia-мен жұмыс істей бастады, турларға билеттер сондай тез сатылғандықтан, концерттер санын екі есе көбейтуге тура келді. 2020 жылы Paycheck шықты, ал 2024 жылы топ «Адская колыбельная» синглімен және RATT#WHORE мини-альбомымен оралды.",
        "about.btn": "Яндекс Музыкадан тыңдау",
        "facts.title": "ТОП ЖАЙЛЫ ҚЫСҚАША",
        "fact.founded.l": "Құрылған уақыты", "fact.founded.v": "2016 жылғы ақпан, Харьков",
        "fact.founder.l": "Негізін қалаушы", "fact.founder.v": "Кирилл Бледный (Кирилл Тимошенко)",
        "fact.genres.l": "Жанрлар", "fact.genres.v": "Поп-панк, синт-панк, электроник-рок",
        "fact.label.l": "Лейбл", "fact.label.v": "Warner Music Russia (2018–2021), DROPBLED",
        "fact.video.l": "Алғашқы клип", "fact.video.v": "«Любимая песня твоей сестры», 2017 жылғы 9 маусым",
        "fact.rise.l": "Танымалдыққа жету", "fact.rise.v": "2017 жыл, «ВКонтакте» арқылы",
        "collabs.title": "БІРЛЕСКЕН ЖҰМЫСТАР",
        "timeline.title": "ХРОНОЛОГИЯ",
        "tl.2016": "Кирилл Бледный Харьковта топ құрады. Алғашқы концерттер достары мен таныстарына арналды.",
        "tl.2017": "Дебюттік «8 способов как бросить…» альбомы мен «Любимая песня твоей сестры» атты алғашқы клип шықты. Топ «ВКонтакте» арқылы танымал болды.",
        "tl.2018": "«Грустная девчонка с глазами как у собаки» және «Очень страшная Молли 3, ч. 1» (23 қараша) шықты. Топ Warner Music Russia-мен жұмыс істей бастады, Украина мен Ресей бойынша турлар өтті.",
        "tl.2019": "20 желтоқсанда Катя Кищукпен бірге «Мишка» синглі шықты.",
        "tl.2020": "Қаңтарда топ «MTV Музыкант года» бағдарламасына қатысты. Ақпанда алты тректік Paycheck мини-альбомы шықты.",
        "tl.2021": "24 желтоқсанда Элджеймен бірге «Chupa Chups» бірлескен синглі шықты.",
        "tl.2022": "«Школьник» (Молодой Платон), «Уу-хуу» (VACÍO) және «#HABIBATI» (HOFMANNITA) бірлескен синглдері шықты.",
        "tl.2024": "30 тамызда «Адская колыбельная» шықты, 11 қазанда RATT#WHORE мини-альбомы жарыққа шықты.",
        "footer.text": "© 2026 bazove. «Пошлая Молли» жанкүйерлер сайты. Барлық құқықтар қорғалған.",
        "footer.rights": "Автордың рұқсатынсыз сайттың материалдары мен кодын көшіруге тыйым салынады.",
        "aria.theme": "Тақырыпты ауыстыру", "aria.lang": "Тіл", "aria.close": "Жабу", "aria.top": "Жоғары",
        "cover.alt": "Альбом мұқабасы", "zoom.alt": "Үлкейтілген фото"
    }
};

/* =====================================================
   СОСТОЯНИЕ: язык и тема (запоминаются в браузере)
   ===================================================== */
let currentLang = 'ru';
let currentAlbumId = null;

function storageGet(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
}
function storageSet(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* ничего страшного */ }
}

function t(key, vars) {
    const dict = translations[currentLang] || translations.ru;
    let str = dict[key] !== undefined ? dict[key] : (translations.ru[key] !== undefined ? translations.ru[key] : key);
    if (vars) {
        Object.keys(vars).forEach(k => { str = str.replace(`{${k}}`, vars[k]); });
    }
    return str;
}

function localName(nameObj) {
    return nameObj[currentLang] || nameObj.ru;
}

// Картинка-заглушка, если у альбома нет обложки
function placeholderCover(title) {
    const safe = String(title).replace(/[<>&"']/g, '');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="0 0 600 600">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8327cb"/><stop offset="1" stop-color="#ec4899"/></linearGradient></defs>
<rect width="600" height="600" fill="url(#g)"/>
<text x="300" y="285" text-anchor="middle" font-family="Montserrat, Arial, sans-serif" font-weight="900" font-size="64" fill="#fff">ПМ</text>
<text x="300" y="350" text-anchor="middle" font-family="Montserrat, Arial, sans-serif" font-weight="700" font-size="34" fill="#fff" fill-opacity="0.85">${safe}</text>
</svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

function coverFor(album) {
    return album.cover ? album.cover : placeholderCover(album.title);
}

/* =====================================================
   Элементы DOM
   ===================================================== */
const albumsContainer = document.getElementById('albumsContainer');
const albumModal = document.getElementById('albumModal');
const closeModal = document.getElementById('closeModal');
const modalAlbumCover = document.getElementById('modalAlbumCover');
const modalAlbumTitle = document.getElementById('modalAlbumTitle');
const modalTrackList = document.getElementById('modalTrackList');

const openMembersBtn = document.getElementById('openMembersBtn');
const membersModal = document.getElementById('membersModal');
const closeMembersModal = document.getElementById('closeMembersModal');
const membersContainer = document.getElementById('membersContainer');

const imageZoomModal = document.getElementById('imageZoomModal');
const zoomedImage = document.getElementById('zoomedImage');
const closeZoomModal = document.getElementById('closeZoomModal');

const playerModal = document.getElementById('playerModal');
const closePlayerModal = document.getElementById('closePlayerModal');
const playerContainer = document.getElementById('playerContainer');
const playerTrackTitle = document.getElementById('playerTrackTitle');

const themeToggle = document.getElementById('themeToggle');
const langSwitch = document.getElementById('langSwitch');
const randomTrackBtn = document.getElementById('randomTrackBtn');
const toTopBtn = document.getElementById('toTopBtn');

/* =====================================================
   Рендеринг альбомов
   ===================================================== */
function renderAlbums() {
    albumsContainer.innerHTML = '';
    albumsData.forEach(album => {
        const count = album.trackCount || album.tracks.length;
        const card = document.createElement('div');
        card.classList.add('album-card');
        card.tabIndex = 0;
        card.setAttribute('role', 'button');
        card.onclick = () => openAlbumModal(album.id);
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openAlbumModal(album.id);
            }
        });

        card.innerHTML = `
            <div class="album-img-wrapper">
                <img src="${coverFor(album)}" alt="${album.title}" onerror="this.onerror=null;this.src=placeholderCover(this.alt)">
            </div>
            <div class="album-info">
                <h3>${album.title}</h3>
                <p>${t('albums.meta', { year: album.year, count: count })}</p>
            </div>
        `;
        albumsContainer.appendChild(card);
    });
}

// Открытие модального окна с треками
window.openAlbumModal = function(albumId) {
    const album = albumsData.find(a => a.id === albumId);
    if (!album) return;

    currentAlbumId = albumId;
    modalAlbumCover.alt = t('cover.alt');
    modalAlbumCover.onerror = function () { this.onerror = null; this.src = placeholderCover(album.title); };
    modalAlbumCover.src = coverFor(album);
    modalAlbumTitle.textContent = album.title;

    modalTrackList.innerHTML = '';
    let delayIndex = 0;

    // Если есть плеер целого альбома — показываем его первым пунктом
    if (album.albumIframe) {
        const full = document.createElement('div');
        full.classList.add('track-item', 'full-album');
        full.style.animationDelay = '0s';
        full.onclick = () => openPlayer(album.title, album.albumIframe);
        full.innerHTML = `
            <div class="track-left">
                <span class="track-number">▶</span>
                <span class="track-title">${t('modal.fullAlbum')}</span>
            </div>
            <span class="yandex-badge">${t('modal.listen')}</span>
        `;
        modalTrackList.appendChild(full);
        delayIndex = 1;
    }

    album.tracks.forEach((track, index) => {
        const trackItem = document.createElement('div');
        trackItem.classList.add('track-item');
        trackItem.style.animationDelay = `${(index + delayIndex) * 0.05}s`;

        trackItem.onclick = () => {
            if (track.iframe) {
                openPlayer(track.name, track.iframe);
            }
        };

        trackItem.innerHTML = `
            <div class="track-left">
                <span class="track-number">#${index + 1}</span>
                <span class="track-title">${track.name}</span>
            </div>
            <span class="yandex-badge">${t('modal.listen')}</span>
        `;
        modalTrackList.appendChild(trackItem);
    });

    // Нечего проигрывать — честно говорим об этом и даём ссылку на поиск
    if (!album.albumIframe && album.tracks.length === 0) {
        const query = encodeURIComponent('Пошлая Молли ' + album.title);
        const note = document.createElement('div');
        note.classList.add('no-player-note');
        note.innerHTML = `
            <p>${t('modal.noPlayer')}</p>
            <a class="btn primary-btn" target="_blank" rel="noopener" href="https://music.yandex.kz/search?text=${query}">${t('modal.noPlayerBtn')}</a>
        `;
        modalTrackList.appendChild(note);
    }

    albumModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Открытие встроенного плеера
function openPlayer(trackName, iframeCode) {
    playerTrackTitle.textContent = trackName;
    playerContainer.innerHTML = iframeCode;
    playerModal.classList.add('active');
}

// Закрытие плеера
function closePlayer() {
    playerModal.classList.remove('active');
    playerContainer.innerHTML = '';
}

closePlayerModal.addEventListener('click', closePlayer);
playerModal.addEventListener('click', (e) => {
    if (e.target === playerModal) closePlayer();
});

// Закрытие модального окна альбомов
function closeAlbumModal() {
    albumModal.classList.remove('active');
    document.body.style.overflow = 'auto';
    currentAlbumId = null;
}

closeModal.addEventListener('click', closeAlbumModal);
albumModal.addEventListener('click', (e) => {
    if (e.target === albumModal) closeAlbumModal();
});

// Случайный трек из всех альбомов, где есть плеер
randomTrackBtn.addEventListener('click', () => {
    const pool = [];
    albumsData.forEach(a => a.tracks.forEach(tr => { if (tr.iframe) pool.push(tr); }));
    if (!pool.length) return;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    openPlayer(pick.name, pick.iframe);
});

/* =====================================================
   Участники и увеличение фото
   ===================================================== */
function renderMembers() {
    membersContainer.innerHTML = '';
    membersData.forEach((member, index) => {
        const card = document.createElement('div');
        card.classList.add('member-card');
        card.style.animation = `fadeInUp 0.4s ease ${index * 0.08}s forwards`;
        card.style.opacity = '0';

        const fallbackPhoto = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80';
        const photoSrc = member.photo ? member.photo : fallbackPhoto;
        const name = localName(member.name);

        card.innerHTML = `
            <div class="member-img-wrapper" onclick="zoomMemberImage('${photoSrc}')">
                <img src="${photoSrc}" alt="${name}" onerror="this.src='${fallbackPhoto}'">
            </div>
            <div class="member-name">${name}</div>
            <div class="member-age">${t('members.age', { n: member.age })}</div>
            <div class="member-role">${t(member.roleKey)}</div>
        `;
        membersContainer.appendChild(card);
    });
}

window.zoomMemberImage = function(src) {
    zoomedImage.alt = t('zoom.alt');
    zoomedImage.src = src;
    imageZoomModal.classList.add('active');
}

function closeZoomWindow() {
    imageZoomModal.classList.remove('active');
}

closeZoomModal.addEventListener('click', closeZoomWindow);
imageZoomModal.addEventListener('click', (e) => {
    if (e.target === imageZoomModal) closeZoomWindow();
});

openMembersBtn.addEventListener('click', (e) => {
    e.preventDefault();
    renderMembers();
    membersModal.classList.add('active');
    document.body.style.overflow = 'hidden';
});

function closeMembersWindow() {
    membersModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

closeMembersModal.addEventListener('click', closeMembersWindow);
membersModal.addEventListener('click', (e) => {
    if (e.target === membersModal) closeMembersWindow();
});

/* =====================================================
   Факты, совместные работы, хронология
   ===================================================== */
function renderAbout() {
    const factsGrid = document.getElementById('factsGrid');
    factsGrid.innerHTML = '';
    factKeys.forEach(key => {
        const card = document.createElement('div');
        card.classList.add('fact-card');
        card.innerHTML = `
            <div class="fact-label">${t('fact.' + key + '.l')}</div>
            <div class="fact-value">${t('fact.' + key + '.v')}</div>
        `;
        factsGrid.appendChild(card);
    });

    const collabsList = document.getElementById('collabsList');
    collabsList.innerHTML = '';
    collabsData.forEach(c => {
        const chip = document.createElement('div');
        chip.classList.add('collab-chip');
        chip.innerHTML = `${localName(c.name)} <span>— ${c.song}</span>`;
        collabsList.appendChild(chip);
    });

    const timelineList = document.getElementById('timelineList');
    timelineList.innerHTML = '';
    timelineYears.forEach(year => {
        const li = document.createElement('li');
        li.classList.add('timeline-item');
        li.innerHTML = `
            <div class="timeline-year">${year}</div>
            <p class="timeline-text">${t('tl.' + year)}</p>
        `;
        timelineList.appendChild(li);
    });
}

/* =====================================================
   СМЕНА ЯЗЫКА
   ===================================================== */
function applyLanguage(lang) {
    if (!translations[lang]) lang = 'ru';
    currentLang = lang;
    storageSet('pm-lang', lang);

    document.documentElement.lang = lang;
    document.title = t('page.title');
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t('page.desc'));

    // Все статичные тексты с data-i18n
    document.querySelectorAll('[data-i18n]').forEach(el => {
        el.textContent = t(el.getAttribute('data-i18n'));
    });

    // aria-подписи
    themeToggle.setAttribute('aria-label', t('aria.theme'));
    langSwitch.setAttribute('aria-label', t('aria.lang'));
    toTopBtn.setAttribute('aria-label', t('aria.top'));
    document.querySelectorAll('.close-modal').forEach(b => b.setAttribute('aria-label', t('aria.close')));

    // Подсветка активной кнопки языка
    langSwitch.querySelectorAll('.lang-btn').forEach(btn => {
        const active = btn.dataset.lang === lang;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    // Динамические блоки
    renderAlbums();
    renderAbout();
    if (membersModal.classList.contains('active')) renderMembers();
    if (albumModal.classList.contains('active') && currentAlbumId !== null) {
        openAlbumModal(currentAlbumId);
    }
}

langSwitch.addEventListener('click', (e) => {
    const btn = e.target.closest('.lang-btn');
    if (btn) applyLanguage(btn.dataset.lang);
});

/* =====================================================
   СМЕНА ТЕМЫ
   ===================================================== */
function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    storageSet('pm-theme', theme);
}

themeToggle.addEventListener('click', () => {
    const now = document.documentElement.getAttribute('data-theme');
    applyTheme(now === 'light' ? 'dark' : 'light');
});

/* =====================================================
   Кнопка «наверх» и закрытие по Esc
   ===================================================== */
window.addEventListener('scroll', () => {
    toTopBtn.classList.toggle('visible', window.scrollY > 600);
}, { passive: true });

toTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    // закрываем самое верхнее окно
    if (imageZoomModal.classList.contains('active')) return closeZoomWindow();
    if (playerModal.classList.contains('active')) return closePlayer();
    if (membersModal.classList.contains('active')) return closeMembersWindow();
    if (albumModal.classList.contains('active')) return closeAlbumModal();
});

/* =====================================================
   Инициализация при загрузке
   ===================================================== */
document.addEventListener('DOMContentLoaded', () => {
    // язык: сохранённый → язык браузера → русский
    let lang = storageGet('pm-lang');
    if (!lang) {
        const nav = (navigator.language || 'ru').toLowerCase();
        lang = nav.startsWith('kk') ? 'kk' : (nav.startsWith('en') ? 'en' : 'ru');
    }
    applyLanguage(lang);
});
