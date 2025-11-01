import React, {useState} from "react";
import {
    Box,
    TextField,
    Button,
    Typography,
    Paper,
} from "@mui/material";

export default function ScorePeriodForm() {
    const [score, setScore] = useState("");
    const [amount, setAmount] = useState("");
    const [days, setDays] = useState<number | null>(null);

    const handleCalculate = () => {
        const scoreValue = parseFloat(score.replace(/,/g, ""));
        const amountValue = parseFloat(amount.replace(/,/g, ""));

        if (isNaN(scoreValue) || isNaN(amountValue) || scoreValue <= 0 || amountValue <= 0) {
            setDays(null);
            return;
        }
        const scorePerToman = 1 / 100000;

        const gainedScore = amountValue * scorePerToman;
        const daysRequired = Math.ceil(scoreValue / gainedScore);

        setDays(daysRequired);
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
                محاسبه مدت دریافت امتیاز
            </Typography>

            <Box display="flex" flexDirection="column" gap={2}>
                <TextField
                    label="امتیاز لازم"
                    variant="outlined"
                    value={score}
                    onChange={(e) => setScore(e.target.value)}
                    inputProps={{inputMode: "numeric"}}
                />

                <TextField
                    label="موجودی روزانه (تومان)"
                    variant="outlined"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    inputProps={{inputMode: "numeric"}}
                />

                <Button
                    variant="contained"
                    color="primary"
                    onClick={handleCalculate}
                    sx={{fontWeight: 600}}
                >
                    محاسبه مدت
                </Button>

                {days !== null && (
                    <Typography sx={{mt: 2}}>
                        مدت تقریبی لازم: <b>{days}</b> روز
                    </Typography>
                )}
            </Box>
        </Paper>
    );
}
