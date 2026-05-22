"use client";

import {
  FONT_FAMILY,
  FONT_SIZE,
  FONT_WEIGHT,
  themeConfig,
} from "@/assets/constants";
import { categories } from "@/assets/genericdata";
import BackButton, { primaryButtonSx }from "@/component/common/BackButton";
import FormSection from "@/component/common/FormSection";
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
import * as yup from "yup";

const categoryTypes = ["Product Category"];
const parentCategories = ["Eyewear", "Vision Care"];
const priorityLevels = ["High", "Medium", "Low"];

const warehouseLocations = [
  "Delhi Warehouse",
  "Mumbai Warehouse",
  "Noida Warehouse",
  "Bangalore Warehouse",
];

const validationSchema = yup.object({
  categoryName: yup.string().required("Category name is required"),
  categoryCode: yup.string().required("Category code is required"),
  categoryType: yup.string().required("Category type is required"),
  parentCategory: yup.string().required("Parent category is required"),
  priorityLevel: yup.string().required("Priority level is required"),
  warehouseLocation: yup.string().required("Warehouse location is required"),
  status: yup.string().required("Status is required"),
});

export default function EditCategoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const { colors, borderRadius } = themeConfig;
  const [step, setStep] = React.useState(1);

  const { id } = React.use(params);

  const category = React.useMemo(() => {
    return categories.find((item) => item.id === id);
  }, [id]);

  const formik = useFormik({
    initialValues: {
      categoryId: category?.categoryId || "",
      categoryName: category?.categoryName || "",
      categoryCode: category?.categoryCode || "",
      categoryType: category?.categoryType || "Product Category",
      parentCategory: category?.parentCategory || "",

      status: category?.status || "Active",
      displayOrder: category?.displayOrder || 1,
      priorityLevel: category?.priorityLevel || "Medium",

      totalProducts: category?.totalProducts || 0,
      activeProducts: category?.activeProducts || 0,
      totalBrands: category?.totalBrands || 0,
      revenueContribution: category?.revenueContribution || 0,

      stockQuantity: category?.stockQuantity || 0,
      lowStockProducts: category?.lowStockProducts || 0,
      warehouseLocation: category?.warehouseLocation || "",

      description: category?.description || "",
      notes: category?.notes || "",

      createdOn: category?.createdOn || "",
      updatedDate: new Date().toISOString().split("T")[0],
      createdBy: category?.createdBy || "",
    },
    enableReinitialize: true,
    validationSchema,
    onSubmit: (values) => {
      console.log("Updated Category Data Successfully:", values);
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
          Edit Category
        </Typography>

        <Typography
          sx={{
            color: colors.textSecondary,
            mb: 4,
            fontSize: FONT_SIZE.BODY,
            fontFamily: FONT_FAMILY.BODY,
          }}
        >
          Step {step} of 3 - Update category classification, inventory details,
          warehouse data, and business metrics.
        </Typography>

        <FormikProvider value={formik}>
          <form onSubmit={formik.handleSubmit}>
            <Grid container spacing={1}>
              {step === 1 && (
                <FormSection
                  title="1. Category Information"
                  description="Update category identity, classification, and operational settings."
                >
                  <Grid size={{ xs: 12, md: 4 }}>
                    <TextField
                      fullWidth
                      label="Category ID"
                      name="categoryId"
                      value={formik.values.categoryId}
                      onChange={formik.handleChange}
                    />
                  </Grid>

                  <Grid size={{ xs: 12, md: 4 }}>
                    <TextField
                      fullWidth
                      label="Category Name *"
                      name="categoryName"
                      value={formik.values.categoryName}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.categoryName &&
                        Boolean(formik.errors.categoryName)
                      }
                      helperText={
                        formik.touched.categoryName &&
                        formik.errors.categoryName
                      }
                    />
                  </Grid>

                  <Grid size={{ xs: 12, md: 4 }}>
                    <TextField
                      fullWidth
                      label="Category Code *"
                      name="categoryCode"
                      value={formik.values.categoryCode}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.categoryCode &&
                        Boolean(formik.errors.categoryCode)
                      }
                      helperText={
                        formik.touched.categoryCode &&
                        formik.errors.categoryCode
                      }
                    />
                  </Grid>

                  <Grid size={{ xs: 12, md: 4 }}>
                    <TextField
                      select
                      fullWidth
                      label="Category Type *"
                      name="categoryType"
                      value={formik.values.categoryType}
                      onChange={formik.handleChange}
                    >
                      {categoryTypes.map((type) => (
                        <MenuItem key={type} value={type}>
                          {type}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>

                  <Grid size={{ xs: 12, md: 4 }}>
                    <TextField
                      select
                      fullWidth
                      label="Parent Category *"
                      name="parentCategory"
                      value={formik.values.parentCategory}
                      onChange={formik.handleChange}
                    >
                      {parentCategories.map((cat) => (
                        <MenuItem key={cat} value={cat}>
                          {cat}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>

                  <Grid size={{ xs: 12, md: 4 }}>
                    <TextField
                      select
                      fullWidth
                      label="Priority Level *"
                      name="priorityLevel"
                      value={formik.values.priorityLevel}
                      onChange={formik.handleChange}
                    >
                      {priorityLevels.map((level) => (
                        <MenuItem key={level} value={level}>
                          {level}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>

                  <Grid size={{ xs: 12, md: 4 }}>
                    <TextField
                      select
                      fullWidth
                      label="Status *"
                      name="status"
                      value={formik.values.status}
                      onChange={formik.handleChange}
                    >
                      <MenuItem value="Active">Active</MenuItem>
                      <MenuItem value="Inactive">Inactive</MenuItem>
                    </TextField>
                  </Grid>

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
                  description="Update stock, products, brands, and revenue metrics."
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
                  description="Update warehouse location and internal notes."
                >
                  <Grid size={{ xs: 12, md: 3 }}>
                    <TextField
                      select
                      fullWidth
                      label="Warehouse Location *"
                      name="warehouseLocation"
                      value={formik.values.warehouseLocation}
                      onChange={formik.handleChange}
                    >
                      {warehouseLocations.map((location) => (
                        <MenuItem key={location} value={location}>
                          {location}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>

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
                        Update Category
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