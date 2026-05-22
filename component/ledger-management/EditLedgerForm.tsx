"use client";

import {
  FONT_FAMILY,
  FONT_SIZE,
  FONT_WEIGHT,
  themeConfig,
} from "@/assets/constants";

import { Ledger } from "@/assets/types";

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
import * as yup from "yup";

import FormSection from "@/component/common/FormSection";
import BackButton from "../common/BackButton";

interface Props {
  ledger: Ledger;
}

const validationSchema = yup.object({
  ledgerName: yup.string().required("Ledger name is required"),
  ledgerGroup: yup.string().required("Ledger group is required"),
  openingBalance: yup.number().min(0, "Opening balance cannot be negative"),
  balanceType: yup.string().required("Balance type is required"),
  currentBalance: yup.number().min(0, "Current balance cannot be negative"),
  status: yup.string().required("Status is required"),
});

export default function EditLedgerForm({ ledger }: Props) {
  const router = useRouter();
  const [step, setStep] = useState(1);

  const { colors, borderRadius } = themeConfig;

  const formik = useFormik({
    initialValues: {
      ledgerName: ledger.ledgerName || "",
      ledgerGroup: ledger.ledgerGroup || "Administrative",
      openingBalance: ledger.openingBalance || 0,
      balanceType: ledger.balanceType || "Debit",
      currentBalance: ledger.currentBalance || 0,
      status: ledger.status || "Active",
      notes: ledger.notes || "",
    },
    enableReinitialize: true,
    validationSchema,
    onSubmit: (values) => {
      console.log("Updated Ledger:", values);
      router.push("/ledgers");
    },
  });

  const buttonBaseSx = {
    height: 52,
    borderRadius: borderRadius.medium,
    px: 4,
    fontWeight: FONT_WEIGHT.BOLD,
    fontFamily: FONT_FAMILY.BUTTON,
    fontSize: FONT_SIZE.BUTTON,
    textTransform: "none",
  };

  const primaryButtonSx = {
    ...buttonBaseSx,
    background: colors.primary,
    color: colors.white,
    border: `1px solid ${colors.primary}`,
    boxShadow: "none",

    "&:hover": {
      background: colors.primaryDark,
      border: `1px solid ${colors.primaryDark}`,
      color: colors.white,
      boxShadow: "none",
    },

    "&.Mui-disabled": {
      background: colors.primary,
      color: colors.white,
      opacity: 0.5,
    },
  };

  return (
    <Box
      sx={{
        px: 3,
        background: colors.bgLight,
        minHeight: "100vh",
      }}
    >
      <BackButton href="/ledgers" />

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
          Edit Ledger
        </Typography>

        <Typography
          sx={{
            color: colors.textSecondary,
            mb: 4,
            fontSize: FONT_SIZE.BODY,
            fontFamily: FONT_FAMILY.BODY,
          }}
        >
          Step {step} of 3 - Update ledger details, group, opening balance,
          current balance, status, and notes.
        </Typography>

        <FormikProvider value={formik}>
          <form onSubmit={formik.handleSubmit}>
            <Grid container spacing={1}>
              {step === 1 && (
                <FormSection
                  title="1. Ledger Information"
                  description="Update ledger name, group, balance type, and current status."
                >
                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      fullWidth
                      label="Ledger Name *"
                      name="ledgerName"
                      value={formik.values.ledgerName}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.ledgerName &&
                        Boolean(formik.errors.ledgerName)
                      }
                      helperText={
                        formik.touched.ledgerName && formik.errors.ledgerName
                      }
                    />
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      select
                      fullWidth
                      label="Ledger Group *"
                      name="ledgerGroup"
                      value={formik.values.ledgerGroup}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.ledgerGroup &&
                        Boolean(formik.errors.ledgerGroup)
                      }
                      helperText={
                        formik.touched.ledgerGroup &&
                        formik.errors.ledgerGroup
                      }
                    >
                      <MenuItem value="Administrative">Administrative</MenuItem>
                      <MenuItem value="Utilities">Utilities</MenuItem>
                      <MenuItem value="Revenue">Revenue</MenuItem>
                    </TextField>
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      select
                      fullWidth
                      label="Balance Type *"
                      name="balanceType"
                      value={formik.values.balanceType}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.balanceType &&
                        Boolean(formik.errors.balanceType)
                      }
                      helperText={
                        formik.touched.balanceType &&
                        formik.errors.balanceType
                      }
                    >
                      <MenuItem value="Debit">Debit</MenuItem>
                      <MenuItem value="Credit">Credit</MenuItem>
                    </TextField>
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      select
                      fullWidth
                      label="Status *"
                      name="status"
                      value={formik.values.status}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.status &&
                        Boolean(formik.errors.status)
                      }
                      helperText={formik.touched.status && formik.errors.status}
                    >
                      <MenuItem value="Active">Active</MenuItem>
                      <MenuItem value="Inactive">Inactive</MenuItem>
                    </TextField>
                  </Grid>
                </FormSection>
              )}

              {step === 2 && (
                <FormSection
                  title="2. Balance Information"
                  description="Update opening balance and current balance details."
                >
                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      fullWidth
                      type="number"
                      label="Opening Balance"
                      name="openingBalance"
                      value={formik.values.openingBalance}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.openingBalance &&
                        Boolean(formik.errors.openingBalance)
                      }
                      helperText={
                        formik.touched.openingBalance &&
                        formik.errors.openingBalance
                      }
                    />
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      fullWidth
                      type="number"
                      label="Current Balance"
                      name="currentBalance"
                      value={formik.values.currentBalance}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.currentBalance &&
                        Boolean(formik.errors.currentBalance)
                      }
                      helperText={
                        formik.touched.currentBalance &&
                        formik.errors.currentBalance
                      }
                    />
                  </Grid>
                </FormSection>
              )}

              {step === 3 && (
                <FormSection
                  title="3. Additional Information"
                  description="Update internal notes for this ledger."
                >
                  <Grid size={{ xs: 12 }}>
                    <TextField
                      fullWidth
                      multiline
                      minRows={3}
                      label="Notes"
                      name="notes"
                      value={formik.values.notes}
                      onChange={formik.handleChange}
                    />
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
                        onClick={() => router.push("/ledgers")}
                        sx={primaryButtonSx}
                      >
                        Cancel
                      </Button>

                      <Button
                        type="submit"
                        variant="contained"
                        sx={primaryButtonSx}
                      >
                        Update Ledger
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