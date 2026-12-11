import React from "react";

// Multilingue
import { useTranslation } from "react-i18next";

// CSS & MUI
import { useTheme } from "@mui/material/styles";
import { Box, Typography } from "@mui/material";

// Componentes & Pages & Autre
import MainContainer from "../components/MainContainer.jsx";
import ButtonNavLink from "../components/ButtonNavLink.jsx";

export default function NotFound() {
    const { t } = useTranslation();
    const theme = useTheme();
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
                data-aos="zoom-in"
                data-aos-delay="100"
            >
                404
            </Typography>
            <Typography
                component="p"
                variant="h6"
                sx={{ fontFamily: "Poiret One", textAlign: "center" }}
                data-aos="fade-up"
                data-aos-delay="200"
            >
                {t("notFound.text")}
            </Typography>
            <Box
                sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-evenly",
                    gap: "2rem",
                    [theme.breakpoints.down("sm")]: {
                        flexDirection: "column",
                        gap: "1rem",
                    },
                }}
                data-aos="fade-up"
                data-aos-delay="300"
            >
                {/* Liens absolus : une URL inconnue peut avoir plusieurs niveaux (ex. /a/b) */}
                <ButtonNavLink
                    to="/"
                    target="_self"
                    text="home"
                    variantText="h5"
                    disableRipple="false"
                    icon={null}
                />
                <ButtonNavLink
                    to="/portfolio"
                    target="_self"
                    text="portfolio"
                    variantText="h5"
                    disableRipple="false"
                    icon={null}
                />
            </Box>
        </MainContainer>
    );
}
