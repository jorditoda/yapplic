import { apps } from "./data/apps";

export const locales = ["en", "es", "ca"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

/** Short labels used by the language switcher in the header. */
export const localeNames: Record<Locale, string> = {
  en: "EN",
  es: "ES",
  ca: "CA",
};

/** Language names shown in the language menu, each in its own language. */
export const localeFullNames: Record<Locale, string> = {
  en: "English",
  es: "Español",
  ca: "Català",
};

/** Accessible names announced when switching language. */
export const localeSwitchLabels: Record<Locale, string> = {
  en: "View in English",
  es: "Ver en español",
  ca: "Veure en català",
};

const en = {
  "strip.prev": "Previous apps",
  "strip.next": "More apps",
  "live.trombone": "Tap to play",
  "live.hold": "Hold the circle and don't let go",
  "live.holdIdle": "Hold",
  "live.record": "Your record",
  "live.count": "Add one",
  "live.reset": "Reset",
  "live.try": "This screen works. Try it.",
  "qr.hint": "Scan it with your phone",
  "qr.alt": "QR code to download {title}",
  "store.androidOnly": "Android only",
  "app.retired": "No longer in the stores",
  "app.soon": "Coming soon to Google Play",
  "meta.title": "Yapplic: iPhone and Android apps by Jordi Toda",
  "meta.description":
    "Yapplic is the portfolio of Jordi Toda — simple, fast and delightful mobile apps: {apps}.",
  "nav.apps": "Apps",
  "nav.about": "About",
  "lang.label": "Language",
  "theme.toggle": "Switch colour theme",
  "link.newTab": " (opens in a new tab)",
  "meta.ogImageAlt": "Yapplic — Simple, fast and delightful mobile apps",
  "meta.jobTitle": "Mobile app developer",
  "meta.appsList": "Yapplic apps",
  "app.screenshotAlt": "{title} app screenshot",
  "hero.tagline": "Small apps, handmade in Riudoms.",
  "hero.sub": "I'm Jordi, a mobile developer. These are the apps I've built for iOS and Android.",
  "hero.appsNav": "Apps",
  "app.cta": "Learn more about {title}",
  "store.appStore": "Download on the App Store",
  "store.playStore": "Get it on Google Play",
  "footer.made": "Made with ❤️ in Riudoms",
  "footer.donate": "Buy me a beer",
  "about.title": "About — Yapplic",
  "about.description":
    "About Jordi Toda — an engineer focused on building simple, fast and delightful mobile apps with Swift, Kotlin and Flutter.",
  "about.heading": "About Me",
  "about.lead":
    "I'm Jordi Toda, an engineer from Riudoms who builds small mobile apps in his spare time.",
  "about.who.title": "Who I am",
  "about.who.body":
    "I like apps that do one thing and do it well. Some are useful, like Dosi or Rally HUD; others are just for laughs, like Sad Trombone or PointerPointer.",
  "about.what.title": "What I do",
  "about.what.items": [
    "Design and build mobile apps for iOS and Android",
    "Create minimal and intuitive user interfaces",
    "Focus on performance, clarity and smooth interactions",
    "Develop small, focused apps that solve real problems",
  ],
  "about.tech.title": "Technologies",
  "about.cta.apps": "See the apps",
  "nav.privacy": "Privacy",
  "cookies.settings": "Cookie settings",
  "cookies.label": "Cookies",
  "cookies.text":
    "Can I use Google Analytics cookies to count visits and see which apps interest people? If you say no, the site works just the same.",
  "cookies.accept": "Accept",
  "cookies.reject": "Reject",
  "privacy.title": "Privacy — Yapplic",
  "privacy.description": "What data yapplic.com collects, what for, and how to change your mind.",
  "privacy.heading": "Privacy",
  "privacy.lead": "This site only measures visits if you say yes. Nothing from Google loads before that.",
  "privacy.updated": "Last updated: 24 December 2026",
  "privacy.who.title": "Who is responsible",
  "privacy.who.body": [
    "Jordi Toda, from Riudoms (Spain), is responsible for this site. For anything about your data, write to me on LinkedIn.",
  ],
  "privacy.collect.title": "What is collected if you accept",
  "privacy.collect.body": [
    "Google Analytics records the pages you visit, how you got here, your approximate location, and your device, browser and language. I use it only to know how many people visit the site and what interests them. The legal basis is your consent.",
    "Advertising cookies stay off. Google Ads, which is linked to this Analytics account, is also told about the visit, but without cookies and without permission to use it to personalise ads.",
  ],
  "privacy.cookies.title": "Cookies",
  "privacy.cookies.body": [
    "_ga and _ga_RSYFJMWDDQ, from Google Analytics, tell one visitor from another. They last up to 2 years and are only saved if you accept.",
  ],
  "privacy.browser.title": "What stays in your browser",
  "privacy.browser.body": [
    "Your answer about cookies and the colour theme you choose are saved in your browser. They are not sent to me. I ask about cookies again after 12 months.",
  ],
  "privacy.recipients.title": "Who receives the data",
  "privacy.recipients.body": [
    "Google processes the Analytics data and may do so in the United States, under the EU-US Data Privacy Framework. Detailed data is kept for up to 14 months after your last visit.",
    "The site is hosted on GitHub Pages. GitHub receives your IP address to serve the pages and for security, whether or not you accept cookies.",
  ],
  "privacy.rights.title": "Your rights",
  "privacy.rights.body": [
    "You can change your mind at any time with the button below; if you reject, the Analytics cookies are deleted. You can also ask to see, correct or delete your data, or to limit or object to its use, and you can complain to the Spanish Data Protection Agency (aepd.es).",
  ],
  "privacy.apps.title": "The apps",
  "privacy.apps.body": [
    "This page is only about yapplic.com, not the apps.",
  ],
  "notFound.title": "Page not found — Yapplic",
  "notFound.description": "The page you are looking for does not exist.",
  "notFound.heading": "404 — Page not found",
  "notFound.body": "The page you are looking for does not exist.",
  "notFound.bodyAlt": "La página que buscas no existe.",
  "notFound.cta": "Back to portfolio",
} satisfies Record<string, string | string[]>;

type Dictionary = typeof en;

const es: Dictionary = {
  "strip.prev": "Apps anteriores",
  "strip.next": "Más apps",
  "live.trombone": "Toca para que suene",
  "live.hold": "Mantén el círculo y no lo sueltes",
  "live.holdIdle": "Aguanta",
  "live.record": "Tu récord",
  "live.count": "Sumar uno",
  "live.reset": "Reiniciar",
  "live.try": "Esta pantalla funciona. Pruébala.",
  "qr.hint": "Escanéalo con el móvil",
  "qr.alt": "Código QR para descargar {title}",
  "store.androidOnly": "Solo para Android",
  "app.retired": "Ya no está en las tiendas",
  "app.soon": "Próximamente en Google Play",
  "meta.title": "Yapplic: apps para iPhone y Android de Jordi Toda",
  "meta.description":
    "Yapplic es el portfolio de Jordi Toda — apps móviles simples, rápidas y encantadoras: {apps}.",
  "nav.apps": "Apps",
  "nav.about": "Sobre mí",
  "lang.label": "Idioma",
  "theme.toggle": "Cambiar el tema de color",
  "link.newTab": " (se abre en una pestaña nueva)",
  "meta.ogImageAlt": "Yapplic — Apps móviles simples, rápidas y encantadoras",
  "meta.jobTitle": "Desarrollador de apps móviles",
  "meta.appsList": "Apps de Yapplic",
  "app.screenshotAlt": "Captura de pantalla de {title}",
  "hero.tagline": "Apps pequeñas, hechas\u00a0a\u00a0mano en Riudoms.",
  "hero.sub": "Soy Jordi, desarrollador móvil. Estas son las apps que he creado para iOS y Android.",
  "hero.appsNav": "Apps",
  "app.cta": "Más sobre {title}",
  "store.appStore": "Descargar en el App Store",
  "store.playStore": "Disponible en Google Play",
  "footer.made": "Hecho con ❤️ en Riudoms",
  "footer.donate": "Invítame una cerveza",
  "about.title": "Sobre mí — Yapplic",
  "about.description":
    "Sobre Jordi Toda — un ingeniero centrado en crear apps móviles simples, rápidas y encantadoras con Swift, Kotlin y Flutter.",
  "about.heading": "Sobre mí",
  "about.lead":
    "Soy Jordi Toda, un ingeniero de Riudoms que crea pequeñas apps móviles en su tiempo libre.",
  "about.who.title": "Quién soy",
  "about.who.body":
    "Me gustan las apps que hacen una sola cosa y la hacen bien. Algunas son útiles, como Dosi o Rally HUD; otras son solo para reír, como Sad Trombone o PointerPointer.",
  "about.what.title": "Qué hago",
  "about.what.items": [
    "Diseño y desarrollo apps móviles para iOS y Android",
    "Creo interfaces mínimas e intuitivas",
    "Me centro en el rendimiento, la claridad y las interacciones fluidas",
    "Desarrollo apps pequeñas y enfocadas que resuelven problemas reales",
  ],
  "about.tech.title": "Tecnologías",
  "about.cta.apps": "Ver las apps",
  "nav.privacy": "Privacidad",
  "cookies.settings": "Configurar cookies",
  "cookies.label": "Cookies",
  "cookies.text":
    "¿Puedo usar cookies de Google Analytics para contar las visitas y ver qué apps interesan? Si dices que no, la web funciona igual.",
  "cookies.accept": "Aceptar",
  "cookies.reject": "Rechazar",
  "privacy.title": "Privacidad — Yapplic",
  "privacy.description": "Qué datos recoge yapplic.com, para qué y cómo cambiar de opinión.",
  "privacy.heading": "Privacidad",
  "privacy.lead": "Esta web solo mide las visitas si dices que sí. Antes de eso no se carga nada de Google.",
  "privacy.updated": "Última actualización: 24 de diciembre de 2026",
  "privacy.who.title": "Quién es el responsable",
  "privacy.who.body": [
    "Jordi Toda, de Riudoms (España), es el responsable de esta web. Para cualquier cosa sobre tus datos, escríbeme por LinkedIn.",
  ],
  "privacy.collect.title": "Qué se recoge si aceptas",
  "privacy.collect.body": [
    "Google Analytics registra las páginas que visitas, cómo has llegado, tu ubicación aproximada y tu dispositivo, navegador e idioma. Lo uso solo para saber cuánta gente visita la web y qué le interesa. La base legal es tu consentimiento.",
    "Las cookies de publicidad están desactivadas. Google Ads, vinculado a esta cuenta de Analytics, también recibe un aviso de la visita, pero sin cookies y sin permiso para usarlo para personalizar anuncios.",
  ],
  "privacy.cookies.title": "Cookies",
  "privacy.cookies.body": [
    "_ga y _ga_RSYFJMWDDQ, de Google Analytics, distinguen a un visitante de otro. Duran hasta 2 años y solo se guardan si aceptas.",
  ],
  "privacy.browser.title": "Qué se queda en tu navegador",
  "privacy.browser.body": [
    "Tu respuesta sobre las cookies y el tema de color que elijas se guardan en tu navegador. No se me envían. Vuelvo a preguntar por las cookies al cabo de 12 meses.",
  ],
  "privacy.recipients.title": "Quién recibe los datos",
  "privacy.recipients.body": [
    "Google trata los datos de Analytics y puede hacerlo en Estados Unidos, bajo el Marco de Privacidad de Datos UE-EE. UU. Los datos detallados se conservan hasta 14 meses después de tu última visita.",
    "La web está alojada en GitHub Pages. GitHub recibe tu dirección IP para servir las páginas y por seguridad, aceptes o no las cookies.",
  ],
  "privacy.rights.title": "Tus derechos",
  "privacy.rights.body": [
    "Puedes cambiar de opinión cuando quieras con el botón de abajo; si rechazas, se borran las cookies de Analytics. También puedes pedir ver, corregir o borrar tus datos, o limitar su uso u oponerte a él, y puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).",
  ],
  "privacy.apps.title": "Las apps",
  "privacy.apps.body": [
    "Esta página habla solo de yapplic.com, no de las apps.",
  ],
  "notFound.title": "Página no encontrada — Yapplic",
  "notFound.description": "La página que buscas no existe.",
  "notFound.heading": "404 — Página no encontrada",
  "notFound.body": "La página que buscas no existe.",
  "notFound.bodyAlt": "The page you are looking for does not exist.",
  "notFound.cta": "Volver al portfolio",
};

const ca: Dictionary = {
  "strip.prev": "Apps anteriors",
  "strip.next": "Més apps",
  "live.trombone": "Toca perquè soni",
  "live.hold": "Mantén el dit al cercle i no el deixis anar",
  "live.holdIdle": "Aguanta",
  "live.record": "El teu rècord",
  "live.count": "Sumar-ne un",
  "live.reset": "Reiniciar",
  "live.try": "Aquesta pantalla funciona. Prova-la.",
  "qr.hint": "Escaneja'l amb el mòbil",
  "qr.alt": "Codi QR per descarregar {title}",
  "store.androidOnly": "Només per a Android",
  "app.retired": "Ja no és a les botigues",
  "app.soon": "Pròximament a Google Play",
  "meta.title": "Yapplic: apps per a iPhone i Android de Jordi Toda",
  "meta.description":
    "Yapplic és el portfolio de Jordi Toda — apps mòbils simples, ràpides i encantadores: {apps}.",
  "nav.apps": "Apps",
  "nav.about": "Sobre mi",
  "lang.label": "Idioma",
  "theme.toggle": "Canviar el tema de color",
  "link.newTab": " (s'obre en una pestanya nova)",
  "meta.ogImageAlt": "Yapplic — Apps mòbils simples, ràpides i encantadores",
  "meta.jobTitle": "Desenvolupador d'apps mòbils",
  "meta.appsList": "Apps de Yapplic",
  "app.screenshotAlt": "Captura de pantalla de {title}",
  "hero.tagline": "Apps petites, fetes\u00a0a\u00a0mà a Riudoms.",
  "hero.sub": "Sóc en Jordi, desenvolupador mòbil. Aquestes són les apps que he creat per a iOS i Android.",
  "hero.appsNav": "Apps",
  "app.cta": "Més sobre {title}",
  "store.appStore": "Descarrega a l'App Store",
  "store.playStore": "Disponible a Google Play",
  "footer.made": "Fet amb ❤️ a Riudoms",
  "footer.donate": "Convida'm a una cervesa",
  "about.title": "Sobre mi — Yapplic",
  "about.description":
    "Sobre Jordi Toda — un enginyer centrat a crear apps mòbils simples, ràpides i encantadores amb Swift, Kotlin i Flutter.",
  "about.heading": "Sobre mi",
  "about.lead":
    "Sóc Jordi Toda, un enginyer de Riudoms que crea petites apps mòbils en el seu temps lliure.",
  "about.who.title": "Qui sóc",
  "about.who.body":
    "M'agraden les apps que fan una sola cosa i la fan bé. Algunes són útils, com Dosi o Rally HUD; d'altres són només per riure, com Sad Trombone o PointerPointer.",
  "about.what.title": "Què faig",
  "about.what.items": [
    "Disseny i desenvolupo apps mòbils per a iOS i Android",
    "Creo interfícies mínimes i intuïtives",
    "Em centro en el rendiment, la claredat i les interaccions fluides",
    "Desenvolupo apps petites i enfocades que resolen problemes reals",
  ],
  "about.tech.title": "Tecnologies",
  "about.cta.apps": "Veure les apps",
  "nav.privacy": "Privacitat",
  "cookies.settings": "Configurar les galetes",
  "cookies.label": "Galetes",
  "cookies.text":
    "Puc fer servir galetes de Google Analytics per comptar les visites i veure quines apps interessen? Si dius que no, la web funciona igual.",
  "cookies.accept": "Accepta",
  "cookies.reject": "Rebutja",
  "privacy.title": "Privacitat — Yapplic",
  "privacy.description": "Quines dades recull yapplic.com, per a què i com canviar d'opinió.",
  "privacy.heading": "Privacitat",
  "privacy.lead": "Aquesta web només mesura les visites si dius que sí. Abans d'això no es carrega res de Google.",
  "privacy.updated": "Última actualització: 24 de desembre de 2026",
  "privacy.who.title": "Qui n'és el responsable",
  "privacy.who.body": [
    "Jordi Toda, de Riudoms (Espanya), és el responsable d'aquesta web. Per a qualsevol cosa sobre les teves dades, escriu-me per LinkedIn.",
  ],
  "privacy.collect.title": "Què es recull si acceptes",
  "privacy.collect.body": [
    "Google Analytics registra les pàgines que visites, com hi has arribat, la teva ubicació aproximada i el teu dispositiu, navegador i idioma. Ho faig servir només per saber quanta gent visita la web i què li interessa. La base legal és el teu consentiment.",
    "Les galetes de publicitat estan desactivades. Google Ads, vinculat a aquest compte d'Analytics, també rep un avís de la visita, però sense galetes i sense permís per fer-lo servir per personalitzar anuncis.",
  ],
  "privacy.cookies.title": "Galetes",
  "privacy.cookies.body": [
    "_ga i _ga_RSYFJMWDDQ, de Google Analytics, distingeixen un visitant d'un altre. Duren fins a 2 anys i només es desen si acceptes.",
  ],
  "privacy.browser.title": "Què es queda al teu navegador",
  "privacy.browser.body": [
    "La teva resposta sobre les galetes i el tema de color que triïs es desen al teu navegador. No se m'envien. Torno a preguntar per les galetes al cap de 12 mesos.",
  ],
  "privacy.recipients.title": "Qui rep les dades",
  "privacy.recipients.body": [
    "Google tracta les dades d'Analytics i pot fer-ho als Estats Units, sota el Marc de Privacitat de Dades UE-EUA. Les dades detallades es conserven fins a 14 mesos després de la teva última visita.",
    "La web està allotjada a GitHub Pages. GitHub rep la teva adreça IP per servir les pàgines i per seguretat, tant si acceptes les galetes com si no.",
  ],
  "privacy.rights.title": "Els teus drets",
  "privacy.rights.body": [
    "Pots canviar d'opinió quan vulguis amb el botó de sota; si rebutges, s'esborren les galetes d'Analytics. També pots demanar veure, corregir o esborrar les teves dades, o limitar-ne l'ús o oposar-t'hi, i pots reclamar davant l'Agència Espanyola de Protecció de Dades (aepd.es).",
  ],
  "privacy.apps.title": "Les apps",
  "privacy.apps.body": [
    "Aquesta pàgina parla només de yapplic.com, no de les apps.",
  ],
  "notFound.title": "Pàgina no trobada — Yapplic",
  "notFound.description": "La pàgina que busques no existeix.",
  "notFound.heading": "404 — Pàgina no trobada",
  "notFound.body": "La pàgina que busques no existeix.",
  "notFound.bodyAlt": "The page you are looking for does not exist.",
  "notFound.cta": "Tornar al portfolio",
};

export const ui: Record<Locale, Dictionary> = { en, es, ca };

/** Keys whose value is a plain string (excludes lists such as `about.what.items`). */
type StringKeyOf<T> = {
  [K in keyof T]: T[K] extends string ? K : never;
}[keyof T];

/** App titles joined with the locale's "and" (e.g. "A, B and C"). */
function appNames(lang: Locale): string {
  return new Intl.ListFormat(lang === "en" ? "en-GB" : lang, {
    style: "long",
    type: "conjunction",
  }).format(apps.map((app) => app.title));
}

/** Convenience helper: `const t = useTranslations(lang)` then `t("nav.home")`. */
export function useTranslations(lang: Locale) {
  return (key: StringKeyOf<Dictionary>): string =>
    ui[lang][key].replace("{apps}", () => appNames(lang));
}

/** Prefix a site-relative path with the locale (English has no prefix). */
export function localePath(lang: Locale, path = "/"): string {
  if (lang === defaultLocale) return path;
  return path === "/" ? `/${lang}/` : `/${lang}${path}`;
}

/** Remove a leading locale segment (`/es/about` -> `/about`, `/es` -> `/`). */
export function stripLocale(pathname: string): string {
  for (const locale of locales) {
    if (locale === defaultLocale) continue;
    if (pathname === `/${locale}`) return "/";
    if (pathname.startsWith(`/${locale}/`)) return pathname.slice(locale.length + 1);
  }
  return pathname;
}
