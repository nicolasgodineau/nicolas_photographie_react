import React, { useState, useEffect, lazy, Suspense } from "react";
// Routage
import { Routes, Route, Navigate, useLocation } from "react-router";

// CSS & MUI
import { ThemeProvider } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";
import { createCustomTheme } from "./theme";

// Componentes & Pages & Autre
import Footer from "./components/Footer.jsx";
import Nav from "./components/Nav.jsx";

import AOS from "aos";

// Pages chargées à la demande pour alléger le bundle initial
const Home = lazy(() => import("./pages/Home.jsx"));
const Portfolio = lazy(() => import("./pages/Portfolio.jsx"));
const Gallery = lazy(() => import("./pages/Gallery.jsx"));
const Contact = lazy(() => import("./pages/Contact.jsx"));
const NotFound = lazy(() => import("./pages/NotFound.jsx"));

const COLOR_MODE_KEY = "colorMode";

// Mode mémorisé si l'utilisateur l'a déjà choisi, sinon préférence du navigateur
const getInitialColorMode = () => {
    try {
        const storedMode = localStorage.getItem(COLOR_MODE_KEY);
        if (storedMode === "light" || storedMode === "dark") {
            return storedMode;
        }
    } catch {
        // localStorage indisponible (navigation privée, cookies bloqués…)
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
};

export default function App() {
    const location = useLocation();

    // État pour stocker le mode de couleur actuel
    const [colorMode, setColorMode] = useState(getInitialColorMode);

    // Fonction pour basculer manuellement entre les modes clair et sombre
    const toggleTheme = () => {
        const newMode = colorMode === "light" ? "dark" : "light";
        setColorMode(newMode);
        try {
            localStorage.setItem(COLOR_MODE_KEY, newMode);
        } catch {
            // Le choix ne sera simplement pas mémorisé
        }
    };

    // Créer le thème en fonction du mode de couleur actuel
    const theme = createCustomTheme(colorMode);

    // configuration de AOS
    useEffect(() => {
        AOS.init({
            useClassNames: true, // Utilise des noms de classe pour les animations (optionnel)
            initClassName: true, // Désactive l'ajout de la classe d'initialisation automatique (optionnel)
            easing: "ease", // Type d'interpolation de l'animation
            duration: 1000, // Durée de l'animation en millisecondes
            delay: 0, // Délai avant que l'animation ne commence en millisecondes
            anchorPlacement: "top-bottom", // Placement de l'ancre pour déclencher les animations lors du défilement
            offset: 0, // Décalage personnalisé pour déclencher les animations avant ou après le point de déclenchement
            once: false, // Indique si l'animation ne se répète qu'une seule fois
            mirror: false, // Indique si les animations se répètent en sens inverse lorsqu'elles sont déclenchées dans l'autre sens
            zoom: 0, // Réduire le niveau de zoom pour les animations avec l'effet "zoom-in"
        });
    }, []);

    useEffect(() => {
        AOS.refresh();
    }, []);

    const isHome = location.pathname === "/";
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [location]);

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            {isHome ? null : <Nav toggleTheme={toggleTheme} />}
            <Suspense fallback={null}>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/portfolio" element={<Portfolio />} />
                    <Route path="/gallery/:folder" element={<Gallery />} />
                    <Route path="/contact" element={<Contact />} />
                    {/* Ancien lien sans galerie : retour au portfolio */}
                    <Route
                        path="/gallery"
                        element={<Navigate to="/portfolio" replace />}
                    />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </Suspense>

            {isHome ? null : <Footer />}
        </ThemeProvider>
    );
}
