import React from 'react';
import './App.css';
import {createTheme, CssBaseline, ThemeProvider} from "@mui/material";
import LoanConditionsTable from './LoanConditionsTable';
import ScorePeriodForm from "./ScorePeriodForm";
import EffectiveRateCalcForm from "./EffectiveRateCalcForm";
import LoanInstallmentCalcForm from "./LoanInstallmentCalcForm";

function App() {
    return (
        <ThemeProvider theme={createTheme({direction: 'rtl'})}>
            <CssBaseline/>
            <LoanConditionsTable/>
            <ScorePeriodForm />
            <EffectiveRateCalcForm />
            <LoanInstallmentCalcForm />
        </ThemeProvider>
    );
}

export default App;
