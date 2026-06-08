"use client";

import {
  FONT_FAMILY,
  FONT_SIZE,
  FONT_WEIGHT,
  themeConfig,
} from "@/assets/constants";
import BackButton, {
  primaryButtonSx,
  secondaryButtonSx,
} from "@/component/common/BackButton";
import FormSection from "@/component/common/FormSection";
import { brandGroupSchema } from "@/component/common/FormSection/validations";
import {
  Box,
  Button,
  Card,
  Grid,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";
import { fieldSx } from "@/component/common/FormSection/FormStyles";
import { FormikProvider, useFormik } from "formik";
import { useRouter } from "next/navigation";
import { useState } from "react";

const categoriesList = ["Contact Lens", "Optical Lens", "Frame", "Accessories"];
const brandTypes = ["Manufacturer", "Supplier", "Distributor", "Private Label"];
const brandGroups = ["Premium Brands", "Budget Brands", "Luxury Brands"];

export default function BrandForm() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const { colors, borderRadius } = themeConfig;

  const formik = useFormik({
    initialValues: {
      brandId: "",
      brandName: "",
      brandLogo: "",
      brandType: "",
      brandGroup: "",
      category: "",
      status: "Active",

      contactPerson: "",
      email: "",
      phone: "",
      website: "",

      address: "",
      city: "",
      state: "",
      country: "",
      postalCode: "",

      gstNumber: "",
      panNumber: "",

      totalProducts: 0,
      activeProducts: 0,
      totalOrders: 0,
      revenue: 0,

      description: "",
      notes: "",

      createdDate: new Date().toISOString().split("T")[0],
      updatedDate: "",
      createdBy: "",
    },
    validationSchema: brandGroupSchema,
    onSubmit: (values) => {
      console.log("Brand Data Saved Successfully:", values);
      router.push("/products/brands");
    },
  });

  const textField = (
    label: string,
    name: string,
    type: string = "text",
    placeholder?: string
  ) => (
    <TextField
      fullWidth
      type={type}
      label={label}
      name={name}
      value={(formik.values as any)[name]}
      onChange={formik.handleChange}
      onBlur={formik.handleBlur}
      placeholder={placeholder}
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
        (formik.touched as any)[name] && (formik.errors as any)[name]
      )}
      helperText={
        (formik.touched as any)[name] ? (formik.errors as any)[name] : ""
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
      value={(formik.values as any)[name]}
      onChange={formik.handleChange}
      onBlur={formik.handleBlur}
      sx={fieldSx}
      error={Boolean(
        (formik.touched as any)[name] && (formik.errors as any)[name]
      )}
      helperText={
        (formik.touched as any)[name] ? (formik.errors as any)[name] : ""
      }
    >
      {options.map((option) => (
        <MenuItem key={option} value={option}>
          {option}
        </MenuItem>
      ))}
    </TextField>
  );

  const handleNext = async () => {
    const errors = await formik.validateForm();

    if (step === 1) {
      formik.setTouched(
        {
          brandId: true,
          brandName: true,
          brandLogo: true,
          brandType: true,
          brandGroup: true,
          category: true,
          status: true,
        },
        true
      );

      const hasError =
        (errors as any).brandId ||
        (errors as any).brandName ||
        (errors as any).brandLogo ||
        (errors as any).brandType ||
        (errors as any).brandGroup ||
        (errors as any).category ||
        (errors as any).status;

      if (!hasError) setStep(2);
      return;
    }

    if (step === 2) {
      formik.setTouched(
        {
          contactPerson: true,
          email: true,
          phone: true,
          website: true,
        },
        true
      );

      const hasError =
        (errors as any).contactPerson ||
        (errors as any).email ||
        (errors as any).phone ||
        (errors as any).website;

      if (!hasError) setStep(3);
      return;
    }

    if (step === 3) {
      formik.setTouched(
        {
          address: true,
          city: true,
          state: true,
          country: true,
          postalCode: true,
        },
        true
      );

      const hasError =
        (errors as any).address ||
        (errors as any).city ||
        (errors as any).state ||
        (errors as any).country ||
        (errors as any).postalCode;

      if (!hasError) setStep(4);
      return;
    }

    if (step === 4) {
      formik.setTouched(
        {
          gstNumber: true,
          panNumber: true,
        },
        true
      );

      const hasError =
        (errors as any).gstNumber || (errors as any).panNumber;

      if (!hasError) setStep(5);
      return;
    }

    if (step === 5) {
      formik.setTouched(
        {
          totalProducts: true,
          activeProducts: true,
          totalOrders: true,
          revenue: true,
        },
        true
      );

      const hasError =
        (errors as any).totalProducts ||
        (errors as any).activeProducts ||
        (errors as any).totalOrders ||
        (errors as any).revenue;

      if (!hasError) setStep(6);
      return;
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
      <BackButton href="/products/brands" />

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
          Add Brand
        </Typography>

        <Typography
          sx={{
            color: colors.textSecondary,
            mb: 4,
            fontSize: FONT_SIZE.BODY,
            fontFamily: FONT_FAMILY.BODY,
          }}
        >
          Step {step} of 6 - Register brand details, contact information,
          address, tax details, and business statistics.
        </Typography>

        <FormikProvider value={formik}>
          <form onSubmit={formik.handleSubmit}>
            <Grid container spacing={1}>
              {step === 1 && (
                <FormSection
                  title="1. Brand Identity & Classification"
                  description="Add brand basic details, category, group, and status."
                >
                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Brand ID *", "brandId", "text", "e.g. BRD-001")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Brand Name *", "brandName", "text", "e.g. RayBan")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Brand Logo URL *", "brandLogo", "text", "Enter logo image URL")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {selectField("Brand Type *", "brandType", brandTypes)}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {selectField("Brand Group *", "brandGroup", brandGroups)}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {selectField("Category *", "category", categoriesList)}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {selectField("Status *", "status", ["Active", "Inactive"])}
                  </Grid>
                </FormSection>
              )}

              {step === 2 && (
                <FormSection
                  title="2. Contact Information"
                  description="Add contact person and communication details."
                >
                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Contact Person *", "contactPerson")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Email *", "email", "email")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Phone *", "phone")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Website *", "website")}
                  </Grid>
                </FormSection>
              )}

              {step === 3 && (
                <FormSection
                  title="3. Address Information"
                  description="Add brand office or supplier address details."
                >
                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Address *", "address")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("City *", "city")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("State *", "state")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Country *", "country")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Postal Code *", "postalCode")}
                  </Grid>
                </FormSection>
              )}

              {step === 4 && (
                <FormSection
                  title="4. Tax Information"
                  description="Add GST and PAN details if applicable."
                >
                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("GST Number *", "gstNumber")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("PAN Number *", "panNumber")}
                  </Grid>
                </FormSection>
              )}

              {step === 5 && (
                <FormSection
                  title="5. Business Statistics"
                  description="These values can be auto calculated later."
                >
                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Total Products *", "totalProducts", "number")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Active Products *", "activeProducts", "number")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Total Orders *", "totalOrders", "number")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Revenue *", "revenue", "number")}
                  </Grid>
                </FormSection>
              )}

              {step === 6 && (
                <FormSection
                  title="6. Additional Information"
                  description="Add description and internal notes."
                >
                  <Grid size={{ xs: 12 }}>
                    {textField("Description *", "description")}
                  </Grid>

                  <Grid size={{ xs: 12 }}>
                    {textField("Notes *", "notes")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Created Date *", "createdDate", "date")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Updated Date *", "updatedDate", "date")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Created By *", "createdBy")}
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
                      Please review the highlighted red sections above. Make
                      sure all required fields are filled.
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

                  {step < 6 ? (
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
                        onClick={() => router.push("/products/brands")}
                        sx={secondaryButtonSx}
                      >
                        Cancel
                      </Button>

                      <Button
                        type="submit"
                        variant="contained"
                        sx={primaryButtonSx}
                      >
                        Save Brand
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