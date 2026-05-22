"use client";

import {
  FONT_FAMILY,
  FONT_SIZE,
  FONT_WEIGHT,
  themeConfig,
} from "@/assets/constants";
import { contactLenses } from "@/assets/genericdata";
import { ContactLens } from "@/assets/types";
import BackButton, { primaryButtonSx }from "@/component/common/BackButton";
import FormSection from "@/component/common/FormSection";
import ContactLensVariants from "@/component/common/FormSection/ContactLensVariants";
import { contactLensValidation } from "@/component/common/FormSection/validations";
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
import * as React from "react";

export default function EditContactLensPage({
  params,
}: {
  params: Promise<{
    id: string;
  }>;
}) {
  const router = useRouter();
  const { colors, borderRadius } = themeConfig;
  const [step, setStep] = React.useState(1);

  const { id } = React.use(params);

  const lens = React.useMemo(() => {
    return contactLenses.find((item) => item.id === id);
  }, [id]);

  const formik = useFormik<ContactLens>({
    initialValues: {
      productCode: lens?.productCode || "",
      lensName: lens?.lensName || "",
      brand: lens?.brand || "",
      productType: lens?.productType || "Rx",
      powerType: lens?.powerType || "Spherical",
      modality: lens?.modality || "Monthly",
      material: lens?.material || "",
      baseCurve: lens?.baseCurve || "",
      diameter: lens?.diameter || "",
      hsnCode: lens?.hsnCode || "",
      tax: lens?.tax || "",
      mrp: lens?.mrp || "",
      sellingPrice: lens?.sellingPrice || "",
      stock: lens?.stock || "",
      status: lens?.status || "Active",
      variants: lens?.variants || [],
    },
    enableReinitialize: true,
    validationSchema: contactLensValidation,
    onSubmit: (values) => {
      console.log("Contact Lens Record Updated Successfully:", values);
      router.push("/products/contact-lens");
    },
  });

  

  return (
    <Box
      sx={{
        px: 3,
        background: colors.bgLight,
        minHeight: "100vh",
      }}
    >
      <BackButton href="/products/contact-lens" />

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
          Edit Contact Lens
        </Typography>

        <Typography
          sx={{
            color: colors.textSecondary,
            mb: 4,
            fontSize: FONT_SIZE.BODY,
            fontFamily: FONT_FAMILY.BODY,
          }}
        >
          Step {step} of 4 - Modify contact lens specifications, technical fit
          curves, pricing parameters, and variants.
        </Typography>

        <FormikProvider value={formik}>
          <form onSubmit={formik.handleSubmit}>
            <Grid container spacing={1}>
              {step === 1 && (
                <FormSection
                  title="1. Contact Lens Brand & Modality Specs"
                  description="Power configuration style, modality lifespan classifications, and unique manufacturer codes."
                >
                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      select
                      fullWidth
                      label="Power Type *"
                      name="powerType"
                      value={formik.values.powerType}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.powerType &&
                        Boolean(formik.errors.powerType)
                      }
                      helperText={
                        formik.touched.powerType && formik.errors.powerType
                      }
                    >
                      <MenuItem value="Spherical">Spherical</MenuItem>
                      <MenuItem value="Astigmatism">Astigmatism</MenuItem>
                      <MenuItem value="Progressive">Progressive</MenuItem>
                    </TextField>
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      fullWidth
                      label="Select Brand *"
                      name="brand"
                      value={formik.values.brand}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={formik.touched.brand && Boolean(formik.errors.brand)}
                      helperText={formik.touched.brand && formik.errors.brand}
                    />
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      select
                      fullWidth
                      label="Select Modality *"
                      name="modality"
                      value={formik.values.modality}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.modality &&
                        Boolean(formik.errors.modality)
                      }
                      helperText={
                        formik.touched.modality && formik.errors.modality
                      }
                    >
                      <MenuItem value="Daily">Daily</MenuItem>
                      <MenuItem value="BiWeekly">BiWeekly</MenuItem>
                      <MenuItem value="Monthly">Monthly</MenuItem>
                      <MenuItem value="Quarterly">Quarterly</MenuItem>
                      <MenuItem value="Yearly">Yearly</MenuItem>
                    </TextField>
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      fullWidth
                      label="Product Code *"
                      name="productCode"
                      value={formik.values.productCode}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.productCode &&
                        Boolean(formik.errors.productCode)
                      }
                      helperText={
                        formik.touched.productCode && formik.errors.productCode
                      }
                    />
                  </Grid>

                  <Grid size={{ xs: 12 }}>
                    <TextField
                      fullWidth
                      label="Product Name *"
                      name="lensName"
                      value={formik.values.lensName}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.lensName &&
                        Boolean(formik.errors.lensName)
                      }
                      helperText={
                        formik.touched.lensName && formik.errors.lensName
                      }
                    />
                  </Grid>
                </FormSection>
              )}

              {step === 2 && (
                <FormSection
                  title="2. Technical & Material Parameters"
                  description="Technical dimensional attributes and polymer composition tags for laboratory fittings."
                >
                  <Grid size={{ xs: 12, md: 3 }}>
                    <TextField
                      fullWidth
                      label="Base Curve (BC) *"
                      name="baseCurve"
                      value={formik.values.baseCurve}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.baseCurve &&
                        Boolean(formik.errors.baseCurve)
                      }
                      helperText={
                        formik.touched.baseCurve && formik.errors.baseCurve
                      }
                    />
                  </Grid>

                  <Grid size={{ xs: 12, md: 3 }}>
                    <TextField
                      fullWidth
                      label="Diameter (DIA) *"
                      name="diameter"
                      value={formik.values.diameter}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.diameter &&
                        Boolean(formik.errors.diameter)
                      }
                      helperText={
                        formik.touched.diameter && formik.errors.diameter
                      }
                    />
                  </Grid>

                  <Grid size={{ xs: 12, md: 3 }}>
                    <TextField
                      fullWidth
                      label="Select Material *"
                      name="material"
                      value={formik.values.material}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.material &&
                        Boolean(formik.errors.material)
                      }
                      helperText={
                        formik.touched.material && formik.errors.material
                      }
                    />
                  </Grid>

                  <Grid size={{ xs: 12, md: 3 }}>
                    <TextField
                      select
                      fullWidth
                      label="Select Product Type *"
                      name="productType"
                      value={formik.values.productType}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.productType &&
                        Boolean(formik.errors.productType)
                      }
                      helperText={
                        formik.touched.productType && formik.errors.productType
                      }
                    >
                      <MenuItem value="Rx">Rx (Prescription)</MenuItem>
                      <MenuItem value="Stock">Stock (Over Counter)</MenuItem>
                    </TextField>
                  </Grid>
                </FormSection>
              )}

              {step === 3 && (
                <FormSection
                  title="3. Financial Compliance & MRP Limits"
                  description="Government audit HSN codes, tax percentages, and retail price guidelines."
                >
                  <Grid size={{ xs: 12, md: 4 }}>
                    <TextField
                      fullWidth
                      label="HSN Code *"
                      name="hsnCode"
                      value={formik.values.hsnCode}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.hsnCode &&
                        Boolean(formik.errors.hsnCode)
                      }
                      helperText={
                        formik.touched.hsnCode && formik.errors.hsnCode
                      }
                    />
                  </Grid>

                  <Grid size={{ xs: 12, md: 4 }}>
                    <TextField
                      fullWidth
                      label="Tax Rate % *"
                      name="tax"
                      value={formik.values.tax}
                      onChange={(e) => {
                        const val = e.target.value;

                        if (val === "") {
                          formik.setFieldValue("tax", "");
                          return;
                        }

                        if (!isNaN(Number(val))) {
                          formik.setFieldValue("tax", Number(val));
                        }
                      }}
                      onBlur={formik.handleBlur}
                      error={formik.touched.tax && Boolean(formik.errors.tax)}
                      helperText={formik.touched.tax && formik.errors.tax}
                    />
                  </Grid>

                  <Grid size={{ xs: 12, md: 4 }}>
                    <TextField
                      fullWidth
                      label="Max Retail Price MRP (₹) *"
                      name="mrp"
                      value={formik.values.mrp}
                      onChange={(e) => {
                        const val = e.target.value;

                        if (val === "") {
                          formik.setFieldValue("mrp", "");
                          return;
                        }

                        if (!isNaN(Number(val))) {
                          formik.setFieldValue("mrp", Number(val));
                        }
                      }}
                      onBlur={formik.handleBlur}
                      error={formik.touched.mrp && Boolean(formik.errors.mrp)}
                      helperText={formik.touched.mrp && formik.errors.mrp}
                    />
                  </Grid>
                </FormSection>
              )}

              {step === 4 && (
               
                  <Grid size={{ xs: 12 }}>
                    <ContactLensVariants formik={formik} />
                  </Grid>
              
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
                      Please review the highlighted red sections above. Make
                      sure all variants have SPH powers, SKUs, and unique
                      barcodes.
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
                    variant="outlined"
                    disabled={step === 1}
                    onClick={() => setStep((prev) => prev - 1)}
                    sx={primaryButtonSx}
                  >
                    Back
                  </Button>

                  {step < 4 ? (
                    <Button
                      variant="contained"
                      onClick={() => setStep((prev) => prev + 1)}
                      sx={primaryButtonSx}
                    >
                      Save & Next
                    </Button>
                  ) : (
                    <Box sx={{ display: "flex", gap: 2 }}>
                      <Button
                        variant="outlined"
                        onClick={() => router.push("/products/contact-lens")}
                        sx={primaryButtonSx}
                      >
                        Cancel
                      </Button>

                      <Button
                        type="submit"
                        variant="contained"
                        sx={primaryButtonSx}
                      >
                        Update Contact Lens Record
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