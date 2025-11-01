import * as React from "react";
import {
    Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Paper, Typography, useTheme
} from "@mui/material";

export default function LoanMergedTable() {
    const theme = useTheme();

    // داده نهایی دقیق با مرج‌سلول‌ها
    const data = [
        {
            duration: "۶ ماهه",
            loans: [
                {
                    amount: "۱۰ میلیون تومان",
                    rows: [
                        {
                            sponsor: "بدون حامی",
                            points: "۱۰,۰۰۰ امتیاز",
                            creditRank: "رتبه اعتباری A و B و C1 بدون حامی و رتبه اعتباری C2 با حامی",
                        },
                        {
                            sponsor: "با حامی",
                            points: "۹,۰۰۰ امتیاز",
                            creditRank: "رتبه اعتباری A و B و C1 بدون حامی و رتبه اعتباری C2 با حامی",
                        },
                    ],
                },
                {
                    amount: "۲۰ میلیون تومان",
                    rows: [
                        {
                            sponsor: "بدون حامی",
                            points: "۲۰,۰۰۰ امتیاز",
                            creditRank: "رتبه اعتباری A و B و C1 بدون حامی و رتبه اعتباری C2 با حامی",
                        },
                        {
                            sponsor: "با حامی",
                            points: "۱۸,۰۰۰ امتیاز",
                            creditRank: "رتبه اعتباری A و B و C1 بدون حامی و رتبه اعتباری C2 با حامی",
                        },
                    ],
                },
            ],
        },
        {
            duration: "۱۲ ماهه",
            loans: [
                {
                    amount: "۲۰ میلیون تومان",
                    rows: [
                        {
                            sponsor: "بدون حامی",
                            points: "۲۴,۰۰۰ امتیاز",
                            creditRank: "رتبه اعتباری A و B و C1 بدون حامی و رتبه اعتباری C2 با حامی",
                        },
                        {
                            sponsor: "با حامی",
                            points: "۲۲,۰۰۰ امتیاز",
                            creditRank: "رتبه اعتباری A و B و C1 بدون حامی و رتبه اعتباری C2 با حامی",
                        },
                    ],
                },
                {
                    amount: "۳۰ میلیون تومان",
                    rows: [
                        {
                            sponsor: "بدون حامی",
                            points: "۳۶,۰۰۰ امتیاز",
                            creditRank: "رتبه اعتباری A و B بدون حامی و رتبه اعتباری C1 با حامی",
                        },
                        {
                            sponsor: "با حامی",
                            points: "۳۲,۰۰۰ امتیاز",
                            creditRank: "رتبه اعتباری A و B بدون حامی و رتبه اعتباری C1 با حامی",
                        },
                    ],
                },
                {
                    amount: "۵۰ میلیون تومان",
                    rows: [
                        {
                            sponsor: "بدون حامی",
                            points: "۶۰,۰۰۰ امتیاز",
                            creditRank: "رتبه اعتباری A و B",
                        },
                        {
                            sponsor: "با حامی",
                            points: "۵۴,۰۰۰ امتیاز",
                            creditRank: "رتبه اعتباری A و B",
                        },
                    ],
                },
            ],
        },
        {
            duration: "۱۸ ماهه",
            loans: [
                {
                    amount: "۵۰ میلیون تومان",
                    rows: [
                        {
                            sponsor: "بدون حامی",
                            points: "۷۵,۰۰۰ امتیاز",
                            creditRank: "رتبه اعتباری A و B",
                        },
                        {
                            sponsor: "با حامی",
                            points: "۶۷,۵۰۰ امتیاز",
                            creditRank: "رتبه اعتباری A و B",
                        },
                    ],
                },
                {
                    amount: "۱۰۰ میلیون تومان",
                    rows: [
                        {
                            sponsor: "با حامی",
                            points: "۱۳۵,۰۰۰ امتیاز",
                            creditRank: "رتبه اعتباری A و B",
                        },
                    ],
                },
            ],
        },
    ];

    return (
        <TableContainer
            component={Paper}
            sx={{ mt: 3, overflowX: "auto", direction: "rtl" }}
        >
            <Typography
                variant="h6"
                sx={{ fontWeight: 600, textAlign: "center", my: 2 }}
            >
                جدول شرایط وام
            </Typography>

            <Table
                sx={{
                    minWidth: 800,
                    "& th": {
                        backgroundColor: theme.palette.grey[200],
                        fontWeight: 600,
                        textAlign: "center",
                    },
                    "& td": {
                        textAlign: "center",
                        verticalAlign: "middle",
                    },
                }}
            >
                <TableHead>
                    <TableRow>
                        <TableCell>مدت بازپرداخت</TableCell>
                        <TableCell>مبلغ وام</TableCell>
                        <TableCell>نوع حمایت</TableCell>
                        <TableCell>امتیاز لازم</TableCell>
                        <TableCell>رتبه اعتباری لازم</TableCell>
                    </TableRow>
                </TableHead>

                <TableBody>
                    {data.map((group, gIdx) => {
                        return group.loans.map((loan, lIdx) =>
                            loan.rows.map((row, rIdx) => (
                                <TableRow key={`${gIdx}-${lIdx}-${rIdx}`}>
                                    {/* مدت بازپرداخت با rowSpan کل ردیف‌های گروه */}
                                    {lIdx === 0 && rIdx === 0 && (
                                        <TableCell
                                            rowSpan={group.loans.reduce(
                                                (sum, loanObj) => sum + loanObj.rows.length,
                                                0
                                            )}
                                            sx={{ fontWeight: 600 }}
                                        >
                                            {group.duration}
                                        </TableCell>
                                    )}

                                    {/* مبلغ وام با rowSpan فقط برای هر loan */}
                                    {rIdx === 0 && (
                                        <TableCell rowSpan={loan.rows.length} sx={{ fontWeight: 600 }}>
                                            {loan.amount}
                                        </TableCell>
                                    )}

                                    <TableCell>{row.sponsor}</TableCell>
                                    <TableCell>{row.points}</TableCell>
                                    <TableCell>{row.creditRank}</TableCell>
                                </TableRow>
                            ))
                        );
                    })}
                </TableBody>
            </Table>
        </TableContainer>
    );
}
