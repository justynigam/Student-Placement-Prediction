import {
    Card,
    CardContent,
    Typography,
    LinearProgress,
    Chip
} from "@mui/material";

import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";

function ResultCard({ result }) {

    const placed = result.prediction === "Placed";

    return (
        <Card sx={{ mt: 4, borderRadius: 3 }} elevation={4}>
            <CardContent>

                <Typography
                    variant="h5"
                    align="center"
                    gutterBottom
                >
                    Prediction Result
                </Typography>

                <Chip
                    icon={placed ? <CheckCircleIcon /> : <CancelIcon />}
                    label={result.prediction}
                    color={placed ? "success" : "error"}
                    sx={{
                        fontSize: 18,
                        p: 3,
                        width: "100%"
                    }}
                />

                <Typography sx={{ mt: 3 }}>
                    Confidence : {result.confidence}%
                </Typography>

                <LinearProgress
                    variant="determinate"
                    value={result.confidence}
                    sx={{
                        mt: 1,
                        height: 10,
                        borderRadius: 5
                    }}
                />

            </CardContent>
        </Card>
    );
}

export default ResultCard;