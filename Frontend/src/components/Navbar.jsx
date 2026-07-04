import { AppBar, Toolbar, Typography } from "@mui/material";
import SchoolIcon from "@mui/icons-material/School";

function Navbar() {
    return (
        <AppBar position="static" sx={{ mb: 4 }}>
            <Toolbar>
                <SchoolIcon sx={{ mr: 2 }} />

                <Typography variant="h6">
                    Student Placement Prediction System
                </Typography>
            </Toolbar>
        </AppBar>
    );
}

export default Navbar;