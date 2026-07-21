"use client";

import {
  FONT_FAMILY,
  FONT_SIZE,
  FONT_WEIGHT,
  themeConfig,
} from "@/assets/constants";
import { categories } from "@/assets/genericdata";
import BackButton, {
  primaryButtonSx,
  secondaryButtonSx,
} from "@/component/common/BackButton";
import { fieldSx } from "@/component/common/FormSection/FormStyles";
import FormSection from "@/component/common/FormSection";
import { categorySchema } from "@/component/common/FormSection/validations";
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
import { toast } from "react-toastify";

const categoryTypes = ["Product Category"];
const parentCategories = ["Eyewear", "Vision Care"];
const priorityLevels = ["High", "Medium", "Low"];

const warehouseLocations = [
  "Delhi Warehouse",
  "Mumbai Warehouse",
  "Noida Warehouse",
  "Bangalore Warehouse",
];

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
    validationSchema: categorySchema,
    onSubmit: (values) => {
      console.log("Updated Category Data Successfully:", values);
      toast.success("Updated successfully!");
      router.push("/products/categories");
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
      value={(formik.values as unknown as Record<string, string | number | boolean>)[name]}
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
          categoryId: true,
          categoryName: true,
          categoryCode: true,
          categoryType: true,
          parentCategory: true,
          priorityLevel: true,
          status: true,
          description: true,
        },
        true
      );

      const hasError =
        (errors as Record<string, string>).categoryId ||
        (errors as Record<string, string>).categoryName ||
        (errors as Record<string, string>).categoryCode ||
        (errors as Record<string, string>).categoryType ||
        (errors as Record<string, string>).parentCategory ||
        (errors as Record<string, string>).priorityLevel ||
        (errors as Record<string, string>).status ||
        (errors as Record<string, string>).description;

      if (!hasError) setStep(2);
      return;
    }

    if (step === 2) {
      formik.setTouched(
        {
          totalProducts: true,
          activeProducts: true,
          totalBrands: true,
          revenueContribution: true,
          stockQuantity: true,
          lowStockProducts: true,
          displayOrder: true,
        },
        true
      );

      const hasError =
        (errors as Record<string, string>).totalProducts ||
        (errors as Record<string, string>).activeProducts ||
        (errors as Record<string, string>).totalBrands ||
        (errors as Record<string, string>).revenueContribution ||
        (errors as Record<string, string>).stockQuantity ||
        (errors as Record<string, string>).lowStockProducts ||
        (errors as Record<string, string>).displayOrder;

      if (!hasError) setStep(3);
      return;
    }
  };

  return (
    <Box sx={{ px: 3, background: colors.bgLight, minHeight: "100vh" }}>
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
                    {textField("Category ID *", "categoryId")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 4 }}>
                    {textField("Category Name *", "categoryName")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 4 }}>
                    {textField("Category Code *", "categoryCode")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 4 }}>
                    {selectField(
                      "Category Type *",
                      "categoryType",
                      categoryTypes
                    )}
                  </Grid>

                  <Grid size={{ xs: 12, md: 4 }}>
                    {selectField(
                      "Parent Category *",
                      "parentCategory",
                      parentCategories
                    )}
                  </Grid>

                  <Grid size={{ xs: 12, md: 4 }}>
                    {selectField(
                      "Priority Level *",
                      "priorityLevel",
                      priorityLevels
                    )}
                  </Grid>

                  <Grid size={{ xs: 12, md: 4 }}>
                    {selectField("Status *", "status", [
                      "Active",
                      "Inactive",
                    ])}
                  </Grid>

                  <Grid size={{ xs: 12 }}>
                    {multilineField("Description *", "description")}
                  </Grid>
                </FormSection>
              )}

              {step === 2 && (
                <FormSection
                  title="2. Inventory & Performance"
                  description="Update stock, products, brands, and revenue metrics."
                >
                  {[
                    ["Total Products *", "totalProducts"],
                    ["Active Products *", "activeProducts"],
                    ["Total Brands *", "totalBrands"],
                    ["Revenue Contribution *", "revenueContribution"],
                    ["Stock Quantity *", "stockQuantity"],
                    ["Low Stock Products *", "lowStockProducts"],
                    ["Display Order *", "displayOrder"],
                  ].map(([label, name]) => (
                    <Grid size={{ xs: 12, md: 3 }} key={name}>
                      {textField(label, name, "number")}
                    </Grid>
                  ))}
                </FormSection>
              )}

              {step === 3 && (
                <FormSection
                  title="3. Warehouse Information"
                  description="Update warehouse location and internal notes."
                >
                  <Grid size={{ xs: 12, md: 4 }}>
                    {selectField(
                      "Warehouse Location *",
                      "warehouseLocation",
                      warehouseLocations
                    )}
                  </Grid>

                  <Grid size={{ xs: 12, md: 4 }}>
                    {textField("Created On *", "createdOn", "date")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 4 }}>
                    {textField("Updated Date *", "updatedDate", "date")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 4 }}>
                    {textField("Created By *", "createdBy")}
                  </Grid>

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
                        onClick={() => router.push("/products/categories")}
                        sx={secondaryButtonSx}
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