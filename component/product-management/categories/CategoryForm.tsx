"use client";

import {
  FONT_FAMILY,
  FONT_SIZE,
  FONT_WEIGHT,
  themeConfig,
} from "@/assets/constants";
import BackButton, { primaryButtonSx }from "@/component/common/BackButton";
import FormSection from "@/component/common/FormSection";
import {
  Box,
  Button,
  Card,
  Grid,
  TextField,
  Typography,
} from "@mui/material";
import { FormikProvider, useFormik } from "formik";
import { useRouter } from "next/navigation";
import { useState } from "react";
import * as yup from "yup";

const validationSchema = yup.object({
  categoryName: yup.string().required("Category name is required"),
  categoryCode: yup.string().required("Category code is required"),
  categoryType: yup.string().required("Category type is required"),
  parentCategory: yup.string().required("Parent category is required"),
  priorityLevel: yup.string().required("Priority level is required"),
  warehouseLocation: yup.string().required("Warehouse location is required"),
  status: yup.string().required("Status is required"),
});

export default function CategoryForm() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const { colors, borderRadius } = themeConfig;

  const formik = useFormik({
    initialValues: {
      categoryId: "",
      categoryName: "",
      categoryCode: "",
      categoryType: "",
      parentCategory: "",
      status: "",
      displayOrder: 1,
      priorityLevel: "",
      totalProducts: 0,
      activeProducts: 0,
      totalBrands: 0,
      revenueContribution: 0,
      stockQuantity: 0,
      lowStockProducts: 0,
      warehouseLocation: "",
      description: "",
      notes: "",
      createdOn: new Date().toISOString().split("T")[0],
      updatedDate: "",
      createdBy: "Admin",
    },
    validationSchema,
    onSubmit: (values) => {
      console.log("Category Data Saved Successfully:", values);
      router.push("/products/categories");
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
      <BackButton href="/products/categories" />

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
          Add Category
        </Typography>

        <Typography
          sx={{
            color: colors.textSecondary,
            mb: 4,
            fontSize: FONT_SIZE.BODY,
            fontFamily: FONT_FAMILY.BODY,
          }}
        >
          Step {step} of 3 - Create and manage optical product categories,
          stock information, and business metrics.
        </Typography>

        <FormikProvider value={formik}>
          <form onSubmit={formik.handleSubmit}>
            <Grid container spacing={1}>
              {step === 1 && (
                <FormSection
                  title="1. Category Information"
                  description="Configure category identity and operational settings."
                >
                  {[
                    ["Category ID", "categoryId", "e.g. CAT-1001"],
                    ["Category Name *", "categoryName", "e.g. Frame"],
                    ["Category Code *", "categoryCode", "e.g. FRAME"],
                    ["Category Type *", "categoryType", "e.g. Product Category"],
                    ["Parent Category *", "parentCategory", "e.g. Eyewear"],
                    ["Priority Level *", "priorityLevel", "e.g. High"],
                    ["Status *", "status", "e.g. Active"],
                  ].map(([label, name, placeholder]) => (
                    <Grid size={{ xs: 12, md: 3 }} key={name}>
                      <TextField
                        fullWidth
                        label={label}
                        name={name}
                        value={(formik.values as any)[name]}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={
                          (formik.touched as any)[name] &&
                          Boolean((formik.errors as any)[name])
                        }
                        helperText={
                          (formik.touched as any)[name] &&
                          (formik.errors as any)[name]
                        }
                        placeholder={placeholder}
                      />
                    </Grid>
                  ))}

                  <Grid size={{ xs: 12 }}>
                    <TextField
                      fullWidth
                      multiline
                      minRows={3}
                      label="Description"
                      name="description"
                      value={formik.values.description}
                      onChange={formik.handleChange}
                    />
                  </Grid>
                </FormSection>
              )}

              {step === 2 && (
                <FormSection
                  title="2. Inventory & Performance"
                  description="Track stock, products, and revenue metrics."
                >
                  {[
                    ["Total Products", "totalProducts"],
                    ["Active Products", "activeProducts"],
                    ["Total Brands", "totalBrands"],
                    ["Revenue Contribution", "revenueContribution"],
                    ["Stock Quantity", "stockQuantity"],
                    ["Low Stock Products", "lowStockProducts"],
                    ["Display Order", "displayOrder"],
                  ].map(([label, name]) => (
                    <Grid size={{ xs: 12, md: 3 }} key={name}>
                      <TextField
                        fullWidth
                        type="number"
                        label={label}
                        name={name}
                        value={(formik.values as any)[name]}
                        onChange={formik.handleChange}
                      />
                    </Grid>
                  ))}
                </FormSection>
              )}

              {step === 3 && (
                <FormSection
                  title="3. Warehouse Information"
                  description="Manage warehouse and notes."
                >
                  <Grid size={{ xs: 12, md: 6 }}>
                    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
                      <TextField
                        fullWidth
                        label="Warehouse Location *"
                        name="warehouseLocation"
                        value={formik.values.warehouseLocation}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={
                          formik.touched.warehouseLocation &&
                          Boolean(formik.errors.warehouseLocation)
                        }
                        helperText={
                          formik.touched.warehouseLocation &&
                          formik.errors.warehouseLocation
                        }
                        placeholder="e.g. Delhi Warehouse"
                      />

                      <TextField
                        fullWidth
                        multiline
                        minRows={3}
                        label="Notes"
                        name="notes"
                        value={formik.values.notes}
                        onChange={formik.handleChange}
                      />
                    </Box>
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
                    variant="outlined"
                    disabled={step === 1}
                    onClick={() => setStep((prev) => prev - 1)}
                    sx={primaryButtonSx}
                  >
                    Back
                  </Button>

                  {step < 3 ? (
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
                        onClick={() => router.push("/products/categories")}
                        sx={primaryButtonSx}
                      >
                        Cancel
                      </Button>

                      <Button
                        type="submit"
                        variant="contained"
                        sx={primaryButtonSx}
                      >
                        Save Category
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