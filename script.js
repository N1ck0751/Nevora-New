// ==================== ELEMENTS ====================
const body = document.body;
const navbar = document.querySelector('.navbar');
const brandReload = document.getElementById('brandReload');
const settingsBtn = document.getElementById('settingsBtn');
const settingsBackdrop = document.getElementById('settingsBackdrop');
const settingsClose = document.getElementById('settingsClose');
const settingsTabs = document.querySelectorAll('[data-settings-tab]');
const settingsPanels = document.querySelectorAll('[data-settings-panel]');
const themeChoices = document.querySelectorAll('[data-theme]');
const languageSelect = document.getElementById('languageSelect');
const analyticalCookies = document.getElementById('analyticalCookies');
const comfortCookies = document.getElementById('comfortCookies');
const cookieStatus = document.getElementById('cookieStatus');
const saveCookieSettingsBtn = document.getElementById('saveCookieSettings');
const acceptAllCookiesBtn = document.getElementById('acceptAllCookies');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
const navLinks = document.querySelectorAll('.nav-link');

// ==================== STORAGE ====================
const storageKeys = {
    theme: 'nevoraTheme',
    language: 'nevoraLanguage',
    cookies: 'nevoraCookieSettings'
};

function getStored(key, fallback = null) {
    try {
        const value = localStorage.getItem(key);
        return value === null ? fallback : value;
    } catch (error) {
        return fallback;
    }
}

function setStored(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch (error) {
        // Local storage can be blocked by privacy settings. The UI still works for the session.
    }
}

function getInitialTheme() {
    const savedTheme = getStored(storageKeys.theme);

    if (savedTheme === 'light' || savedTheme === 'dark') {
        return savedTheme;
    }

    return getStored('darkMode') === 'false' ? 'light' : 'dark';
}

function getInitialCookies() {
    const savedSettings = getStored(storageKeys.cookies);

    if (savedSettings) {
        try {
            const parsedSettings = JSON.parse(savedSettings);

            return {
                analytical: Boolean(parsedSettings.analytical),
                comfort: Boolean(parsedSettings.comfort)
            };
        } catch (error) {
            return { analytical: false, comfort: false };
        }
    }

    return {
        analytical: getStored('analyticalCookies') === 'true',
        comfort: getStored('comfortCookies') === 'true'
    };
}

let currentLanguage = getStored(storageKeys.language, 'de');
let currentTheme = getInitialTheme();
let cookieSettings = getInitialCookies();
let cookieStatusKey = '';

// ==================== TRANSLATIONS ====================
const copy = {
    de: {
        documentTitle: 'Nevora Roleplay - Authentische RP-Erfahrung',
        nav: ['Philosophie', 'Features', 'Beitreten', 'Über Uns'],
        heroTitle: 'Roleplay mit <span class="highlight">Niveau</span>',
        heroSubtitle: 'Ein FiveM Roleplay-Projekt für lebendige Geschichten, authentische Charaktere und ein respektvolles Miteinander.',
        heroButtons: ['Discord beitreten', 'Erfahre mehr'],
        philosophyTitle: 'Unsere Serverphilosophie',
        philosophySubtitle: 'Roleplay entsteht durch Haltung',
        philosophyCards: [
            ['Authentizität vor Übertreibung', 'Deine Figur sollte in die Welt passen. Sei glaubwürdig, konsistent und denk daran, dass weniger manchmal mehr ist.'],
            ['Atmosphäre vor Ego', 'Es geht nicht ums Gewinnen, sondern um das gemeinsame Erleben. Wer nur spielt, um zu dominieren, ist bei uns fehl am Platz.'],
            ['OOC bleibt draußen', 'Anspielungen auf Regeln oder das reale Leben gehören nicht ins RP. Bleib in deiner Rolle und respektiere das Setting.'],
            ['Respekt als Grundlage', 'Auch wenn es hitzig wird: Dein Gegenüber ist ein Mensch mit Zeit, Mühe und Leidenschaft fürs RP. Beleidigungen sind inakzeptabel.'],
            ['Gemeinschaftsprojekt', 'Kein Charakter steht über dem Projekt. Wir erzählen gemeinsam Geschichten - miteinander und nicht gegeneinander.'],
            ['Philosophie vor Paragraphen', 'Unsere Philosophie steht über jedem Paragraphen. Wer wiederholt gegen den Geist handelt, muss mit Ausschluss rechnen.']
        ],
        featuresTitle: 'Was Nevora Roleplay ausmacht',
        features: [
            ['Full Custom Scripts', 'Einzigartige und professionelle Implementierung', 'Einzigartige Skripte, die nur auf Nevora verfügbar sind und das Gameplay perfektionieren. Entwickelt mit Liebe zum Detail.'],
            ['Realistisches Roleplay', 'Tiefes Gameplay-System mit Konsequenzen', 'Authentische Geschichten mit tiefem Gameplay-System, das echte Konsequenzen schafft und Charakterentwicklung ermöglicht.'],
            ['Spannende Events', 'Regelmäßig organisierte Community-Events', 'Regelmäßig organisierte Events, die die Community zusammenbringen und unvergessliche Momente schaffen.'],
            ['Aktive Community', 'Lebendige und respektvolle Gemeinschaft', 'Eine lebendige und respektvolle Community, die gemeinsam Geschichten erschafft und sich gegenseitig unterstützt.'],
            ['Professionelles Hosting', 'Schnelle Problembehebung garantiert', 'Schnelle Problembehebung bei technischen Schwierigkeiten. Unsere Community weiß sofort Bescheid.'],
            ['Story-First Fokus', 'Geschichten statt bloße Regeln', 'Unser Server fokussiert auf Geschichtenerzählung und authentisches Roleplay. Die Story steht immer an erster Stelle.']
        ],
        worldTitle: 'Nevora ist kein Spielplatz.',
        worldSubtitle: 'Es ist eine Bühne.',
        worldText: 'Wir wollen gemeinsam Geschichten erschaffen, die fesseln, überraschen und manchmal auch zum Nachdenken anregen. Hier ist Platz für Drama, Spannung und Emotion, aber auch für Menschlichkeit und Fairness. Ein Charakter trifft Entscheidungen, die Folgen haben. Eine Fraktion gewinnt Tiefe durch Konsequenzen. Eine Szene bleibt fair, auch wenn sie intensiv wird.',
        joinTitle: 'Dein Weg zu Nevora',
        joinSubtitle: 'In 4 Schritten auf unseren Server',
        steps: [
            ['FiveM installieren', 'Lade FiveM herunter und installiere es auf deinem Computer. Das ist der erste Schritt zu deinem Nevora-Abenteuer.', 'FiveM herunterladen'],
            ['Discord beitreten', 'Komm auf unseren Discord und lerne die Community kennen. Hier bekommst du alle wichtigen Infos und kannst mit anderen spielen.', 'Discord beitreten'],
            ['FiveM starten', "Starte FiveM und suche nach 'Nevora Roleplay' in der Serverliste. Verbinde dich direkt mit uns und erlebe echtes RP."],
            ['Charakter erstellen', 'Erstelle deinen eigenen einzigartigen Charakter und starte deine Einreise. Willkommen auf Nevora!']
        ],
        aboutTitle: 'Gestalte eine Welt mit Kreativität, Qualität und Respekt',
        aboutText: [
            'Egal, ob du neu dabei bist oder bereits lange auf dem Server spielst - jede einzelne Person ist eingeladen, mit uns eine Welt zu gestalten. Nevora lebt durch euch, durch eure Geschichten, eure Charaktere und eure Leidenschaft.',
            'Wenn du authentisches Roleplay suchst, eine Community, die Qualität über Quantität schätzt, und einen Ort, an dem deine Entscheidungen Konsequenzen haben - dann bist du hier genau richtig.'
        ],
        aboutButtons: ['Jetzt beitreten', 'Philosophie lesen'],
        footer: {
            about: 'Ein FiveM Roleplay-Projekt für authentische Geschichten und respektvolles Miteinander.',
            headings: ['Nevora Roleplay', 'Links', 'Community'],
            links: ['Philosophie', 'Features', 'Beitreten'],
            bottom: '© 2026 Nevora Roleplay. Alle Rechte vorbehalten. | Erstellt mit Leidenschaft für authentisches RP'
        },
        settings: {
            kicker: 'Nevora',
            title: 'Einstellungen',
            open: 'Einstellungen',
            close: 'Einstellungen schließen',
            tabs: {
                cookies: 'Cookies',
                appearance: 'Darstellung',
                language: 'Sprache'
            },
            cookies: {
                title: 'Cookies einstellen',
                description: 'Wähle, welche Cookies Nevora speichern darf. Notwendige Cookies bleiben aktiv, damit die Seite funktioniert.',
                necessaryTitle: 'Notwendige Cookies',
                necessaryText: 'Basisfunktionen, Sprache und Sicherheitszustand',
                analyticalTitle: 'Analyse-Cookies',
                analyticalText: 'Hilft uns, die Website zu verbessern',
                comfortTitle: 'Komfort-Cookies',
                comfortText: 'Speichert deine Präferenzen',
                save: 'Auswahl speichern',
                accept: 'Alle akzeptieren',
                status: {
                    saved: 'Cookie-Auswahl gespeichert.',
                    accepted: 'Alle optionalen Cookies aktiviert.',
                    updated: 'Cookie-Auswahl aktualisiert.'
                }
            },
            theme: {
                title: 'Darstellung',
                description: 'Stelle die Seite von Schwarz auf Weiß um oder wechsle zurück zum dunklen Design.',
                dark: 'Schwarz',
                light: 'Weiß',
                chooserLabel: 'Design wählen'
            },
            language: {
                title: 'Sprache',
                description: 'Wähle die Sprache der Seite.',
                label: 'Sprache auswählen'
            }
        },
        scrollTop: 'Nach oben',
        mobileOpen: 'Menü öffnen',
        mobileClose: 'Menü schließen'
    },
    en: {
        documentTitle: 'Nevora Roleplay - Authentic RP Experience',
        nav: ['Philosophy', 'Features', 'Join', 'About Us'],
        heroTitle: 'Roleplay with <span class="highlight">Depth</span>',
        heroSubtitle: 'A FiveM roleplay project for living stories, authentic characters and respectful community play.',
        heroButtons: ['Join Discord', 'Learn more'],
        philosophyTitle: 'Our Server Philosophy',
        philosophySubtitle: 'Roleplay starts with attitude',
        philosophyCards: [
            ['Authenticity before exaggeration', 'Your character should fit into the world. Stay believable, consistent and remember that less is sometimes more.'],
            ['Atmosphere before ego', 'This is not about winning. It is about creating shared scenes. Anyone playing only to dominate is in the wrong place.'],
            ['Keep OOC outside', 'References to rules or real life do not belong in RP. Stay in character and respect the setting.'],
            ['Respect as the foundation', 'Even when scenes get intense, the person opposite you invests time, effort and passion. Insults are not acceptable.'],
            ['A shared community project', 'No character stands above the project. We tell stories together - with each other, not against each other.'],
            ['Philosophy before paragraphs', 'Our philosophy matters more than any paragraph. Repeatedly acting against that spirit can lead to exclusion.']
        ],
        featuresTitle: 'What Makes Nevora Roleplay Special',
        features: [
            ['Full Custom Scripts', 'Unique and professional implementation', 'Unique scripts available only on Nevora, built to refine the gameplay experience with close attention to detail.'],
            ['Realistic Roleplay', 'Deep gameplay systems with consequences', 'Authentic stories with gameplay systems that create real consequences and enable character growth.'],
            ['Exciting Events', 'Regularly organized community events', 'Regularly organized events bring the community together and create memorable moments.'],
            ['Active Community', 'A lively and respectful community', 'A living, respectful community that creates stories together and supports one another.'],
            ['Professional Hosting', 'Fast issue handling guaranteed', 'Fast technical support when problems appear. Our community is kept informed right away.'],
            ['Story-First Focus', 'Stories instead of empty rules', 'Our server focuses on storytelling and authentic roleplay. The story always comes first.']
        ],
        worldTitle: 'Nevora is not a playground.',
        worldSubtitle: 'It is a stage.',
        worldText: 'Together, we want to create stories that are gripping, surprising and sometimes thought-provoking. There is room for drama, tension and emotion, but also for humanity and fairness. A character makes decisions that have consequences. A faction gains depth through those consequences. A scene stays fair, even when it gets intense.',
        joinTitle: 'Your Way Into Nevora',
        joinSubtitle: 'Join our server in 4 steps',
        steps: [
            ['Install FiveM', 'Download FiveM and install it on your computer. This is the first step into your Nevora adventure.', 'Download FiveM'],
            ['Join Discord', 'Join our Discord and get to know the community. You will find the important information there and can connect with other players.', 'Join Discord'],
            ['Start FiveM', "Start FiveM and search for 'Nevora Roleplay' in the server list. Connect directly and experience real RP."],
            ['Create your character', 'Create your own unique character and start your entry into Nevora. Welcome!']
        ],
        aboutTitle: 'Shape a World With Creativity, Quality and Respect',
        aboutText: [
            'Whether you are new or have been playing on the server for a long time, every person is invited to shape this world with us. Nevora lives through you, your stories, your characters and your passion.',
            'If you are looking for authentic roleplay, a community that values quality over quantity and a place where your decisions have consequences, you are exactly where you should be.'
        ],
        aboutButtons: ['Join now', 'Read philosophy'],
        footer: {
            about: 'A FiveM roleplay project for authentic stories and respectful community play.',
            headings: ['Nevora Roleplay', 'Links', 'Community'],
            links: ['Philosophy', 'Features', 'Join'],
            bottom: '© 2026 Nevora Roleplay. All rights reserved. | Created with passion for authentic RP'
        },
        settings: {
            kicker: 'Nevora',
            title: 'Settings',
            open: 'Settings',
            close: 'Close settings',
            tabs: {
                cookies: 'Cookies',
                appearance: 'Appearance',
                language: 'Language'
            },
            cookies: {
                title: 'Cookie settings',
                description: 'Choose which cookies Nevora may store. Required cookies stay active so the page can work correctly.',
                necessaryTitle: 'Required cookies',
                necessaryText: 'Core functions, language and security state',
                analyticalTitle: 'Analytics cookies',
                analyticalText: 'Helps us improve the website',
                comfortTitle: 'Comfort cookies',
                comfortText: 'Stores your preferences',
                save: 'Save selection',
                accept: 'Accept all',
                status: {
                    saved: 'Cookie selection saved.',
                    accepted: 'All optional cookies enabled.',
                    updated: 'Cookie selection updated.'
                }
            },
            theme: {
                title: 'Appearance',
                description: 'Switch the site from black to white or return to the dark design.',
                dark: 'Black',
                light: 'White',
                chooserLabel: 'Choose design'
            },
            language: {
                title: 'Language',
                description: 'Choose the language of the page.',
                label: 'Select language'
            }
        },
        scrollTop: 'Back to top',
        mobileOpen: 'Open menu',
        mobileClose: 'Close menu'
    }
};

// ==================== HELPERS ====================
function getCopy() {
    return copy[currentLanguage] || copy.de;
}

function setText(selectorOrElement, value) {
    const element = typeof selectorOrElement === 'string' ? document.querySelector(selectorOrElement) : selectorOrElement;

    if (element) {
        element.textContent = value;
    }
}

function setHtml(selectorOrElement, value) {
    const element = typeof selectorOrElement === 'string' ? document.querySelector(selectorOrElement) : selectorOrElement;

    if (element) {
        element.innerHTML = value;
    }
}

function setListText(selector, values) {
    document.querySelectorAll(selector).forEach((element, index) => {
        if (values[index] !== undefined) {
            element.textContent = values[index];
        }
    });
}

function setIconButtonText(selector, label) {
    const button = document.querySelector(selector);

    if (!button) {
        return;
    }

    const textNode = Array.from(button.childNodes).find((node) => {
        return node.nodeType === Node.TEXT_NODE && node.textContent.trim().length > 0;
    });

    if (textNode) {
        textNode.textContent = ` ${label}`;
    } else {
        button.appendChild(document.createTextNode(` ${label}`));
    }
}

function updateBodyScrollLock() {
    const settingsOpen = settingsBackdrop?.classList.contains('active');
    const mobileOpen = mobileMenu?.classList.contains('active');
    body.style.overflow = settingsOpen || mobileOpen ? 'hidden' : '';
}

// ==================== SCROLL TO TOP ====================
const scrollToTopBtn = document.createElement('button');
scrollToTopBtn.className = 'scroll-to-top';
scrollToTopBtn.type = 'button';
scrollToTopBtn.innerHTML = '&uarr;';
document.body.appendChild(scrollToTopBtn);

scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

brandReload?.addEventListener('click', () => {
    window.location.reload();
});

// ==================== LANGUAGE ====================
function applyLanguage(language) {
    currentLanguage = copy[language] ? language : 'de';
    const text = getCopy();

    setStored(storageKeys.language, currentLanguage);
    document.documentElement.lang = currentLanguage;
    document.title = text.documentTitle;

    setListText('.nav-link', text.nav);
    setListText('.mobile-nav-link', text.nav);
    setHtml('.hero-title', text.heroTitle);
    setText('.hero-subtitle', text.heroSubtitle);
    setListText('.hero-buttons .btn', text.heroButtons);

    setText('#philosophy .section-title', text.philosophyTitle);
    setText('#philosophy .section-subtitle', text.philosophySubtitle);
    document.querySelectorAll('.philosophy-card').forEach((card, index) => {
        const item = text.philosophyCards[index];

        if (item) {
            setText(card.querySelector('h3'), item[0]);
            setText(card.querySelector('p'), item[1]);
        }
    });

    setText('#features .section-title', text.featuresTitle);
    document.querySelectorAll('.feature-card').forEach((card, index) => {
        const item = text.features[index];

        if (item) {
            setText(card.querySelector('.feature-card_title'), item[0]);
            setText(card.querySelector('.feature-card_paragraph'), item[1]);
            setText(card.querySelector('.feature-description'), item[2]);
        }
    });

    setText('.world-section .section-title', text.worldTitle);
    setText('.world-section .section-subtitle-large', text.worldSubtitle);
    setText('.world-description', text.worldText);

    setText('#join .section-title', text.joinTitle);
    setText('#join .section-subtitle', text.joinSubtitle);
    document.querySelectorAll('.step-card').forEach((card, index) => {
        const item = text.steps[index];

        if (item) {
            setText(card.querySelector('h3'), item[0]);
            setText(card.querySelector('p'), item[1]);
            setText(card.querySelector('a'), item[2] || '');
        }
    });

    setText('#about .section-title', text.aboutTitle);
    setListText('#about .about-text', text.aboutText);
    setListText('#about .about-buttons .btn', text.aboutButtons);

    setListText('.footer-section h4', text.footer.headings);
    setText('.footer-section p', text.footer.about);
    setListText('.footer-section:nth-child(2) a', text.footer.links);
    setText('.footer-bottom p', text.footer.bottom);

    setText('.settings-kicker', text.settings.kicker);
    setText('#settingsTitle', text.settings.title);
    setText('.settings-nav-btn span', text.settings.open);
    settingsBtn?.setAttribute('title', text.settings.open);
    settingsBtn?.setAttribute('aria-label', text.settings.open);
    settingsClose?.setAttribute('aria-label', text.settings.close);
    setIconButtonText('[data-settings-tab="cookies"]', text.settings.tabs.cookies);
    setIconButtonText('[data-settings-tab="appearance"]', text.settings.tabs.appearance);
    setIconButtonText('[data-settings-tab="language"]', text.settings.tabs.language);

    setText('#settingsCookies h3', text.settings.cookies.title);
    setText('#settingsCookies .settings-description', text.settings.cookies.description);
    const cookieRows = document.querySelectorAll('#settingsCookies .settings-switch-row');
    const cookieRowText = [
        [text.settings.cookies.necessaryTitle, text.settings.cookies.necessaryText],
        [text.settings.cookies.analyticalTitle, text.settings.cookies.analyticalText],
        [text.settings.cookies.comfortTitle, text.settings.cookies.comfortText]
    ];
    cookieRows.forEach((row, index) => {
        setText(row.querySelector('strong'), cookieRowText[index][0]);
        setText(row.querySelector('small'), cookieRowText[index][1]);
    });
    setText('#saveCookieSettings', text.settings.cookies.save);
    setText('#acceptAllCookies', text.settings.cookies.accept);

    setText('#settingsAppearance h3', text.settings.theme.title);
    setText('#settingsAppearance .settings-description', text.settings.theme.description);
    setText('[data-theme="dark"]', text.settings.theme.dark);
    setText('[data-theme="light"]', text.settings.theme.light);
    document.querySelector('.theme-choice-group')?.setAttribute('aria-label', text.settings.theme.chooserLabel);

    setText('#settingsLanguage h3', text.settings.language.title);
    setText('#settingsLanguage .settings-description', text.settings.language.description);
    setText('.select-label', text.settings.language.label);

    if (languageSelect) {
        languageSelect.value = currentLanguage;
    }

    mobileMenuBtn?.setAttribute('aria-label', mobileMenu?.classList.contains('active') ? text.mobileClose : text.mobileOpen);
    scrollToTopBtn.setAttribute('aria-label', text.scrollTop);
    applyTheme(currentTheme);
    setCookieStatus(cookieStatusKey);
}

languageSelect?.addEventListener('change', (event) => {
    applyLanguage(event.target.value);
});

// ==================== THEME ====================
function applyTheme(theme) {
    currentTheme = theme === 'light' ? 'light' : 'dark';
    const text = getCopy();

    body.classList.toggle('light-mode', currentTheme === 'light');
    setStored(storageKeys.theme, currentTheme);
    setStored('darkMode', String(currentTheme === 'dark'));

    themeChoices.forEach((choice) => {
        const active = choice.dataset.theme === currentTheme;
        choice.classList.toggle('active', active);
        choice.setAttribute('aria-pressed', String(active));
    });

}

themeChoices.forEach((choice) => {
    choice.addEventListener('click', () => {
        applyTheme(choice.dataset.theme);
    });
});

// ==================== SETTINGS MODAL ====================
function showSettingsPanel(panelName) {
    settingsTabs.forEach((tab) => {
        const active = tab.dataset.settingsTab === panelName;
        tab.classList.toggle('active', active);
        tab.setAttribute('aria-selected', String(active));
    });

    settingsPanels.forEach((panel) => {
        const active = panel.dataset.settingsPanel === panelName;
        panel.classList.toggle('active', active);
        panel.hidden = !active;
    });
}

function openSettings(panelName = 'cookies') {
    settingsBackdrop?.classList.add('active');
    settingsBackdrop?.setAttribute('aria-hidden', 'false');
    settingsBtn?.setAttribute('aria-expanded', 'true');
    showSettingsPanel(panelName);
    updateBodyScrollLock();
    settingsClose?.focus();
}

function closeSettings() {
    settingsBackdrop?.classList.remove('active');
    settingsBackdrop?.setAttribute('aria-hidden', 'true');
    settingsBtn?.setAttribute('aria-expanded', 'false');
    updateBodyScrollLock();
    settingsBtn?.focus();
}

settingsBtn?.addEventListener('click', () => {
    if (settingsBackdrop?.classList.contains('active')) {
        closeSettings();
    } else {
        openSettings();
    }
});

settingsClose?.addEventListener('click', closeSettings);

settingsBackdrop?.addEventListener('click', (event) => {
    if (event.target === settingsBackdrop) {
        closeSettings();
    }
});

settingsTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
        showSettingsPanel(tab.dataset.settingsTab);
    });
});

// ==================== COOKIE SETTINGS ====================
function syncCookieInputs() {
    if (analyticalCookies) {
        analyticalCookies.checked = cookieSettings.analytical;
    }

    if (comfortCookies) {
        comfortCookies.checked = cookieSettings.comfort;
    }
}

function setCookieStatus(statusKey) {
    cookieStatusKey = statusKey || '';

    if (!cookieStatus) {
        return;
    }

    cookieStatus.textContent = cookieStatusKey ? getCopy().settings.cookies.status[cookieStatusKey] : '';
}

function saveCookieSettings(settings, statusKey) {
    cookieSettings = {
        analytical: Boolean(settings.analytical),
        comfort: Boolean(settings.comfort)
    };

    setStored(storageKeys.cookies, JSON.stringify(cookieSettings));
    setStored('analyticalCookies', String(cookieSettings.analytical));
    setStored('comfortCookies', String(cookieSettings.comfort));
    syncCookieInputs();
    setCookieStatus(statusKey);
}

analyticalCookies?.addEventListener('change', () => {
    saveCookieSettings({
        analytical: analyticalCookies.checked,
        comfort: comfortCookies?.checked
    }, 'updated');
});

comfortCookies?.addEventListener('change', () => {
    saveCookieSettings({
        analytical: analyticalCookies?.checked,
        comfort: comfortCookies.checked
    }, 'updated');
});

saveCookieSettingsBtn?.addEventListener('click', () => {
    saveCookieSettings({
        analytical: analyticalCookies?.checked,
        comfort: comfortCookies?.checked
    }, 'saved');
});

acceptAllCookiesBtn?.addEventListener('click', () => {
    saveCookieSettings({
        analytical: true,
        comfort: true
    }, 'accepted');
});

// ==================== MOBILE MENU ====================
function setMobileMenu(open) {
    const text = getCopy();

    mobileMenuBtn?.classList.toggle('active', open);
    mobileMenu?.classList.toggle('active', open);
    mobileMenuBtn?.setAttribute('aria-expanded', String(open));
    mobileMenuBtn?.setAttribute('aria-label', open ? text.mobileClose : text.mobileOpen);
    updateBodyScrollLock();
}

mobileMenuBtn?.addEventListener('click', () => {
    setMobileMenu(!mobileMenuBtn.classList.contains('active'));
});

mobileNavLinks.forEach((link) => {
    link.addEventListener('click', () => {
        setMobileMenu(false);
    });
});

// ==================== PRIMARY BUTTONS ====================
document.querySelectorAll('[data-action]').forEach((button) => {
    button.addEventListener('click', () => {
        const action = button.dataset.action;

        if (action === 'discord') {
            window.open('https://discord.gg/nevora', '_blank', 'noopener');
            return;
        }

        const target = document.getElementById(action);

        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ==================== SMOOTH LINK NAVIGATION ====================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
        const href = anchor.getAttribute('href');
        const target = href && href !== '#' ? document.querySelector(href) : null;

        if (target) {
            event.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ==================== SCROLL BEHAVIOR ====================
function updateScrollEffects() {
    if (navbar) {
        navbar.style.boxShadow = window.scrollY > 100 ? '0 5px 20px rgba(255, 110, 196, 0.1)' : 'none';
    }

    scrollToTopBtn.classList.toggle('visible', window.scrollY > 300);
    updateActiveNavigation();
}

function updateActiveNavigation() {
    const sections = document.querySelectorAll('section[id]');
    let current = '';

    sections.forEach((section) => {
        if (window.scrollY + 220 >= section.offsetTop) {
            current = section.id;
        }
    });

    navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
}

window.addEventListener('scroll', updateScrollEffects, { passive: true });

// ==================== REVEAL ANIMATIONS ====================
const revealTargets = document.querySelectorAll('.philosophy-card, .feature-card, .step-card, .about-content');

if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealTargets.forEach((target) => observer.observe(target));
} else {
    revealTargets.forEach((target) => target.classList.add('fade-in'));
}

// ==================== HERO PARALLAX ====================
const heroElements = document.querySelectorAll('.hero-bg-element');

window.addEventListener('mousemove', (event) => {
    if (window.innerWidth <= 768) {
        return;
    }

    const x = (event.clientX / window.innerWidth) * 20 - 10;
    const y = (event.clientY / window.innerHeight) * 20 - 10;

    heroElements.forEach((element, index) => {
        element.style.transform = `translate(${x * (index + 1) * 0.5}px, ${y * (index + 1) * 0.5}px)`;
    });
});

// ==================== KEYBOARD NAVIGATION ====================
document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') {
        return;
    }

    if (settingsBackdrop?.classList.contains('active')) {
        closeSettings();
        return;
    }

    if (mobileMenuBtn?.classList.contains('active')) {
        setMobileMenu(false);
    }
});

// ==================== INIT ====================
syncCookieInputs();
showSettingsPanel('cookies');
applyLanguage(currentLanguage);
applyTheme(currentTheme);
updateScrollEffects();

console.log('%cNevora Roleplay geladen', 'font-size: 18px; color: #ff6ec4; font-weight: bold;');
console.log('%cAuthentisches RP mit Niveau', 'font-size: 13px; color: #7873f5;');
