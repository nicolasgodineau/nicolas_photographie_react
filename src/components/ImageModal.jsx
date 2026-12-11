import React from "react";
import { useTheme } from "@mui/material/styles";
import { Avatar, Dialog } from "@mui/material";

export default function ImageModal({ open, onClose, imageUrl, alt }) {
    const theme = useTheme();

    return (
        <Dialog
            open={open}
            onClose={onClose}
            sx={{
                backdropFilter: "blur(20px)",
                backgroundColor: theme.palette.background.transparent,
            }}
            PaperProps={{
                sx: {
                    backgroundColor: "unset",
                    backgroundImage: "none", // retire le voile clair du Paper en mode sombre
                    borderRadius: "0",
                },
            }}
        >
            <Avatar
                variant="square"
                src={imageUrl}
                alt={alt}
                sx={{
                    display: "block",
                    width: "100%",
                    height: "auto",
                }}
                loading="lazy"
                onClick={onClose}
            />
        </Dialog>
    );
}
