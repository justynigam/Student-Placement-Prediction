import { useState } from "react";
import API from "../services/api";
import ResultCard from "./ResultCard";

import {
    Container,
    Card,
    CardContent,
    Typography,
    Grid,
    TextField,
    Button,
    MenuItem
} from "@mui/material";

function PlacementForm() {

    const [formData, setFormData] = useState({
        IQ: "",
        Prev_Sem_Result: "",
        CGPA: "",
        Academic_Performance: "",
        Internship_Experience: 0,
        Extra_Curricular_Score: "",
        Communication_Skills: "",
        Projects_Completed: ""
    });

    const [result, setResult] = useState(null);

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);

        try {

            const response = await API.post("/predict", {
                IQ: Number(formData.IQ),
                Prev_Sem_Result: Number(formData.Prev_Sem_Result),
                CGPA: Number(formData.CGPA),
                Academic_Performance: Number(formData.Academic_Performance),
                Internship_Experience: Number(formData.Internship_Experience),
                Extra_Curricular_Score: Number(formData.Extra_Curricular_Score),
                Communication_Skills: Number(formData.Communication_Skills),
                Projects_Completed: Number(formData.Projects_Completed)
            });

            setResult(response.data);

        } catch {

            alert("Prediction Failed");

        }

        setLoading(false);

    };

    return (

        <Container maxWidth="md" sx={{ mt: 5 }}>

            <Card elevation={5}>

                <CardContent>

                    <Typography
                        variant="h4"
                        align="center"
                        gutterBottom
                    >
                        Student Placement Predictor
                    </Typography>

                    <form onSubmit={handleSubmit}>

                        <Grid container spacing={2}>

                            {[
                                ["IQ", "IQ"],
                                ["Prev_Sem_Result", "Previous Semester GPA"],
                                ["CGPA", "CGPA"],
                                ["Academic_Performance", "Academic Performance"],
                                ["Extra_Curricular_Score", "Extra Curricular Score"],
                                ["Communication_Skills", "Communication Skills"],
                                ["Projects_Completed", "Projects Completed"]
                            ].map(([name, label]) => (

                                <Grid item xs={12} md={6} key={name}>

                                    <TextField
                                        fullWidth
                                        type="number"
                                        name={name}
                                        label={label}
                                        value={formData[name]}
                                        onChange={handleChange}
                                    />

                                </Grid>

                            ))}

                            <Grid item xs={12} md={6}>

                                <TextField
                                    select
                                    fullWidth
                                    label="Internship"
                                    name="Internship_Experience"
                                    value={formData.Internship_Experience}
                                    onChange={handleChange}
                                >
                                    <MenuItem value={0}>No</MenuItem>
                                    <MenuItem value={1}>Yes</MenuItem>
                                </TextField>

                            </Grid>

                            <Grid item xs={12}>
    <Grid container spacing={2}>

        <Grid item xs={6}>
            <Button
                fullWidth
                variant="contained"
                size="large"
                type="submit"
                disabled={loading}
            >
                {loading ? "Predicting..." : "Predict Placement"}
            </Button>
        </Grid>

        <Grid item xs={6}>
            <Button
                fullWidth
                variant="outlined"
                color="secondary"
                size="large"
                onClick={() => {
                    setFormData({
                        IQ: "",
                        Prev_Sem_Result: "",
                        CGPA: "",
                        Academic_Performance: "",
                        Internship_Experience: 0,
                        Extra_Curricular_Score: "",
                        Communication_Skills: "",
                        Projects_Completed: ""
                    });

                    setResult(null);
                }}
            >
                Reset
            </Button>
        </Grid>

    </Grid>
</Grid>

                        </Grid>

                    </form>

                    {result && <ResultCard result={result} />}

                </CardContent>

            </Card>

        </Container>


    );

}

export default PlacementForm;