import { createTheme } from "@mui/material";

const theme = createTheme({
    palette: {
        mode: "light",
        primary: {
            main: "#1565C0",
        },
        secondary: {
            main : "#00897B",
        },
        background: {
            default: "#F4F6F9",
            paper: "#FFFFFF",
        },
    },
    typography: {
        fontFamily: "Arial, Helvetica, sans-serif",
    },
    shape: {
        borderRadius: 8,
    },
});
export default theme;