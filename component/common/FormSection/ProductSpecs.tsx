"use client";

import {  Grid, TextField, MenuItem, Typography, Box, Paper } from "@mui/material";
import { FormikProps } from "formik";
import { FrameFormValues } from "@/assets/types";

type Props = {
  formik: FormikProps<FrameFormValues>;
};

export default function ProductSpecs({ formik }: Props) {
  return (
    <>
      <Grid size={{ xs: 12, md: 6 }}>
        <TextField
          fullWidth
          label="Temple Material"
          name="templeMaterial"
          value={formik.values.templeMaterial}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.templeMaterial && Boolean(formik.errors.templeMaterial)}
          helperText={formik.touched.templeMaterial && formik.errors.templeMaterial}
          placeholder="e.g. Beta-Titanium, TR90"
        />
      </Grid>

      <Grid size={{ xs: 12, md: 6 }}>
        <TextField
          select
          fullWidth
          label="Category"
          name="category"
          value={formik.values.category}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.category && Boolean(formik.errors.category)}
          helperText={formik.touched.category && formik.errors.category}
        >
          <MenuItem value="Optical Frame">Optical Frame</MenuItem>
          <MenuItem value="Sunglasses">Sunglasses</MenuItem>
          <MenuItem value="RX-able">RX-able</MenuItem>
          <MenuItem value="Clip-on">Clip-on</MenuItem>
        </TextField>
      </Grid>

     
    </>
  );
}