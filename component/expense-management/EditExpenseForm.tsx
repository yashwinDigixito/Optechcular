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

import { FormikProvider, useFormik } from "formik";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";

import FormSection from "@/component/common/FormSection";
import BackButton, {
  primaryButtonSx,
  secondaryButtonSx,
} from "@/component/common/BackButton";
import { expenseSchema } from "../common/FormSection/validations";
import { fieldSx } from "@/component/common/FormSection/FormStyles";

interface Props {
  expense: Expense;
}

export default function EditExpenseForm({ expense }: Props) {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const { colors, borderRadius } = themeConfig;

  const formik = useFormik({
    initialValues: {
      expenseName: expense.expenseName || "",
      ledger: expense.ledger || "Administrative Expense",
      amount: expense.amount || "",
      paymentMethod: expense.paymentMethod || "Bank Transfer",
      expenseDate: expense.expenseDate || "",
      status: expense.status || "Paid",
      notes: expense.notes || "",
    },
    validationSchema: expenseSchema,
    enableReinitialize: true,
    onSubmit: (values) => {
      const payload = {
        ...values,
        amount: Number(values.amount),
      };

      console.log("Updated Expense:", payload);
      toast.success("Updated successfully!");
      router.push("/expenses");
    },
  });
  const textField = (
    label: string,
    name: string,
    type: string = "text"
  ) => (
    <TextField
      fullWidth
      type={type}
      label={label}
      name={name}
      value={(formik.values as unknown as Record<string, string | number | boolean>)[name]}
      onChange={formik.handleChange}
      onBlur={formik.handleBlur}
      sx={fieldSx}
      slotProps={
        type === "date"
          ? {
              inputLabel: {
                shrink: true,
              },
            }
          : undefined
      }
      error={Boolean(
        (formik.touched as unknown as Record<string, boolean>)[name] && (formik.errors as unknown as Record<string, string>)[name]
      )}
      helperText={
        (formik.touched as unknown as Record<string, boolean>)[name] ? (formik.errors as unknown as Record<string, string>)[name] : ""
      }
    />
  );

  const selectField = (
    label: string,
    name: string,
    options: string[]
  ) => (
    <TextField
      select
      fullWidth
      label={label}
      name={name}
      value={(formik.values as unknown as Record<string, string | number | boolean>)[name]}
      onChange={formik.handleChange}
      onBlur={formik.handleBlur}
      sx={fieldSx}
      error={Boolean(
        (formik.touched as unknown as Record<string, boolean>)[name] && (formik.errors as unknown as Record<string, string>)[name]
      )}
      helperText={
        (formik.touched as unknown as Record<string, boolean>)[name] ? (formik.errors as unknown as Record<string, string>)[name] : ""
      }
    >
      {options.map((option) => (
        <MenuItem key={option} value={option}>
          {option}
        </MenuItem>
      ))}
    </TextField>
  );

  const multilineField = (label: string, name: string) => (
    <TextField
      fullWidth
      multiline
      minRows={3}
      label={label}
      name={name}
      value={(formik.values as unknown as Record<string, string | number | boolean>)[name]}
      onChange={formik.handleChange}
      onBlur={formik.handleBlur}
      sx={fieldSx}
      slotProps={{
        inputLabel: {
          shrink: true,
        },
      }}
      error={Boolean(
        (formik.touched as unknown as Record<string, boolean>)[name] && (formik.errors as unknown as Record<string, string>)[name]
      )}
      helperText={
        (formik.touched as unknown as Record<string, boolean>)[name] ? (formik.errors as unknown as Record<string, string>)[name] : ""
      }
    />
  );

  const handleNext = async () => {
    const errors = await formik.validateForm();

    if (step === 1) {
      formik.setTouched(
        {
          expenseName: true,
          ledger: true,
          amount: true,
          expenseDate: true,
        },
        true
      );

      const hasError =
        (errors as Record<string, string>).expenseName ||
        (errors as Record<string, string>).ledger ||
        (errors as Record<string, string>).amount ||
        (errors as Record<string, string>).expenseDate;

      if (!hasError) setStep(2);
      return;
    }

    if (step === 2) {
      formik.setTouched(
        {
          paymentMethod: true,
          status: true,
        },
        true
      );

      const hasError =
        (errors as Record<string, string>).paymentMethod || (errors as Record<string, string>).status;

      if (!hasError) setStep(3);
    }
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

        <FormikProvider value={formik}>
          <form onSubmit={formik.handleSubmit}>
            <Grid container spacing={1}>
              {step === 1 && (
                <FormSection
                  title="1. Expense Information"
                  description="Update expense name, ledger, amount, and expense date."
                >
                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Expense Name *", "expenseName")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {selectField("Ledger *", "ledger", [
                      "Administrative Expense",
                      "Utility Expense",
                      "Payroll",
                    ])}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Amount *", "amount", "number")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Expense Date *", "expenseDate", "date")}
                  </Grid>
                </FormSection>
              )}

              {step === 2 && (
                <FormSection
                  title="2. Payment Information"
                  description="Update payment method and current payment status."
                >
                  <Grid size={{ xs: 12, md: 6 }}>
                    {selectField("Payment Method *", "paymentMethod", [
                      "Bank Transfer",
                      "UPI",
                      "Cash",
                    ])}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {selectField("Status *", "status", ["Paid", "Pending"])}
                  </Grid>
                </FormSection>
              )}

              {step === 3 && (
                <FormSection
                  title="3. Additional Information"
                  description="Update internal expense notes if required."
                >
                  <Grid size={{ xs: 12 }}>
                    {multilineField("Notes *", "notes")}
                  </Grid>
                </FormSection>
              )}

              {formik.submitCount > 0 && !formik.isValid && (
                <Grid size={{ xs: 12 }} sx={{ mb: 2 }}>
                  <Box
                    sx={{
                      p: 2,
                      borderRadius: borderRadius.medium,
                      bgcolor: colors.errorBg,
                      border: `1px solid ${colors.errorLight}`,
                    }}
                  >
                    <Typography
                      sx={{
                        color: colors.error,
                        fontWeight: FONT_WEIGHT.BOLD,
                        fontSize: FONT_SIZE.BODY,
                        fontFamily: FONT_FAMILY.BODY,
                      }}
                    >
                      Please review the highlighted red sections above.
                    </Typography>
                  </Box>
                </Grid>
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
                    sx={secondaryButtonSx}
                  >
                    Back
                  </Button>

                  {step < 3 ? (
                    <Button
                      type="button"
                      variant="contained"
                      onClick={handleNext}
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
                        sx={secondaryButtonSx}
                      >
                        Cancel
                      </Button>

                      <Button
                        type="submit"
                        variant="contained"
                        sx={primaryButtonSx}
                      >
                        Update Expense
                      </Button>
                    </Box>
                  )}
                </Box>
              </Grid>
            </Grid>
          </form>
        </FormikProvider>
      </Card>
    </Box>
  );
}