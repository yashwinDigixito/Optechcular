"use client";

import {
  FONT_FAMILY,
  FONT_SIZE,
  FONT_WEIGHT,
  themeConfig,
} from "@/assets/constants";

import { Expense } from "@/assets/types";

import {
  Box,
  Button,
  Card,
  Grid,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";

import { useRouter } from "next/navigation";
import { useState } from "react";

import FormSection from "@/component/common/FormSection";
import BackButton, { primaryButtonSx }from "@/component/common/BackButton";

interface Props {
  expense: Expense;
}

export default function EditExpenseForm({ expense }: Props) {
  const router = useRouter();
  const [step, setStep] = useState(1);

  const { colors, borderRadius } = themeConfig;

  const [formData, setFormData] = useState({
    expenseName: expense.expenseName || "",
    ledger: expense.ledger || "Administrative Expense",
    amount: expense.amount || 0,
    paymentMethod: expense.paymentMethod || "Bank Transfer",
    expenseDate: expense.expenseDate || "",
    status: expense.status || "Paid",
    notes: expense.notes || "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    console.log("Updated Expense:", formData);
    router.push("/expenses");
  };

  
  return (
    <Box
      sx={{
        px: 3,
        background: colors.bgLight,
        minHeight: "100vh",
      }}
    >
      <BackButton href="/expenses" />

      <Card
        sx={{
          p: 4,
          borderRadius: borderRadius.large,
          border: `1px solid ${colors.border}`,
          boxShadow: "none",
          background: colors.white,
        }}
      >
        <Typography
          sx={{
            fontSize: FONT_SIZE.PAGE_HEADING,
            fontWeight: FONT_WEIGHT.BOLD,
            fontFamily: FONT_FAMILY.HEADING,
            color: colors.textMain,
            mb: 1,
          }}
        >
          Edit Expense
        </Typography>

        <Typography
          sx={{
            color: colors.textSecondary,
            mb: 4,
            fontSize: FONT_SIZE.BODY,
            fontFamily: FONT_FAMILY.BODY,
          }}
        >
          Step {step} of 3 - Update expense details, ledger, amount, payment
          method, status, and internal notes.
        </Typography>

        <Grid container spacing={1}>
          {step === 1 && (
            <FormSection
              title="1. Expense Information"
              description="Update expense name, ledger, amount, and expense date."
            >
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  fullWidth
                  label="Expense Name"
                  name="expenseName"
                  value={formData.expenseName}
                  onChange={handleChange}
                />
              </Grid>

              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  select
                  fullWidth
                  label="Ledger"
                  name="ledger"
                  value={formData.ledger}
                  onChange={handleChange}
                >
                  <MenuItem value="Administrative Expense">
                    Administrative Expense
                  </MenuItem>
                  <MenuItem value="Utility Expense">Utility Expense</MenuItem>
                  <MenuItem value="Payroll">Payroll</MenuItem>
                </TextField>
              </Grid>

              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  fullWidth
                  type="number"
                  label="Amount"
                  name="amount"
                  value={formData.amount}
                  onChange={handleChange}
                />
              </Grid>

              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  fullWidth
                  type="date"
                  label="Expense Date"
                  name="expenseDate"
                  value={formData.expenseDate}
                  onChange={handleChange}
                  slotProps={{
                    inputLabel: {
                      shrink: true,
                    },
                  }}
                />
              </Grid>
            </FormSection>
          )}

          {step === 2 && (
            <FormSection
              title="2. Payment Information"
              description="Update payment method and current payment status."
            >
              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  select
                  fullWidth
                  label="Payment Method"
                  name="paymentMethod"
                  value={formData.paymentMethod}
                  onChange={handleChange}
                >
                  <MenuItem value="Bank Transfer">Bank Transfer</MenuItem>
                  <MenuItem value="UPI">UPI</MenuItem>
                  <MenuItem value="Cash">Cash</MenuItem>
                </TextField>
              </Grid>

              <Grid size={{ xs: 12, md: 6 }}>
                <TextField
                  select
                  fullWidth
                  label="Status"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <MenuItem value="Paid">Paid</MenuItem>
                  <MenuItem value="Pending">Pending</MenuItem>
                </TextField>
              </Grid>
            </FormSection>
          )}

          {step === 3 && (
            <FormSection
              title="3. Additional Information"
              description="Update internal expense notes if required."
            >
              <Grid size={{ xs: 12 }}>
                <TextField
                  fullWidth
                  multiline
                  minRows={3}
                  label="Notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                />
              </Grid>
            </FormSection>
          )}

          <Grid size={{ xs: 12 }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                gap: 2,
              }}
            >
              <Button
                type="button"
                variant="outlined"
                disabled={step === 1}
                onClick={() => setStep((prev) => prev - 1)}
                sx={primaryButtonSx}
              >
                Back
              </Button>

              {step < 3 ? (
                <Button
                  type="button"
                  variant="contained"
                  onClick={() => setStep((prev) => prev + 1)}
                  sx={primaryButtonSx}
                >
                  Save & Next
                </Button>
              ) : (
                <Box sx={{ display: "flex", gap: 2 }}>
                  <Button
                    type="button"
                    variant="outlined"
                    onClick={() => router.push("/expenses")}
                    sx={primaryButtonSx}
                  >
                    Cancel
                  </Button>

                  <Button
                    type="button"
                    variant="contained"
                    onClick={handleSubmit}
                    sx={primaryButtonSx}
                  >
                    Update Expense
                  </Button>
                </Box>
              )}
            </Box>
          </Grid>
        </Grid>
      </Card>
    </Box>
  );
}