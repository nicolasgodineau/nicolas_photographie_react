// translation.js
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const LANGUAGE_KEY = "language";

// Langue mémorisée si l'utilisateur l'a déjà choisie, sinon anglais
const getInitialLanguage = () => {
    try {
        const storedLanguage = localStorage.getItem(LANGUAGE_KEY);
        if (storedLanguage === "en" || storedLanguage === "fr") {
            return storedLanguage;
        }
    } catch {
        // localStorage indisponible (navigation privée, cookies bloqués…)
    }
    return "en";
};

i18n.use(initReactI18next).init({
    resources: {
        en: {
            translation: {
                home: "Home",
                about: "About",
                welcome: "Welcome!",
                portrait: "Portraits",
                mariage: "Weddings",
                paysage: "Landscapes",
                immobilier: "Real Estate",
                metaDescription:
                    "Discover exceptional photographic. Explore photo galleries of captivating photos and immerse yourself in the world of photography.",
                settingsButton: "Settings",
                changeLanguage: "Change language",
                changeMode: "Change mode",
                showMore: "Show More",
                gallery: {
                    photoAlt: "{{gallery}} photo {{index}} by Nicolas Godineau",
                },
                notFound: {
                    text: "This page doesn't exist, or no longer exists.",
                },
                menu: {
                    home: "Home",
                    portfolio: "Portfolio",
                    contact: "Contact",
                    instagramLandscape: "Landscape",
                    instagramPortrait: "Portrait",
                },
                contact: {
                    title: "Contact",
                    field: {
                        title: "Write to me!",
                        nameAndLastName: "Your first and last name",
                        email: "Your email",
                        text: "Your message",
                        required: "Required field",
                        invalidEmail: "Invalid email address",
                        sendSucces: "Your message has been sent !",
                        sendError: "An error occurred, your message could not be sent. Please try again.",
                        sending: "Sending...",
                        submit: "Send",
                        close: "Close",
                    },
                    intro: [
                        {
                            element: "Born in Bordeaux, France.",
                        },
                        {
                            element:
                                "I spent my childhood surrounded by the sound of my father's camera shutter.",
                        },
                        {
                            element:
                                "It was at the age of 20, with my first camera, that I discovered a passion for photography. Today, I share my photographs with you, fragments of emotions and reflections of who I am and what I love.",
                        },
                        {
                            element:
                                "Feel free to contact me to discuss potential collaborations!",
                        },
                        {
                            element: "Nicolas",
                        },
                    ],
                },
                portfolio: {
                    title: "Portfolio",
                    cards: [
                        {
                            title: "Portrait",
                            imgSrc: "Portfolio01",
                            folder: "portraits",
                        },
                        {
                            title: "Weddings",
                            imgSrc: "Portfolio02",
                            folder: "mariages",
                        },
                        {
                            title: "Landscapes",
                            imgSrc: "Portfolio03",
                            folder: "paysages",
                        },
                        {
                            title: "Real Estate",
                            imgSrc: "Portfolio04",
                            folder: "immobilier",
                        },
                    ],
                },
            },
        },
        fr: {
            translation: {
                home: "Accueil",
                about: "À propos",
                welcome: "Bienvenue !",
                portrait: "Portraits",
                mariage: "Mariages",
                paysage: "Paysages",
                immobilier: "Immobilier",
                metaDescription:
                    "Découvrez des photographies exceptionnelles. Explorez des galeries de photos captivantes et plongez-vous dans le monde de la photographie.",
                settingsButton: "Réglages",
                changeLanguage: "Changer de langue",
                changeMode: "Change le mode",
                showMore: "Voir plus",
                gallery: {
                    photoAlt: "Photo {{index}} de la galerie {{gallery}} par Nicolas Godineau",
                },
                notFound: {
                    text: "Cette page n'existe pas, ou n'existe plus.",
                },
                menu: {
                    home: "Accueil",
                    portfolio: "Portfolio",
                    contact: "Contact",
                    instagramLandscape: "Paysage",
                    instagramPortrait: "Portrait",
                },
                contact: {
                    title: "Contact",
                    field: {
                        title: "Écrivez-moi !",
                        nameAndLastName: "Votre prénom et nom de famille",
                        email: "Votre adresse e-mail",
                        text: "Votre message",
                        required: "Champ requis",
                        invalidEmail: "Adresse e-mail invalide",
                        sendSucces: "Votre message a été envoyé !",
                        sendError: "Une erreur est survenue, votre message n'a pas pu être envoyé. Merci de réessayer.",
                        sending: "Envoi...",
                        submit: "Envoyer",
                        close: "Fermer",
                    },
                    intro: [
                        {
                            element: "Né à Bordeaux en France.",
                        },
                        {
                            element:
                                "j’ai passé mon enfance bercé par le bruit des déclenchements d’appareil photo de mon père.",
                        },
                        {
                            element:
                                "C’est à l’âge de 20 ans et avec mon premier appareil photo que je me suis découvert une passion pour la photographie. Aujourd’hui, je partage mes photographies avec vous, fragments d’émotions et reflet de ce que je suis, de ce que j’aime.",
                        },
                        {
                            element:
                                "N’hésitez pas à me contacter pour discuter ensemble d’une potentielle collaboration !",
                        },
                        {
                            element: "Nicolas",
                        },
                    ],
                },
                portfolio: {
                    title: "Portfolio",
                    cards: [
                        {
                            title: "Portrait",
                            imgSrc: "Portfolio01",
                            folder: "portraits",
                        },
                        {
                            title: "Mariages",
                            imgSrc: "Portfolio02",
                            folder: "mariages",
                        },
                        {
                            title: "Paysages",
                            imgSrc: "Portfolio03",
                            folder: "paysages",
                        },
                        {
                            title: "Immobilier",
                            imgSrc: "Portfolio04",
                            folder: "immobilier",
                        },
                    ],
                },
            },
        },
    },
    fallbackLng: "en",
    lng: getInitialLanguage(),
    interpolation: {
        escapeValue: false,
    },
});

document.documentElement.lang = i18n.language;

// Mémorise la langue choisie et met à jour l'attribut lang de la page
i18n.on("languageChanged", (language) => {
    document.documentElement.lang = language;
    try {
        localStorage.setItem(LANGUAGE_KEY, language);
    } catch {
        // Le choix ne sera simplement pas mémorisé
    }
});

export default i18n;
