import React, { useState, useEffect } from "react";
// Routage
import { Navigate, useParams } from "react-router";

// Multilingue
import { useTranslation } from "react-i18next";

// CSS & MUI
import { Typography, Grid } from "@mui/material";
import { useTheme } from "@mui/material/styles";

// Componentes & Pages & Autre
import MainContainer from "../components/MainContainer.jsx";
import ImageModal from "../components/ImageModal.jsx";
import BackToTopButton from "../components/BackToTopButton.jsx";
import ShowMore from "../components/ShowMoreButton.jsx";

// Toutes les miniatures des galeries, indexées par chemin (ex. "../img/mariages/Small/img_1.webp")
const thumbnails = import.meta.glob("../img/*/Small/*.webp", {
    eager: true,
    import: "default",
});

// Miniatures présentes dans le dossier d'une galerie
const getFolderImages = (folder) =>
    Object.keys(thumbnails)
        .filter((path) => path.startsWith(`../img/${folder}/Small/`))
        .map((path) => thumbnails[path]);

export default function Gallery() {
    const { folder } = useParams(); // Dossier de la galerie, depuis l'URL (ex. /gallery/paysages)
    const theme = useTheme();
    const { t } = useTranslation();
    const [visibleCount, setVisibleCount] = useState(20);
    const [selectedImage, setSelectedImage] = useState(null);
    const [shuffledImagesThumbnail, setShuffledImagesThumbnail] = useState([]);

    const num = getFolderImages(folder).length;

    // Nom de la galerie traduit, repris des cartes du portfolio
    const portfolioCards = t("portfolio.cards", { returnObjects: true }) || [];
    const galleryCard = portfolioCards.find((card) => card.folder === folder);
    const galleryName = galleryCard ? galleryCard.title : folder;

    // exécuté au montage (et au changement de galerie) pour mélanger les images
    useEffect(() => {
        const shuffledImages = getFolderImages(folder);
        shuffledImages.sort(() => Math.random() - 0.5);
        setShuffledImagesThumbnail(shuffledImages);
        setVisibleCount(20);
    }, [folder]);

    // Fonction pour charger plus d'images lorsque le bouton "Voir plus" est cliqué
    const loadMoreImages = () => {
        setVisibleCount((prevCount) => prevCount + 20);
    };
    const handleShowMoreClick = () => {
        // Appelle la fonction pour charger plus d'images lorsque le bouton "Voir plus" est cliqué
        loadMoreImages();
    };

    const openModal = (image) => {
        setSelectedImage(image);
    };

    const closeModal = () => {
        setSelectedImage(null);
    };

    // Dossier inexistant : retour au portfolio
    if (num === 0) {
        return <Navigate to="/portfolio" replace />;
    }

    const photoAlt = (index) =>
        t("gallery.photoAlt", { gallery: galleryName, index: index + 1 });

    return (
        <MainContainer>
            <Typography
                variant="h1"
                sx={{
                    textAlign: "center",
                    textTransform: "uppercase",
                    color:
                        theme.palette.mode === "light"
                            ? theme.palette.primary
                            : theme.palette.secondary,
                }}
            >
                {folder}
            </Typography>
            <Grid
                component="section"
                container
                spacing={2}
                sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "center",
                    padding: "1rem",
                }}
            >
                {shuffledImagesThumbnail
                    .slice(0, visibleCount)
                    .map((image, index) => (
                        <Grid
                            component="article"
                            key={index}
                            item
                            xxs={5}
                            xs={5}
                            sm={4}
                            md={4}
                            lg={3}
                            sx={{
                                display: "inline-flex",
                                justifyContent: "center",
                                cursor: "pointer",
                            }}
                        >
                            <img
                                src={image}
                                alt={photoAlt(index)}
                                style={{
                                    width: "100%",
                                    height: "auto",
                                    minHeight: "100px",
                                    minWidth: "100px",
                                    maxHeight: "300px",
                                    maxWidth: "300px",
                                    objectFit: "cover",
                                    objectPosition: "50% 50%",
                                    aspectRatio: "1 / 1",
                                }}
                                loading="lazy"
                                onClick={() =>
                                    openModal({ src: image, alt: photoAlt(index) })
                                }
                            />
                        </Grid>
                    ))}
            </Grid>
            {num > 20 && visibleCount < num && (
                <ShowMore
                    onClick={handleShowMoreClick}
                    visibleCount={visibleCount}
                    totalCount={num}
                />
            )}
            {selectedImage && (
                <ImageModal
                    open={Boolean(selectedImage)}
                    onClose={closeModal}
                    imageUrl={selectedImage.src}
                    alt={selectedImage.alt}
                />
            )}
            <BackToTopButton />
        </MainContainer>
    );
}
