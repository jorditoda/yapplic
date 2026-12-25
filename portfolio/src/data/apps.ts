import type { ImageMetadata } from "astro";
import type { Locale } from "../i18n";

import dosiIcon from "../assets/icons/dosi.png";
import rallyHudIcon from "../assets/icons/rallyhud.png";
import sadTromboneIcon from "../assets/icons/sadtrombone.png";
import pointerPointerIcon from "../assets/icons/pointerpointer.png";
import holdKingIcon from "../assets/icons/holdking.png";
import likeThisIcon from "../assets/icons/likethis.png";
import vintageCounterIcon from "../assets/icons/vintagecounter.png";
import reactionTimeIcon from "../assets/icons/reactiontime.png";

import dosiScreen from "../assets/screens/dosi-1.png";
import rallyHudScreen from "../assets/screens/rallyhud-1.png";
import sadTromboneScreen from "../assets/screens/sadtrombone-1.png";
import pointerPointerScreen from "../assets/screens/pointerpointer-1.png";
import holdKingScreen from "../assets/screens/holdking-1.png";
import holdKingScreenCa from "../assets/screens/holdking-1-ca.png";
import holdKingScreenEs from "../assets/screens/holdking-1-es.png";
import likeThisScreen from "../assets/screens/likethis-1.png";
import likeThisScreenCa from "../assets/screens/likethis-1-ca.png";
import likeThisScreenEs from "../assets/screens/likethis-1-es.png";
import vintageCounterScreen from "../assets/screens/vintagecounter-1.png";
import reactionTimeScreen from "../assets/screens/reactiontime-go.png";
import reactionTimeScreenCa from "../assets/screens/reactiontime-go-ca.png";
import reactionTimeScreenEs from "../assets/screens/reactiontime-go-es.png";

type Platform = "ios" | "android";

export interface App {
  /** kebab-case; used as the section anchor (/#dosi) */
  id: string;
  /** Soft colour taken from the app itself; behind it in the strip and in its section */
  soft: string;
  title: string;
  /** schema.org application type */
  category: string;
  /** One sentence, shown under the title */
  tagline: Record<Locale, string>;
  /** One or two more sentences */
  details: Record<Locale, string>;
  platforms: Platform[];
  appStore?: string;
  playStore?: string;
  /** Not published yet: says so instead of showing store badges. Remove once a store link is set */
  soon?: boolean;
  /** Own landing page; without it no «Learn more» link is shown */
  link?: string;
  /** Same page in other languages, where it has its own address */
  localLinks?: Partial<Record<Locale, string>>;
  icon: ImageMetadata;
  screenshot: ImageMetadata;
  /** Same screen in other languages, where there is one */
  localScreenshots?: Partial<Record<Locale, ImageMetadata>>;
}

/** Array order is page order. */
export const apps: App[] = [
  {
    id: "dosi",
    soft: "#FFE0CB",
    title: "Dosi",
    category: "EducationalApplication",
    tagline: {
      en: "A daily dose to understand people better.",
      es: "Una dosis diaria para entender mejor a la gente.",
      ca: "Una dosi diària per entendre millor la gent.",
    },
    details: {
      en: "Short 20–30 second cards on negotiation, psychology and communication, with spaced review so the ideas actually stick.",
      es: "Tarjetas de 20–30 segundos sobre negociación, psicología y comunicación, con repaso espaciado para que las ideas se queden.",
      ca: "Targetes de 20–30 segons sobre negociació, psicologia i comunicació, amb repàs espaiat perquè les idees es quedin.",
    },
    platforms: ["ios", "android"],
    appStore: "https://apps.apple.com/us/app/dosi/id6825965689",
    playStore: "https://play.google.com/store/apps/details?id=com.stormfkrs.dosi",
    link: "https://dosi.yapplic.com",
    icon: dosiIcon,
    screenshot: dosiScreen,
  },
  {
    id: "rally-hud",
    soft: "#D3EAFB",
    title: "Rally HUD",
    category: "SportsApplication",
    tagline: {
      en: "Speed, G-forces and segment times on your windscreen.",
      es: "Velocidad, fuerzas G y tiempos por tramo en tu parabrisas.",
      ca: "Velocitat, forces G i temps per tram al parabrisa.",
    },
    details: {
      en: "Pick or trace a segment, drive it with the HUD and see where you gained or lost time. Works offline, free, no account needed.",
      es: "Elige o traza un tramo, recórrelo con el HUD y mira dónde has ganado o perdido tiempo. Funciona sin conexión, gratis y sin cuenta.",
      ca: "Tria o traça un tram, fes-lo amb el HUD i mira on has guanyat o perdut temps. Funciona sense connexió, gratis i sense compte.",
    },
    platforms: ["ios", "android"],
    appStore: "https://apps.apple.com/us/app/rally-hud/id6739874068",
    playStore: "https://play.google.com/store/apps/details?id=com.stormfkrs.rally_hud",
    link: "https://rallyhud.yapplic.com",
    icon: rallyHudIcon,
    screenshot: rallyHudScreen,
  },
  {
    id: "sad-trombone",
    soft: "#FFEFB8",
    title: "Sad Trombone",
    category: "EntertainmentApplication",
    tagline: {
      en: "The classic fail sound, one tap away.",
      es: "El clásico sonido de fracaso, a un toque.",
      ca: "El clàssic so de fracàs, a un toc.",
    },
    details: {
      en: 'Tap the cat and play the legendary "wah wah wah". Swipe for more: 10 sounds, each with its own cat, ready to share with friends.',
      es: "Toca el gato y suena el legendario «wah wah wah». Desliza para ver más: 10 sonidos, cada uno con su gato, listos para compartir con los amigos.",
      ca: "Toca el gat i sona el llegendari «wah wah wah». Llisca per veure'n més: 10 sons, cadascun amb el seu gat, a punt per compartir amb els amics.",
    },
    platforms: ["ios", "android"],
    appStore: "https://apps.apple.com/us/app/sad-trombone/id6742681740",
    playStore: "https://play.google.com/store/apps/details?id=com.stormfkrs.sadtrombone",
    link: "https://sadtrombone.yapplic.com",
    icon: sadTromboneIcon,
    screenshot: sadTromboneScreen,
  },
  {
    id: "pointerpointer",
    soft: "#D6F0DF",
    title: "PointerPointer",
    category: "GameApplication",
    tagline: {
      en: "Tap anywhere and someone points right at it.",
      es: "Toca donde quieras y alguien te señalará justo ahí.",
      ca: "Toca on vulguis i algú t'assenyalarà just allà.",
    },
    details: {
      en: "A silly photo game: look for the trickiest spot on the screen and find the person pointing at your finger.",
      es: "Un juego de fotos absurdo: busca el punto más difícil de la pantalla y encuentra a quien señala tu dedo.",
      ca: "Un joc de fotos absurd: busca el punt més difícil de la pantalla i troba qui assenyala el teu dit.",
    },
    platforms: ["ios", "android"],
    // Removed from both stores. Its landing page only offers downloads, so it is not linked either.
    icon: pointerPointerIcon,
    screenshot: pointerPointerScreen,
  },
  {
    id: "hold-king",
    soft: "#D3DCFF",
    title: "Hold King",
    category: "GameApplication",
    tagline: {
      en: "How long can you hold without letting go?",
      es: "¿Cuánto aguantas sin soltar el dedo?",
      ca: "Quant aguantes sense deixar anar el dit?",
    },
    details: {
      en: "Press the red button and hold while the screen heats up. Beat your record, climb the world ranking or challenge your friends to a duel on the same phone.",
      es: "Pulsa el botón rojo y aguanta mientras la pantalla se calienta. Supera tu récord, sube en el ranking mundial o reta a tus amigos a un duelo en el mismo móvil.",
      ca: "Prem el botó vermell i aguanta mentre la pantalla s'escalfa. Supera el teu rècord, puja al rànquing mundial o repta els amics a un duel al mateix mòbil.",
    },
    platforms: ["android"],
    playStore: "https://play.google.com/store/apps/details?id=com.yapplic.hold_king",
    link: "https://holdking.yapplic.com",
    icon: holdKingIcon,
    screenshot: holdKingScreen,
    localScreenshots: { ca: holdKingScreenCa, es: holdKingScreenEs },
  },
  {
    id: "like-this",
    soft: "#E6DEFB",
    title: "Like This",
    category: "GameApplication",
    tagline: {
      en: "Party bingo for every celebration.",
      es: "El bingo de tus fiestas, con tu gente.",
      ca: "El bingo de les teves festes, amb la teva gent.",
    },
    details: {
      en: 'Turn dinners, weddings and trips into a game: write what is bound to happen, or pick a template, share the link and mark it when it does. First to finish the card wins.',
      es: "Convierte cenas, bodas y viajes en un juego: escribe lo que seguro que va a pasar, o elige una plantilla, comparte el enlace y márcalo cuando pase. Gana quien complete antes el cartón.",
      ca: "Converteix sopars, casaments i viatges en un joc: escriu el que segur que passarà, o tria una plantilla, comparteix l'enllaç i marca-ho quan passi. Guanya qui completi abans el cartró.",
    },
    platforms: ["ios", "android"],
    appStore: "https://apps.apple.com/us/app/like-this/id6739965531",
    playStore: "https://play.google.com/store/apps/details?id=com.stormfkrs.like_this",
    link: "https://someonelikethis.yapplic.com",
    icon: likeThisIcon,
    screenshot: likeThisScreen,
    localScreenshots: { ca: likeThisScreenCa, es: likeThisScreenEs },
  },
  {
    id: "vintage-counter",
    soft: "#EADBC6",
    title: "Vintage Counter",
    category: "UtilitiesApplication",
    tagline: {
      en: "A tally counter with a retro look.",
      es: "Un contador con aire retro.",
      ca: "Un comptador amb aire retro.",
    },
    details: {
      en: "One big button to count laps, stitches or people. Set a goal, subtract if you slip, and pick up where you left off.",
      es: "Un gran botón para contar vueltas, puntos o personas. Ponte un objetivo, resta si te equivocas y sigue donde lo dejaste.",
      ca: "Un gran botó per comptar voltes, punts o persones. Posa't un objectiu, resta si t'equivoques i continua on ho vas deixar.",
    },
    platforms: ["android"],
    playStore: "https://play.google.com/store/apps/details?id=com.yapplic.vintage_counter",
    link: "https://vintagecounter.yapplic.com",
    icon: vintageCounterIcon,
    screenshot: vintageCounterScreen,
  },
  {
    id: "reaction-time",
    soft: "#D5EBB5",
    title: "Reaction Time",
    category: "GameApplication",
    tagline: {
      en: "The lights turn green. How fast do you react?",
      es: "El semáforo se pone verde. ¿Cuánto tardas en reaccionar?",
      ca: "El semàfor es posa verd. Quant trigues a reaccionar?",
    },
    details: {
      en: "Wait for the race start lights, tap the moment they turn green and see your time in milliseconds. Jump the start and it doesn't count.",
      es: "Espera ante el semáforo de salida, toca en cuanto se ponga verde y mira tu tiempo en milisegundos. Si te adelantas, no cuenta.",
      ca: "Espera davant del semàfor de sortida, toca de seguida que es posi verd i mira el teu temps en mil·lisegons. Si t'avances, no compta.",
    },
    platforms: ["android"],
    playStore: "https://play.google.com/store/apps/details?id=com.yapplic.reactiontime",
    link: "https://reactiontime.yapplic.com/en/",
    localLinks: {
      es: "https://reactiontime.yapplic.com/",
      ca: "https://reactiontime.yapplic.com/ca/",
    },
    icon: reactionTimeIcon,
    screenshot: reactionTimeScreen,
    localScreenshots: { ca: reactionTimeScreenCa, es: reactionTimeScreenEs },
  },
];
