"use client";

import {
  FONT_FAMILY,
  FONT_SIZE,
  FONT_WEIGHT,
  themeConfig,
} from "@/assets/constants";

import { SalesTarget } from "@/assets/types";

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
import BackButton, { primaryButtonSx }from "@/component/common/BackButton";

interface Props {
  salesTarget: SalesTarget;
}

const validationSchema = yup.object({
  targetId: yup.string().required("Target ID is required"),
  salesPersonId: yup.string().required("Sales person ID is required"),
  salesPersonName: yup.string().required("Sales person name is required"),
  targetAmount: yup.number().min(0).required("Target amount is required"),
  achievedAmount: yup.number().min(0).required("Achieved amount is required"),
  dueDate: yup.string().required("Due date is required"),
  month: yup.string().required("Month is required"),
  status: yup.string().required("Status is required"),
});

export default function EditSalesTargetForm({ salesTarget }: Props) {
  const router = useRouter();
  const [step, setStep] = useState(1);

  const { colors, borderRadius } = themeConfig;

  const formik = useFormik({
    initialValues: {
      targetId: salesTarget.targetId || "",
      salesPersonId: salesTarget.salesPersonId || "",
      salesPersonName: salesTarget.salesPersonName || "",

      targetAmount: salesTarget.targetAmount || 0,
      achievedAmount: salesTarget.achievedAmount || 0,
      remainingAmount: salesTarget.remainingAmount || 0,

      dueDate: salesTarget.dueDate || "",
      month: salesTarget.month || "June",

      status: salesTarget.status || "Pending",

      notes: salesTarget.notes || "",

      createdOn: salesTarget.createdOn || "",
      updatedDate: new Date().toISOString().split("T")[0],
      createdBy: salesTarget.createdBy || "Admin",
    },
    enableReinitialize: true,
    validationSchema,
    onSubmit: (values) => {
      const payload = {
        ...values,
        remainingAmount,
      };

      console.log("Updated Sales Target:", payload);
      router.push("/sales-target");
    },
  });

  const remainingAmount =
    Number(formik.values.targetAmount) -
    Number(formik.values.achievedAmount);

  

  const textField = (
    label: string,
    name: string,
    type: string = "text"
  ) => (
    <Grid size={{ xs: 12, md: 6 }} key={name}>
      <TextField
        fullWidth
        type={type}
        label={label}
        name={name}
        value={(formik.values as any)[name]}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        slotProps={
          type === "date"
            ? {
                inputLabel: {
                  shrink: true,
                },
              }
            : undefined
        }
        error={
          (formik.touched as any)[name] &&
          Boolean((formik.errors as any)[name])
        }
        helperText={
          (formik.touched as any)[name] && (formik.errors as any)[name]
        }
      />
    </Grid>
  );

  return (
    <Box
      sx={{
        px: 3,
        background: colors.bgLight,
        minHeight: "100vh",
      }}
    >
      <BackButton href="/sales-target" />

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
          Edit Sales Target
        </Typography>

        <Typography
          sx={{
            color: colors.textSecondary,
            mb: 4,
            fontSize: FONT_SIZE.BODY,
            fontFamily: FONT_FAMILY.BODY,
          }}
        >
          Step {step} of 4 - Update sales person target, achieved amount, due
          date, month, status, and notes.
        </Typography>

        <FormikProvider value={formik}>
          <form onSubmit={formik.handleSubmit}>
            <Grid container spacing={1}>
              {step === 1 && (
                <FormSection
                  title="1. Sales Person Information"
                  description="Update sales person ID and sales person name."
                >
                  {textField("Target ID *", "targetId")}
                  {textField("Sales Person ID *", "salesPersonId")}
                  {textField("Sales Person Name *", "salesPersonName")}
                </FormSection>
              )}

              {step === 2 && (
                <FormSection
                  title="2. Target Information"
                  description="Update target amount, achieved amount, remaining amount, due date, and month."
                >
                  {textField("Target Amount *", "targetAmount", "number")}
                  {textField("Achieved Amount *", "achievedAmount", "number")}

                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      fullWidth
                      type="number"
                      label="Remaining Amount"
                      name="remainingAmount"
                      value={remainingAmount}
                      slotProps={{
                        input: {
                          readOnly: true,
                        },
                      }}
                    />
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      select
                      fullWidth
                      label="Month *"
                      name="month"
                      value={formik.values.month}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.month &&
                        Boolean(formik.errors.month)
                      }
                      helperText={formik.touched.month && formik.errors.month}
                    >
                      {[
                        "January",
                        "February",
                        "March",
                        "April",
                        "May",
                        "June",
                        "July",
                        "August",
                        "September",
                        "October",
                        "November",
                        "December",
                      ].map((month) => (
                        <MenuItem key={month} value={month}>
                          {month}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>

                  {textField("Due Date *", "dueDate", "date")}
                </FormSection>
              )}

              {step === 3 && (
                <FormSection
                  title="3. Status Information"
                  description="Update current target status and system details."
                >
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
                      <MenuItem value="Completed">Completed</MenuItem>
                      <MenuItem value="In Progress">In Progress</MenuItem>
                      <MenuItem value="Pending">Pending</MenuItem>
                    </TextField>
                  </Grid>

                  {textField("Created On", "createdOn", "date")}
                  {textField("Updated Date", "updatedDate", "date")}
                  {textField("Created By", "createdBy")}
                </FormSection>
              )}

              {step === 4 && (
                <FormSection
                  title="4. Additional Information"
                  description="Update internal notes for this sales target."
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

                  {step < 4 ? (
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
                        onClick={() => router.push("/sales-target")}
                        sx={primaryButtonSx}
                      >
                        Cancel
                      </Button>

                      <Button
                        type="submit"
                        variant="contained"
                        sx={primaryButtonSx}
                      >
                        Update Target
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