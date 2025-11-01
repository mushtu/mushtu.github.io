import React, {useState} from "react";
import {
    Box,
    TextField,
    Button,
    Typography,
    Paper,
} from "@mui/material";
import moment from 'jalali-moment'

export default function EffectiveRateCalcForm() {
    const [nominalRate, setNominalRate] = useState("");
    const [periods, setPeriods] = useState("");
    const [effectiveRate, setEffectiveRate] = useState<string | null>(null);

    const handleCalculate = () => {
        const i = parseFloat(nominalRate.replace(/,/g, ""));
        const n = parseFloat(periods.replace(/,/g, ""));
        if (isNaN(i) || isNaN(n) || i <= 0 || n <= 0) {
            setEffectiveRate(null);
            return;
        }

        setEffectiveRate((100 * (Math.pow(1 + i / (100 * n), n) - 1)).toFixed(2));
    };

    return (
        <Paper
            sx={{
                p: 3,
                maxWidth: 400,
                mx: "auto",
                mt: 5,
                direction: "rtl",
                textAlign: "center",
            }}
        >
            <Typography variant="h6" sx={{mb: 2, fontWeight: 600}}>
                محاسبه بهره موثر
            </Typography>

            <Box display="flex" flexDirection="column" gap={2}>
                <TextField
                    label="بهره اسمی سالانه(٪)"
                    placeholder="مثلا ۲۳"
                    variant="outlined"
                    value={nominalRate}
                    onChange={(e) => setNominalRate(e.target.value)}
                    inputProps={{inputMode: "numeric"}}
                />

                <TextField
                    label="تعداد دوره در سال"
                    variant="outlined"
                    value={periods}
                    onChange={(e) => setPeriods(e.target.value)}
                    inputProps={{inputMode: "numeric"}}
                />

                <Button
                    variant="contained"
                    color="primary"
                    onClick={handleCalculate}
                    sx={{fontWeight: 600}}
                >
                    محاسبه بهره موثر
                </Button>

                {effectiveRate !== null && (
                    <Typography sx={{mt: 2}}>
                        بهره موثر: <b>{effectiveRate}</b> ٪
                    </Typography>
                )}
            </Box>
        </Paper>
    );
}
