"use client";

import {
  FONT_FAMILY,
  FONT_SIZE,
  FONT_WEIGHT,
  themeConfig,
} from "@/assets/constants";
import { brands } from "@/assets/genericdata";
import BackButton, {
  primaryButtonSx,
  secondaryButtonSx,
} from "@/component/common/BackButton";
import FormSection from "@/component/common/FormSection";
import { brandGroupSchema} from "@/component/common/FormSection/validations";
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
import { fieldSx } from "@/component/common/FormSection/FormStyles";
import { useRouter } from "next/navigation";
import * as React from "react";
import { toast } from "react-toastify";

export default function EditBrandPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const { colors, borderRadius } = themeConfig;
  const [step, setStep] = React.useState(1);

  const { id } = React.use(params);

  const brand = React.useMemo(() => {
    return brands.find((item) => item.id === id);
  }, [id]);

  const brandTypes = Array.from(
    new Set(brands.map((item) => item.brandType).filter(Boolean))
  );

  const brandGroups = Array.from(
    new Set(brands.map((item) => item.brandGroup).filter(Boolean))
  );

  const categoriesList = Array.from(
    new Set(brands.map((item) => item.category).filter(Boolean))
  );

  const formik = useFormik({
    initialValues: {
      brandId: brand?.brandId || "",
      brandName: brand?.brandName || "",
      brandLogo: brand?.brandLogo || "",
      brandType: brand?.brandType || "",
      brandGroup: brand?.brandGroup || "",
      category: brand?.category || "",
      status: brand?.status || "Active",

      contactPerson: brand?.contactPerson || "",
      email: brand?.email || "",
      phone: brand?.phone || "",
      website: brand?.website || "",

      address: brand?.address || "",
      city: brand?.city || "",
      state: brand?.state || "",
      country: brand?.country || "",
      postalCode: brand?.postalCode || "",

      gstNumber: brand?.gstNumber || "",
      panNumber: brand?.panNumber || "",

      totalProducts: brand?.totalProducts || 0,
      activeProducts: brand?.activeProducts || 0,
      totalOrders: brand?.totalOrders || 0,
      revenue: brand?.revenue || 0,

      description: brand?.description || "",
      notes: brand?.notes || "",

      createdDate: brand?.createdDate || "",
      updatedDate: new Date().toISOString().split("T")[0],
      createdBy: brand?.createdBy || "",
    },
    enableReinitialize: true,
    validationSchema: brandGroupSchema,
    onSubmit: (values) => {
      console.log("Updated Brand Data Successfully:", values);
      toast.success("Updated successfully!");
      router.push("/products/brands");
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
        (errors as Record<string, string>).brandId ||
        (errors as Record<string, string>).brandName ||
        (errors as Record<string, string>).brandLogo ||
        (errors as Record<string, string>).brandType ||
        (errors as Record<string, string>).brandGroup ||
        (errors as Record<string, string>).category ||
        (errors as Record<string, string>).status;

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
        (errors as Record<string, string>).contactPerson ||
        (errors as Record<string, string>).email ||
        (errors as Record<string, string>).phone ||
        (errors as Record<string, string>).website;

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
        (errors as Record<string, string>).address ||
        (errors as Record<string, string>).city ||
        (errors as Record<string, string>).state ||
        (errors as Record<string, string>).country ||
        (errors as Record<string, string>).postalCode;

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
        (errors as Record<string, string>).gstNumber || (errors as Record<string, string>).panNumber;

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
        (errors as Record<string, string>).totalProducts ||
        (errors as Record<string, string>).activeProducts ||
        (errors as Record<string, string>).totalOrders ||
        (errors as Record<string, string>).revenue;

      if (!hasError) setStep(6);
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
          Edit Brand
        </Typography>

        <Typography
          sx={{
            color: colors.textSecondary,
            mb: 4,
            fontSize: FONT_SIZE.BODY,
            fontFamily: FONT_FAMILY.BODY,
          }}
        >
          Step {step} of 6 - Update brand details, contact information,
          address, tax details, and business statistics.
        </Typography>

        <FormikProvider value={formik}>
          <form onSubmit={formik.handleSubmit}>
            <Grid container spacing={1}>
              {step === 1 && (
                <FormSection
                  title="1. Brand Identity & Classification"
                  description="Update brand basic details, category, group, and status."
                >
                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Brand ID *", "brandId")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Brand Name *", "brandName")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Brand Logo URL *", "brandLogo")}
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
                    {selectField("Status *", "status", [
                      "Active",
                      "Inactive",
                    ])}
                  </Grid>
                </FormSection>
              )}

              {step === 2 && (
                <FormSection
                  title="2. Contact Information"
                  description="Update contact person and communication details."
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
                  description="Update brand office or supplier address details."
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
                  description="Update GST and PAN details if applicable."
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
                  description="Update or review business performance values."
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
                  description="Update description and internal notes."
                >
                  <Grid size={{ xs: 12 }}>
                    {textField("Description *", "description")}
                  </Grid>

                  <Grid size={{ xs: 12 }}>
                    {textField("Notes *", "notes")}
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
                        Update Brand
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