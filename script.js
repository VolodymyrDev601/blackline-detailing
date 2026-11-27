const translations = {
    ru: [
        "Наши услуги",
        "Полировка кузова",
        "Химчистка салона",
        "Керамическое покрытие",
        "Защитная плёнка",
        "Восстановление фар",
        "Восстановление дисков",
        "Прайс",
        "Наши работы",
        "О нас",
        "Контакты",
        "Запись",
        "Премиальный уход за вашим автомобилем",
        "Записаться на детейлинг"
    ],

    uk: [
        "Наші послуги",
        "Полірування кузова",
        "Хімчистка салону",
        "Керамічне покриття",
        "Захисна плівка",
        "Відновлення фар",
        "Відновлення дисків",
        "Прайс",
        "Наші роботи",
        "Про нас",
        "Контакти",
        "Запис",
        "Преміальний догляд за вашим автомобілем",
        "Записатися на детейлінг"
    ],

    en: [
        "Our services",
        "Car polishing",
        "Interior cleaning",
        "Ceramic coating",
        "Paint protection film",
        "Headlight restoration",
        "Wheel restoration",
        "Pricing",
        "Our work",
        "About us",
        "Contacts",
        "Book now",
        "Premium care for your vehicle",
        "Book a detailing service"
    ]
};

function changeLanguage(lang) {
    const elements = document.querySelectorAll(
        ".navbar nav summary, .navbar nav a, .hero-content > p, #hero-book"
    );

    elements.forEach((element, index) => {
        element.textContent = translations[lang][index];
    });

    document.documentElement.lang = lang;

    localStorage.setItem("language", lang);

    document.querySelector(".language-switcher").open = false;
}

document.querySelectorAll("[data-lang]").forEach(button => {
    button.addEventListener("click", () => {
        changeLanguage(button.dataset.lang);
    });
});

changeLanguage(localStorage.getItem("language") || "ru");
const modal = document.getElementById("service-modal");

document.querySelectorAll("[data-service]").forEach(link => {
    link.addEventListener("click", (event) => {
        event.preventDefault();

        if (link.dataset.service === "polishing") {
            document.getElementById("service-title").textContent =
                link.textContent;

            document.getElementById("service-description").textContent =
                "Восстановление блеска кузова и удаление мелких царапин.";

            document.getElementById("service-materials").textContent =
                "Материалы: Koch-Chemie, профессиональные полировальные пасты.";

            document.getElementById("service-duration").textContent =
                "Время работы: 6–10 часов.";

            document.getElementById("service-price").textContent =
                "от 4 500 ₴";

            document.getElementById("service-image").src = link.dataset.service + ".png";
document.getElementById("service-image").style.display = "block";

            modal.showModal();
        }
        else if (link.dataset.service === "cleaning") {
    document.getElementById("service-title").textContent = link.textContent;

    document.getElementById("service-description").textContent =
        "Глубокая очистка салона: сиденья, коврики, потолок, пластик и багажник.";

    document.getElementById("service-materials").textContent =
        "Материалы: профессиональная автохимия Koch-Chemie, щётки, пароочиститель.";

    document.getElementById("service-duration").textContent =
        "Время работы: 4–8 часов.";

    document.getElementById("service-price").textContent =
        "от 3 500 ₴";

    document.getElementById("service-image").src = link.dataset.service + ".png";
document.getElementById("service-image").style.display = "block";

    modal.showModal();
}

else if (link.dataset.service === "ceramic") {
    document.getElementById("service-title").textContent = link.textContent;

    document.getElementById("service-description").textContent =
        "Нанесение керамического покрытия для защиты кузова, блеска и гидрофобного эффекта.";

    document.getElementById("service-materials").textContent =
        "Материалы: керамический состав, обезжириватель, аппликаторы, микрофибра.";

    document.getElementById("service-duration").textContent =
        "Время работы: 6–12 часов.";

    document.getElementById("service-price").textContent =
        "от 6 000 ₴";

    document.getElementById("service-image").src = link.dataset.service + ".png";
document.getElementById("service-image").style.display = "block";

    modal.showModal();
}

else if (link.dataset.service === "film") {
    document.getElementById("service-title").textContent = link.textContent;

    document.getElementById("service-description").textContent =
        "Оклейка кузова защитной плёнкой для защиты от сколов, царапин и внешних повреждений.";

    document.getElementById("service-materials").textContent =
        "Материалы: полиуретановая плёнка, ракели, праймер, монтажный раствор.";

    document.getElementById("service-duration").textContent =
        "Время работы: 1–3 дня.";

    document.getElementById("service-price").textContent =
        "от 12 000 ₴";

    document.getElementById("service-image").src = link.dataset.service + ".png";
document.getElementById("service-image").style.display = "block";

    modal.showModal();
}
    });
});

document.getElementById("close-modal").addEventListener("click", () => {
    modal.close();
});const bookingModal = document.getElementById("booking-modal");

document.querySelectorAll(
    "#hero-book, #service-book, .navbar nav > a:last-child"
).forEach(button => {
    button.addEventListener("click", (event) => {
        event.preventDefault();

        if (modal.open) {
            modal.close();
        }
document.getElementById("booking-form").reset();
document.getElementById("booking-form").style.display = "flex";
document.getElementById("booking-success").style.display = "none";
document.getElementById("booking-success").hidden = true;
        bookingModal.showModal();
    });
});

document.getElementById("close-booking").addEventListener("click", () => {
    bookingModal.close();
});

document.getElementById("booking-form").addEventListener("submit", (event) => {
    event.preventDefault();
    document.getElementById("booking-form").style.display = "none";
document.getElementById("booking-success").hidden = false;
document.getElementById("booking-success").style.display = "block";
});const today = new Date();

const minDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

document.querySelector("#booking-form input[type='date']").min = minDate;document.querySelector("#booking-form input[type='tel']").pattern =
    "[+]?[0-9 ]{10,20}";
    document.querySelector("#booking-form input[type='tel']")
    .addEventListener("input", function () {
        this.value = this.value.replace(/[^0-9+ ]/g, "");
    });
    const maxDate = new Date();

maxDate.setDate(maxDate.getDate() + 30);

document.querySelector("#booking-form input[type='date']").max =
    new Date(maxDate.getTime() - maxDate.getTimezoneOffset() * 60000)
    .toISOString().split("T")[0];
    const contactsModal = document.getElementById("contacts-modal");
document.getElementById("open-contacts")
    .addEventListener("click", (event) => {
        event.preventDefault();
        contactsModal.showModal();
    });

document.getElementById("close-contacts")
    .addEventListener("click", () => {
        contactsModal.close();
    });
    const contactsTranslations = {
    ru: [
        "Наши контакты",
        "📞 Телефон: +380 (XX) 777-77-77",
        "✉ Почта: info@blackline.example",
        "📍 Харьков, Украина",
        "🕒 Ежедневно с 09:00 до 20:00",
        "Демонстрационный проект"
    ],
    uk: [
        "Наші контакти",
        "📞 Телефон: +380 (XX) 777-77-77",
        "✉ Пошта: info@blackline.example",
        "📍 Харків, Україна",
        "🕒 Щодня з 09:00 до 20:00",
        "Демонстраційний проєкт"
    ],
    en: [
        "Contact us",
        "📞 Phone: +380 (XX) 777-77-77",
        "✉ Email: info@blackline.example",
        "📍 Kharkiv, Ukraine",
        "🕒 Daily from 09:00 to 20:00",
        "Demo project"
    ]
};
function translateContacts() {
    const lang = document.documentElement.lang;

    const elements = document.querySelectorAll(
        "#contacts-modal h2, #contacts-modal p"
    );

    elements.forEach((element, index) => {
        element.textContent = contactsTranslations[lang][index];
    });
}

document.querySelectorAll("[data-lang]").forEach(button => {
    button.addEventListener("click", translateContacts);
});

translateContacts();
const polishingTranslations = {
    ru: {
        description: "Восстановление блеска кузова и удаление мелких царапин.",
        materials: "Материалы: профессиональные пасты Koch-Chemie.",
        duration: "Время работы: 6–10 часов."
    },
    uk: {
        description: "Відновлення блиску кузова та видалення дрібних подряпин.",
        materials: "Матеріали: професійні пасти Koch-Chemie.",
        duration: "Час роботи: 6–10 годин."
    },
    en: {
        description: "Restoring paint gloss and removing minor scratches.",
        materials: "Materials: professional Koch-Chemie polishing compounds.",
        duration: "Duration: 6–10 hours."
    }
};
document.querySelector('[data-service="polishing"]')
    .addEventListener("click", () => {
        const lang = document.documentElement.lang;
        const data = polishingTranslations[lang];

        document.getElementById("service-description").textContent = data.description;
        document.getElementById("service-materials").textContent = data.materials;
        document.getElementById("service-duration").textContent = data.duration;

        document.getElementById("service-price").textContent =
            lang === "en" ? "From 4 500 ₴" : "від 4 500 ₴";

        if (lang === "ru") {
            document.getElementById("service-price").textContent = "от 4 500 ₴";
        }
    });
    const otherServices = {
    cleaning: {
        uk: [
            "Глибоке очищення салону, сидінь, килимків та пластику.",
            "Матеріали: автохімія Koch-Chemie, щітки, пароочисник.",
            "Час роботи: 4–8 годин.",
            "від 3 500 ₴"
        ],
        en: [
            "Deep cleaning of seats, carpets and interior surfaces.",
            "Materials: Koch-Chemie products, brushes and steam cleaner.",
            "Duration: 4–8 hours.",
            "From 3 500 ₴"
        ]
    },

    ceramic: {
        uk: [
            "Керамічне покриття для захисту кузова та глибокого блиску.",
            "Матеріали: керамічний склад, аплікатори, мікрофібра.",
            "Час роботи: 6–12 годин.",
            "від 6 000 ₴"
        ],
        en: [
            "Ceramic coating for paint protection and deep gloss.",
            "Materials: ceramic coating, applicators and microfiber.",
            "Duration: 6–12 hours.",
            "From 6 000 ₴"
        ]
    },

    film: {
        uk: [
            "Захист кузова від сколів, подряпин та зовнішніх пошкоджень.",
            "Матеріали: поліуретанова плівка, ракелі, монтажний розчин.",
            "Час роботи: 1–3 дні.",
            "від 12 000 ₴"
        ],
        en: [
            "Paint protection against stone chips, scratches and damage.",
            "Materials: polyurethane film, squeegees and installation solution.",
            "Duration: 1–3 days.",
            "From 12 000 ₴"
        ]
    }
};

document.querySelectorAll("[data-service]").forEach(link => {
    link.addEventListener("click", () => {
        const lang = document.documentElement.lang;
        const data = otherServices[link.dataset.service]?.[lang];

        if (data) {
            document.getElementById("service-description").textContent = data[0];
            document.getElementById("service-materials").textContent = data[1];
            document.getElementById("service-duration").textContent = data[2];
            document.getElementById("service-price").textContent = data[3];
        }

        document.getElementById("service-book").textContent = {
            ru: "Записаться",
            uk: "Записатися",
            en: "Book now"
        }[lang];
    });
});
const aboutModal = document.getElementById("about-modal");

document.getElementById("open-about")
    .addEventListener("click", (event) => {
        event.preventDefault();
        aboutModal.showModal();
    });

document.getElementById("close-about")
    .addEventListener("click", () => {
        aboutModal.close();
    });
    const aboutTranslations = {
    ru: [
        "Концепция премиального детейлинг-центра, объединяющая автомобильную эстетику и современные технологии.",
        "О проекте",
        "Сайт создан в демонстрационных целях для портфолио веб-разработчика.",
        "✓ HTML5, CSS3 и JavaScript",
        "✓ Поддержка трёх языков",
        "✓ Интерактивная онлайн-запись",
        "✓ Индивидуальный дизайн",
        "Все услуги, цены и контакты являются демонстрационными. Реальные заявки не принимаются."
    ],

    uk: [
        "Концепція преміального детейлінг-центру, що поєднує автомобільну естетику та сучасні технології.",
        "Про проєкт",
        "Сайт створено з демонстраційною метою для портфоліо веброзробника.",
        "✓ HTML5, CSS3 та JavaScript",
        "✓ Підтримка трьох мов",
        "✓ Інтерактивний онлайн-запис",
        "✓ Індивідуальний дизайн",
        "Усі послуги, ціни та контакти є демонстраційними. Реальні заявки не приймаються."
    ],

    en: [
        "A premium car detailing concept combining automotive aesthetics and modern technology.",
        "About the project",
        "This website is a demonstration project created for a web developer's portfolio.",
        "✓ HTML5, CSS3 and JavaScript",
        "✓ Multilingual support",
        "✓ Interactive online booking",
        "✓ Custom design",
        "All services, prices and contact details are illustrative. No real bookings are accepted."
    ]
};

function translateAbout() {
    const lang = document.documentElement.lang;

    document.querySelectorAll("#about-modal p, #about-modal h3")
        .forEach((element, index) => {
            element.textContent = aboutTranslations[lang][index];
        });
}

document.querySelectorAll("[data-lang]").forEach(button => {
    button.addEventListener("click", translateAbout);
});

translateAbout();
const mobileMenu = document.getElementById("mobile-menu");
const navigation = document.querySelector(".navbar nav");

mobileMenu.addEventListener("click", () => {
    navigation.classList.toggle("active");
});
const bookingTranslations = {
    ru: [
        "Онлайн-запись",
        "Ваше имя",
        "Номер телефона",
        "Марка и модель автомобиля",
        "Выберите услугу",
        "Дата записи",
        "Время записи",
        "Дополнительные пожелания",
        "Подтвердить запись",
        "Спасибо за запись!",
        "Демонстрационная заявка. Данные не отправлены.",
        "Комментарий"
    ],

    uk: [
        "Онлайн-запис",
        "Ваше ім'я",
        "Номер телефону",
        "Марка та модель автомобіля",
        "Оберіть послугу",
        "Дата запису",
        "Час запису",
        "Додаткові побажання",
        "Підтвердити запис",
        "Дякуємо за запис!",
        "Демонстраційна заявка. Дані не надіслано.",
        "Коментар"
    ],

    en: [
        "Online booking",
        "Your name",
        "Phone number",
        "Car make and model",
        "Select a service",
        "Booking date",
        "Booking time",
        "Additional requests",
        "Confirm booking",
        "Thank you for booking!",
        "Demo booking. No data has been submitted.",
        "Comment"
    ]
};
function translateBooking() {
    const lang = document.documentElement.lang;
    const data = bookingTranslations[lang];

    const elements = document.querySelectorAll(
        "#booking-modal h2, #booking-form label, #booking-form button[type='submit'], #booking-success p"
    );

    elements.forEach((element, index) => {
        element.textContent = data[index];
    });

    document.querySelector("#booking-form textarea").placeholder = data[11];

    document.querySelectorAll("#booking-form select option")
        .forEach((option, index) => {
            option.textContent = translations[lang][index + 1];
        });
}

document.querySelectorAll("[data-lang]").forEach(button => {
    button.addEventListener("click", translateBooking);
});

translateBooking();
const portfolioModal = document.getElementById("portfolio-modal");

document.getElementById("open-portfolio")
    .addEventListener("click", (event) => {
        event.preventDefault();
        portfolioModal.showModal();
    });

document.getElementById("close-portfolio")
    .addEventListener("click", () => {
        portfolioModal.close();
    });

const comparisonSlider = document.getElementById("comparison-slider");
const afterImage = document.getElementById("after-image");

comparisonSlider.addEventListener("input", () => {
    afterImage.style.clipPath =
        `inset(0 0 0 ${comparisonSlider.value}%)`;
});
const portfolioWorks = {
    polishing: {
        before: "before.jpg",
        after: "after.jpg",
        title: "Восстановление блеска кузова"
    },

    cleaning: {
        before: "cleaning-before.jpg",
        after: "cleaning-after.jpg",
        title: "Глубокая химчистка салона"
    },

    headlights: {
        before: "headlights-before.jpg",
        after: "headlights-after.jpg",
        title: "Восстановление прозрачности фар"
    },

    wheels: {
        before: "wheels-before.jpg",
        after: "wheels-after.jpg",
        title: "Профессиональная очистка дисков"
    }
};

document.querySelectorAll("[data-work]").forEach(button => {
    button.addEventListener("click", () => {
        const work = portfolioWorks[button.dataset.work];

        document.getElementById("before-image").src = work.before;
        document.getElementById("after-image").src = work.after;
        document.getElementById("portfolio-title").textContent = work.title;

        document.querySelectorAll("[data-work]").forEach(tab => {
            tab.classList.remove("active");
        });

        button.classList.add("active");

        comparisonSlider.value = 50;
        afterImage.style.clipPath = "inset(0 0 0 50%)";
    });
});
const newServices = {
    headlights: {
        ru: [
            "Восстановление прозрачности фар и удаление помутнений.",
            "Материалы: абразивы, полировальные пасты и защитное покрытие.",
            "Время работы: 1–3 часа.",
            "от 1 500 ₴"
        ],
        uk: [
            "Відновлення прозорості фар та усунення помутніння.",
            "Матеріали: абразиви, полірувальні пасти та захисне покриття.",
            "Час роботи: 1–3 години.",
            "від 1 500 ₴"
        ],
        en: [
            "Restoring headlight clarity and removing oxidation.",
            "Materials: abrasives, polishing compounds and protective coating.",
            "Duration: 1–3 hours.",
            "From 1 500 ₴"
        ]
    },

    wheels: {
        ru: [
            "Восстановление внешнего вида дисков и устранение мелких косметических дефектов.",
            "Материалы: очистители, абразивы, грунт и защитный лак.",
            "Время работы: 1–2 дня.",
            "от 4 000 ₴"
        ],
        uk: [
            "Відновлення зовнішнього вигляду дисків та усунення дрібних косметичних дефектів.",
            "Матеріали: очищувачі, абразиви, ґрунт та захисний лак.",
            "Час роботи: 1–2 дні.",
            "від 4 000 ₴"
        ],
        en: [
            "Restoring wheel appearance and repairing minor cosmetic defects.",
            "Materials: cleaners, abrasives, primer and protective lacquer.",
            "Duration: 1–2 days.",
            "From 4 000 ₴"
        ]
    }
};

document.querySelectorAll("[data-service]").forEach(link => {
    link.addEventListener("click", event => {
        const service = link.dataset.service;

        if (!newServices[service]) return;

        event.preventDefault();

        const lang = document.documentElement.lang;
        const data = newServices[service][lang];

        document.getElementById("service-title").textContent = link.textContent;
        document.getElementById("service-description").textContent = data[0];
        document.getElementById("service-materials").textContent = data[1];
        document.getElementById("service-duration").textContent = data[2];
        document.getElementById("service-price").textContent = data[3];

        document.getElementById("service-image").src = service + ".png";
        document.getElementById("service-image").style.display = "block";

        modal.showModal();
    });
});
const portfolioTranslations = {
    ru: {
        heading: "Наши работы",
        subtitle: "Результат, который виден в каждой детали.",
        before: "До",
        after: "После",
        tabs: [
            "Полировка кузова",
            "Химчистка салона",
            "Восстановление фар",
            "Восстановление дисков"
        ],
        titles: [
            "Восстановление блеска кузова",
            "Глубокая химчистка салона",
            "Восстановление прозрачности фар",
            "Восстановление внешнего вида дисков"
        ],
        notice: "Демонстрационный пример. Здесь могут быть представлены реальные результаты работ вашей компании."
    },

    uk: {
        heading: "Наші роботи",
        subtitle: "Результат, який видно в кожній деталі.",
        before: "До",
        after: "Після",
        tabs: [
            "Полірування кузова",
            "Хімчистка салону",
            "Відновлення фар",
            "Відновлення дисків"
        ],
        titles: [
            "Відновлення блиску кузова",
            "Глибока хімчистка салону",
            "Відновлення прозорості фар",
            "Відновлення зовнішнього вигляду дисків"
        ],
        notice: "Демонстраційний приклад. Тут можуть бути представлені реальні результати робіт вашої компанії."
    },

    en: {
        heading: "Our work",
        subtitle: "Results you can see in every detail.",
        before: "Before",
        after: "After",
        tabs: [
            "Car polishing",
            "Interior cleaning",
            "Headlight restoration",
            "Wheel restoration"
        ],
        titles: [
            "Restoring paint gloss",
            "Deep interior cleaning",
            "Restoring headlight clarity",
            "Restoring wheel appearance"
        ],
        notice: "Demonstration example. Your company's actual work results can be displayed here."
    }
};
function translatePortfolio() {
    const lang = document.documentElement.lang;
    const data = portfolioTranslations[lang] || portfolioTranslations.ru;

    const portfolio = document.getElementById("portfolio-modal");

    portfolio.querySelector("h2").textContent = data.heading;
    portfolio.querySelector("p").textContent = data.subtitle;

    portfolio.querySelector(".before-label").textContent = data.before;
    portfolio.querySelector(".after-label").textContent = data.after;

    const tabs = portfolio.querySelectorAll("[data-work]");

    tabs.forEach((tab, index) => {
        tab.textContent = data.tabs[index];

        if (tab.classList.contains("active")) {
            document.getElementById("portfolio-title").textContent =
                data.titles[index];
        }
    });

    document.getElementById("portfolio-description").textContent =
        data.notice;

    document.getElementById("before-image").alt = data.before;
    document.getElementById("after-image").alt = data.after;
}

document.querySelectorAll("[data-lang], [data-work]")
    .forEach(button => {
        button.addEventListener("click", translatePortfolio);
    });

translatePortfolio();
const priceModal = document.getElementById("price-modal");

let selectedClass = 1;

const priceList = [
    [4500, 5500, 7000],
    [3500, 4500, 6000],
    [6000, 8000, 10000],
    [12000, 15000, 18000],
    [1500, 1500, 1500],
    [4000, 4000, 4000]
];

function updatePriceList() {
    const lang = document.documentElement.lang;
    const container = document.getElementById("price-services");

    const checked = [...container.querySelectorAll("input:checked")]
        .map(input => input.value);

    container.innerHTML = "";

    priceList.forEach((prices, index) => {
        const price = prices[selectedClass - 1];

        container.innerHTML += `
            <label class="price-service">
                <input type="checkbox" value="${index}"
                    ${checked.includes(String(index)) ? "checked" : ""}>
                <span>${translations[lang][index + 1]}</span>
                <strong>${price.toLocaleString("uk-UA")} ₴</strong>
            </label>
        `;
    });

    calculateTotal();
}

function calculateTotal() {
    let total = 0;

    document.querySelectorAll("#price-services input:checked")
        .forEach(input => {
            total += priceList[Number(input.value)][selectedClass - 1];
        });

    document.getElementById("total-price").textContent =
        total.toLocaleString("uk-UA") + " ₴";
}

document.querySelectorAll(".car-class").forEach(button => {
    button.addEventListener("click", () => {
        selectedClass = Number(button.dataset.class);

        document.querySelectorAll(".car-class").forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        updatePriceList();
    });
});

document.getElementById("price-services")
    .addEventListener("change", calculateTotal);

document.getElementById("open-price")
    .addEventListener("click", event => {
        event.preventDefault();
        updatePriceList();
        priceModal.showModal();
    });

document.getElementById("close-price")
    .addEventListener("click", () => {
        priceModal.close();
    });
    const priceTranslations = {
    ru: {
        title: "Калькулятор стоимости",
        subtitle: "Выберите класс вашего автомобиля",
        classes: ["I класс", "II класс", "III класс"],
        types: [
            "Компактные автомобили",
            "Седаны и универсалы",
            "Кроссоверы и внедорожники"
        ],
        services: "Выберите услуги",
        total: "Предварительная стоимость",
        book: "Записаться на детейлинг",
        noticeTitle: "Демонстрационный прайс.",
        notice: "Здесь будут размещаться актуальные цены вашей студии детейлинга. Итоговая стоимость зависит от выбранных услуг и состояния автомобиля."
    },

    uk: {
        title: "Калькулятор вартості",
        subtitle: "Оберіть клас вашого автомобіля",
        classes: ["I клас", "II клас", "III клас"],
        types: [
            "Компактні автомобілі",
            "Седани та універсали",
            "Кросовери та позашляховики"
        ],
        services: "Оберіть послуги",
        total: "Попередня вартість",
        book: "Записатися на детейлінг",
        noticeTitle: "Демонстраційний прайс.",
        notice: "Тут будуть розміщені актуальні ціни вашої студії детейлінгу. Остаточна вартість залежить від обраних послуг та стану автомобіля."
    },

    en: {
        title: "Price calculator",
        subtitle: "Select your vehicle class",
        classes: ["Class I", "Class II", "Class III"],
        types: [
            "Compact cars",
            "Sedans and estates",
            "Crossovers and SUVs"
        ],
        services: "Select services",
        total: "Estimated cost",
        book: "Book a detailing service",
        noticeTitle: "Demonstration pricing.",
        notice: "Your detailing studio's actual prices will be displayed here. The final cost depends on the selected services and vehicle condition."
    }
};

function translatePrice() {
    const lang = document.documentElement.lang;
    const data = priceTranslations[lang] || priceTranslations.ru;

    priceModal.querySelector("h2").textContent = data.title;
    priceModal.querySelector("p").textContent = data.subtitle;
    priceModal.querySelector("h3").textContent = data.services;

    priceModal.querySelectorAll(".car-class")
        .forEach((button, index) => {
            button.querySelector("strong").textContent =
                data.classes[index];

            button.querySelector("span").textContent =
                data.types[index];

            button.querySelector("img").alt =
                data.types[index];
        });

    priceModal.querySelector(".price-total span")
        .textContent = data.total;

    document.getElementById("price-book")
        .textContent = data.book;

    const note = priceModal.querySelector(".price-note");

    if (note) {
        note.innerHTML =
            `<strong>${data.noticeTitle}</strong> ${data.notice}`;
    }

    updatePriceList();
}

document.getElementById("open-price")
    .addEventListener("click", translatePrice);

document.querySelectorAll("[data-lang]")
    .forEach(button => {
        button.addEventListener("click", translatePrice);
    });

translatePrice();
document.getElementById("price-book")
    .addEventListener("click", () => {

        const bookingModal =
            document.getElementById("booking-modal");

        if (!bookingModal) return;

        priceModal.close();
        bookingModal.showModal();
    });
    const faqModal = document.getElementById("faq-section");

document.getElementById("open-faq")
    .addEventListener("click", () => {
        faqModal.showModal();
    });

document.getElementById("close-faq")
    .addEventListener("click", () => {
        faqModal.close();
    });

faqModal.addEventListener("click", event => {
    if (event.target === faqModal) {
        const rect = faqModal.getBoundingClientRect();

        if (
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom
        ) {
            faqModal.close();
        }
    }
});

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
    item.addEventListener("toggle", () => {
        if (item.open) {
            faqItems.forEach(other => {
                if (other !== item) {
                    other.open = false;
                }
            });
        }
    });
});
document.querySelectorAll("[data-footer]").forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();

        const section = link.dataset.footer;

        if (section === "services") {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

            document.querySelector(".navbar nav")
                .classList.add("active");

            document.querySelector(".navbar nav details")
                .open = true;

            return;
        }

        const footerTargets = {
            price: "open-price",
            portfolio: "open-portfolio",
            about: "open-about",
            faq: "open-faq"
        };

        const target = document.getElementById(
            footerTargets[section]
        );

        if (target) {
            target.click();
        }
    });
});
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        document.querySelector(".navbar nav details").open = false;
    }
});
const scrollArrow = document.querySelector(".scroll-down");

function updateScrollArrow() {
    const isDown = window.scrollY > 100;

    scrollArrow.classList.toggle("scrolled", isDown);
    scrollArrow.querySelector("span").textContent =
        isDown ? "↑" : "↓";
}

scrollArrow.addEventListener("click", event => {
    event.preventDefault();

    if (window.scrollY > 100) {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    } else {
        document.getElementById("site-footer")
            .scrollIntoView({ behavior: "smooth" });
    }
});

window.addEventListener("scroll", updateScrollArrow);

document.addEventListener("keydown", event => {
    if (
        event.key === "Escape" &&
        !document.querySelector("dialog[open]")
    ) {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }
});

updateScrollArrow();
const faqTranslations = {
    ru: {
        button: "Частые вопросы",
        title: "Часто задаваемые вопросы",
        subtitle: "Всё, что необходимо знать перед посещением студии.",
        questions: [
            "Сколько времени занимает детейлинг?",
            "Как рассчитывается стоимость услуг?",
            "Как долго держится керамическое покрытие?",
            "Нужно ли записываться заранее?",
            "Какие материалы вы используете?"
        ],
        answers: [
            "В зависимости от услуги обработка автомобиля может занимать от нескольких часов до нескольких дней.",
            "Стоимость зависит от класса автомобиля, его состояния и выбранных услуг. Предварительную сумму можно рассчитать в нашем калькуляторе.",
            "Срок службы покрытия зависит от состава, условий эксплуатации и ухода за автомобилем.",
            "Предварительная запись позволяет подобрать удобное время.",
            "Здесь будет представлена информация о профессиональных материалах вашей студии детейлинга."
        ]
    },

    uk: {
        button: "Часті запитання",
        title: "Поширені запитання",
        subtitle: "Усе, що потрібно знати перед відвідуванням студії.",
        questions: [
            "Скільки часу займає детейлінг?",
            "Як розраховується вартість послуг?",
            "Як довго тримається керамічне покриття?",
            "Чи потрібно записуватися заздалегідь?",
            "Які матеріали ви використовуєте?"
        ],
        answers: [
            "Залежно від послуги обробка автомобіля може тривати від кількох годин до кількох днів.",
            "Вартість залежить від класу автомобіля, його стану та обраних послуг. Попередню суму можна розрахувати в нашому калькуляторі.",
            "Термін служби покриття залежить від складу, умов експлуатації та догляду за автомобілем.",
            "Попередній запис дозволяє обрати зручний час.",
            "Тут буде представлена інформація про професійні матеріали вашої студії детейлінгу."
        ]
    },

    en: {
        button: "FAQ",
        title: "Frequently asked questions",
        subtitle: "Everything you need to know before visiting the studio.",
        questions: [
            "How long does detailing take?",
            "How are service prices calculated?",
            "How long does ceramic coating last?",
            "Do I need to book in advance?",
            "What materials do you use?"
        ],
        answers: [
            "Depending on the service, detailing can take anywhere from a few hours to several days.",
            "Pricing depends on the vehicle class, condition and selected services. You can estimate the cost using our calculator.",
            "The coating's lifespan depends on the product, driving conditions and vehicle maintenance.",
            "Booking in advance allows you to choose a convenient time.",
            "Information about your detailing studio's professional materials will be displayed here."
        ]
    }
};

function translateFAQ() {
    const lang = document.documentElement.lang;
    const data = faqTranslations[lang] || faqTranslations.ru;

    document.getElementById("faq-button-text").textContent = data.button;
    document.getElementById("faq-title").textContent = data.title;
    document.getElementById("faq-subtitle").textContent = data.subtitle;

    document.querySelectorAll(".faq-item").forEach((item, index) => {
        item.querySelector("summary").textContent = data.questions[index];
        item.querySelector("p").textContent = data.answers[index];
    });
}

document.querySelectorAll("[data-lang]").forEach(button => {
    button.addEventListener("click", translateFAQ);
});

translateFAQ();
const footerTranslations = {
    ru: [
        "Премиальный уход за автомобилем. Совершенство в каждой детали.",
        "Навигация",
        "Наши услуги",
        "Калькулятор стоимости",
        "Наши работы",
        "О компании",
        "Частые вопросы",
        "Контакты",
        "Ваш адрес",
        "Ваш номер телефона",
        "Ваша электронная почта",
        "Ваш график работы",
        "Социальные сети",
        "Ваш бизнес. Ваш стиль.",
        "Все контактные данные, социальные сети, услуги и цены индивидуально настраиваются под вашу студию детейлинга."
    ],

    uk: [
        "Преміальний догляд за автомобілем. Досконалість у кожній деталі.",
        "Навігація",
        "Наші послуги",
        "Калькулятор вартості",
        "Наші роботи",
        "Про компанію",
        "Часті запитання",
        "Контакти",
        "Ваша адреса",
        "Ваш номер телефону",
        "Ваша електронна пошта",
        "Ваш графік роботи",
        "Соціальні мережі",
        "Ваш бізнес. Ваш стиль.",
        "Усі контактні дані, соціальні мережі, послуги та ціни індивідуально налаштовуються під вашу студію детейлінгу."
    ],

    en: [
        "Premium vehicle care. Perfection in every detail.",
        "Navigation",
        "Our services",
        "Price calculator",
        "Our work",
        "About us",
        "Frequently asked questions",
        "Contacts",
        "Your address",
        "Your phone number",
        "Your email address",
        "Your business hours",
        "Social media",
        "Your business. Your style.",
        "All contact details, social media, services and prices can be customized for your detailing studio."
    ]
};

function translateFooter() {
    const lang = document.documentElement.lang;
    const data = footerTranslations[lang] || footerTranslations.ru;

    const elements = document.querySelectorAll(
        ".footer-brand p, " +
        ".footer-navigation h3, " +
        ".footer-navigation a, " +
        ".footer-contacts h3, " +
        ".footer-contacts p, " +
        ".footer-social h3, " +
        ".footer-notice strong, " +
        ".footer-notice p"
    );

    elements.forEach((element, index) => {
        element.textContent = data[index];
    });
}

document.querySelectorAll("[data-lang]").forEach(button => {
    button.addEventListener("click", translateFooter);
});

translateFooter();