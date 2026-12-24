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
  "app.retired": "No longer in the stores",
  "toy.lead": "Each one does a single thing. Try them right here.",
  "toy.trombone": "Tap the cat",
  "toy.pointer": "Move, or tap anywhere",
  "toy.hold": "Press and don't let go",
  "toy.dosi": "Flip the card",
  "toy.rally": "Hold to speed up",
  "toy.like": "Get three in a row",
  "toy.vintage": "Count something",
  "toy.trombone.label": "Play the sad trombone",
  "toy.hold.start": "Hold",
  "toy.dosi.q": "Whoever says the first number in a negotiation often wins. Why?",
  "toy.dosi.a": "It's the anchoring effect: the first figure we hear becomes the reference point.",
  "toy.rally.button": "Accelerate",
  "toy.like.win": "Bingo!",
  "toy.like.cells": ["Grandpa naps", "Someone talks politics", "Photo of the food", "A cousin is late", "Wine gets spilled", "“So, when's the wedding?”", "Someone sings carols", "Ugly sweater", "Too much nougat"],
  "meta.title": "Yapplic - Portfolio",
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
  "notFound.title": "Page not found — Yapplic",
  "notFound.description": "The page you are looking for does not exist.",
  "notFound.heading": "404 — Page not found",
  "notFound.body": "The page you are looking for does not exist.",
  "notFound.bodyAlt": "La página que buscas no existe.",
  "notFound.cta": "Back to portfolio",
} satisfies Record<string, string | string[]>;

type Dictionary = typeof en;

const es: Dictionary = {
  "app.retired": "Ya no está en las tiendas",
  "toy.lead": "Cada una hace una sola cosa. Pruébalas aquí mismo.",
  "toy.trombone": "Toca el gato",
  "toy.pointer": "Muévete o toca donde quieras",
  "toy.hold": "Aprieta y no sueltes",
  "toy.dosi": "Gira la tarjeta",
  "toy.rally": "Mantén para acelerar",
  "toy.like": "Haz tres en raya",
  "toy.vintage": "Cuenta lo que quieras",
  "toy.trombone.label": "Tocar el trombón triste",
  "toy.hold.start": "Aguanta",
  "toy.dosi.q": "Quien dice el primer número en una negociación suele acabar ganando. ¿Por qué?",
  "toy.dosi.a": "Es el efecto ancla: la primera cifra que oímos se convierte en el punto de referencia.",
  "toy.rally.button": "Acelerar",
  "toy.like.win": "¡Bingo!",
  "toy.like.cells": ["El abuelo se duerme", "Alguien habla de política", "Foto de la comida", "Un primo llega tarde", "Se derrama el vino", "«¿Y la boda, para cuándo?»", "Alguien canta villancicos", "Jersey feo", "Sobra turrón"],
  "meta.title": "Yapplic - Portfolio",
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
  "notFound.title": "Página no encontrada — Yapplic",
  "notFound.description": "La página que buscas no existe.",
  "notFound.heading": "404 — Página no encontrada",
  "notFound.body": "La página que buscas no existe.",
  "notFound.bodyAlt": "The page you are looking for does not exist.",
  "notFound.cta": "Volver al portfolio",
};

const ca: Dictionary = {
  "app.retired": "Ja no és a les botigues",
  "toy.lead": "Cadascuna fa una sola cosa. Prova-les aquí mateix.",
  "toy.trombone": "Toca el gat",
  "toy.pointer": "Mou-te o toca on vulguis",
  "toy.hold": "Prem i no deixis anar",
  "toy.dosi": "Gira la targeta",
  "toy.rally": "Mantén premut per accelerar",
  "toy.like": "Fes tres en ratlla",
  "toy.vintage": "Compta el que vulguis",
  "toy.trombone.label": "Tocar el trombó trist",
  "toy.hold.start": "Aguanta",
  "toy.dosi.q": "Qui diu el primer número en una negociació sovint acaba guanyant. Per què?",
  "toy.dosi.a": "És l'efecte àncora: la primera xifra que sentim es converteix en el punt de referència.",
  "toy.rally.button": "Accelerar",
  "toy.like.win": "Bingo!",
  "toy.like.cells": ["L'avi s'adorm", "Algú parla de política", "Foto del menjar", "Un cosí arriba tard", "Es vessa el vi", "«I el casament, per quan?»", "Algú canta nadales", "Jersei lleig", "Sobra torró"],
  "meta.title": "Yapplic - Portfolio",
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
