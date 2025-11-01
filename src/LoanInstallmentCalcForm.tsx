import React, {useState} from "react";
import {
    Box,
    TextField,
    Button,
    Typography,
    Paper,
} from "@mui/material";
import moment from 'jalali-moment'

export default function LoanInstallmentCalcForm() {
    const [nominalRate, setNominalRate] = useState("");
    const [periods, setPeriods] = useState("");
    const [principal, setPrincipal] = useState("");
    const [installments, setInstallments] = useState<string | null>(null);

    const handleCalculate = () => {
        const i = parseFloat(nominalRate.replace(/,/g, ""));
        const n = parseFloat(periods.replace(/,/g, ""));
        const p = parseFloat(principal.replace(/,/g, ""));
        if (isNaN(i) || isNaN(n) || i <= 0 || n <= 0) {
            setInstallments(null);
            return;
        }
        const dailyRate = Math.pow(1 + i / 100, 1 / 365) - 1;
        // const dailyRate = (1 + i/100) ** (1/365) - 1;
        const days: number[] = [];

        let start = moment();
        // let start = moment('1403/12/29', 'jYYYY/jMM/jDD');
        for (let x = 1; x <= n; x++) {
            let end = moment(start).add(x, 'jMonth');
            const diffDays = end.diff(start, 'days');
            days.push(diffDays);
        }
        const installment = p / days.reduce((previousValue, currentValue, currentIndex) =>
            previousValue + (Math.pow(1 + dailyRate, -1 * currentValue)), 0);
        setInstallments((installment).toFixed(2));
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
                محاسبه اقساط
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
                    label="تعداد دوره"
                    variant="outlined"
                    value={periods}
                    onChange={(e) => setPeriods(e.target.value)}
                    inputProps={{inputMode: "numeric"}}
                />
                <TextField
                    label="مبلغ وام"
                    variant="outlined"
                    value={principal}
                    onChange={(e) => setPrincipal(e.target.value)}
                    inputProps={{inputMode: "numeric"}}
                />
                <Button
                    variant="contained"
                    color="primary"
                    onClick={handleCalculate}
                    sx={{fontWeight: 600}}
                >
                    محاسبه اقساط
                </Button>

                {installments !== null && (
                    <Typography sx={{mt: 2}}>
                        اقساط: <b>{installments}</b>
                    </Typography>
                )}
            </Box>
        </Paper>
    );
}
