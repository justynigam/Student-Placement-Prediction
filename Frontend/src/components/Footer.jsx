import { Typography, Box } from "@mui/material";

function Footer() {
    return (
        <Box
            sx={{
                mt: 5,
                py: 2,
                textAlign: "center",
                color: "gray"
            }}
        >
            <Typography>
                © 2026 Student Placement Prediction | Built with React + Flask + Machine Learning
            </Typography>
        </Box>
    );
}

export default Footer;