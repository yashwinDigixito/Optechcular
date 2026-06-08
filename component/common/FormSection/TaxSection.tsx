"use client";

import { Grid, TextField, Typography, Box, Paper } from "@mui/material";
import { FormikProps } from "formik";
import { FrameFormValues } from "@/assets/types";

type Props = {
  formik: FormikProps<FrameFormValues>;
};

export default function TaxSection({ formik }: Props) {
  return (
    <>
      <Grid size={{ xs: 12, md: 6 }}>
        <TextField
          fullWidth
          label="HSN Code"
          name="hsn"
          value={formik.values.hsn}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.hsn && Boolean(formik.errors.hsn)}
          helperText={formik.touched.hsn && formik.errors.hsn}
          placeholder="e.g. 9003"
        />
      </Grid>

      <Grid size={{ xs: 12, md: 6 }}>
        <TextField
          fullWidth
          type="number"
          label="Tax %"
          name="tax"
          value={formik.values.tax}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.tax && Boolean(formik.errors.tax)}
          helperText={formik.touched.tax && formik.errors.tax}
          placeholder="e.g. 18"
        />
      </Grid>

      
    </>
  );
}