const translations = {
    ru: [
        "Наши услуги",
        "Полировка кузова",
        "Химчистка салона",
        "Керамическое покрытие",
        "Защитная плёнка",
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
        "About us",
        "Contacts",
        "Book now",
        "Premium care for your vehicle",
        "Book a detailing service"
    ]
};

function changeLanguage(lang) {
    const elements = document.querySelectorAll(
        ".navbar nav summary, .navbar nav a, body > p, body > button"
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
    "body > button, #service-book, .navbar nav > a:last-child"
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