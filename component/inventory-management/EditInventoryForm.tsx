"use client";

import {
  FONT_FAMILY,
  FONT_SIZE,
  FONT_WEIGHT,
  themeConfig,
} from "@/assets/constants";
import { Inventory } from "@/assets/types";
import BackButton, {
  primaryButtonSx,
  secondaryButtonSx,
} from "@/component/common/BackButton";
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
import { toast } from "react-toastify";
import { inventorySchema } from "../common/FormSection/validations";
import { fieldSx } from "@/component/common/FormSection/FormStyles";

interface Props {
  inventory: Inventory;
}

export default function EditInventoryForm({ inventory }: Props) {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const { colors, borderRadius } = themeConfig;

  const formik = useFormik({
    initialValues: {
      productName: inventory.productName || "",
      sku: inventory.sku || "",
      barcode: inventory.barcode || "",
      category: inventory.category || "",
      brand: inventory.brand || "",
      brandGroup: inventory.brandGroup || "",
      material: inventory.material || "",
      rimShape: inventory.rimShape || "",
      branch: inventory.branch || "",
      stock: inventory.stock || 0,
      minStock: inventory.minStock || 0,
      unitOfMeasure: inventory.unitOfMeasure || "",
      costPrice: inventory.costPrice || 0,
      price: inventory.price || 0,
      currency: inventory.currency || "INR",
      status: inventory.status || "",
      supplier: inventory.supplier || "",
      location: inventory.location || "",
      createdOn: inventory.createdOn || "",
      updatedDate: new Date().toISOString().split("T")[0],
      createdBy: inventory.createdBy || "",
      notes: inventory.notes || "",
    },
    enableReinitialize: true,
    validationSchema: inventorySchema,
    onSubmit: (values) => {
      console.log("Updated Inventory Data Successfully:", values);
      toast.success("Updated successfully!");
      router.push("/inventory");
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
          productName: true,
          sku: true,
          barcode: true,
          category: true,
          brand: true,
          brandGroup: true,
          material: true,
          rimShape: true,
        },
        true
      );

      const hasError =
        (errors as Record<string, string>).productName ||
        (errors as Record<string, string>).sku ||
        (errors as Record<string, string>).barcode ||
        (errors as Record<string, string>).category ||
        (errors as Record<string, string>).brand ||
        (errors as Record<string, string>).brandGroup ||
        (errors as Record<string, string>).material ||
        (errors as Record<string, string>).rimShape;

      if (!hasError) setStep(2);
      return;
    }

    if (step === 2) {
      formik.setTouched(
        {
          branch: true,
          stock: true,
          minStock: true,
          unitOfMeasure: true,
        },
        true
      );

      const hasError =
        (errors as Record<string, string>).branch ||
        (errors as Record<string, string>).stock ||
        (errors as Record<string, string>).minStock ||
        (errors as Record<string, string>).unitOfMeasure;

      if (!hasError) setStep(3);
      return;
    }

    if (step === 3) {
      formik.setTouched(
        {
          costPrice: true,
          price: true,
          currency: true,
          status: true,
        },
        true
      );

      const hasError =
        (errors as Record<string, string>).costPrice ||
        (errors as Record<string, string>).price ||
        (errors as Record<string, string>).currency ||
        (errors as Record<string, string>).status;

      if (!hasError) setStep(4);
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
      <BackButton href="/inventory" />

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
          Edit Inventory
        </Typography>

        <Typography
          sx={{
            color: colors.textSecondary,
            mb: 4,
            fontSize: FONT_SIZE.BODY,
            fontFamily: FONT_FAMILY.BODY,
          }}
        >
          Step {step} of 4 - Update inventory details linked with category,
          brand, brand group, material, and rim shape.
        </Typography>

        <FormikProvider value={formik}>
          <form onSubmit={formik.handleSubmit}>
            <Grid container spacing={1}>
              {step === 1 && (
                <FormSection
                  title="1. Product Information"
                  description="Update product identity, SKU, barcode, and classification details."
                >
                  {[
                    [
                      "Product Name *",
                      "productName",
                      "text",
                      "e.g. RayBan Aviator Metal Frame",
                    ],
                    ["SKU *", "sku", "text", "e.g. RB-AVI-MET-001"],
                    ["Barcode *", "barcode", "text", "e.g. 123456789"],
                    ["Category *", "category", "text", "e.g. Frame"],
                    ["Brand *", "brand", "text", "e.g. RayBan"],
                    [
                      "Brand Group *",
                      "brandGroup",
                      "text",
                      "e.g. Premium Brands",
                    ],
                    ["Material *", "material", "text", "e.g. Metal"],
                    ["Rim Shape *", "rimShape", "text", "e.g. Aviator"],
                  ].map(([label, name, type, placeholder]) => (
                    <Grid size={{ xs: 12, md: 6 }} key={name}>
                      {textField(label, name, type, placeholder)}
                    </Grid>
                  ))}
                </FormSection>
              )}

              {step === 2 && (
                <FormSection
                  title="2. Stock Details"
                  description="Update branch, stock quantity, and unit details."
                >
                  {[
                    ["Branch *", "branch", "text", "e.g. Delhi"],
                    ["Current Stock *", "stock", "number", "e.g. 25"],
                    ["Minimum Stock *", "minStock", "number", "e.g. 10"],
                    ["Unit of Measure *", "unitOfMeasure", "text", "e.g. Pair"],
                  ].map(([label, name, type, placeholder]) => (
                    <Grid size={{ xs: 12, md: 6 }} key={name}>
                      {textField(label, name, type, placeholder)}
                    </Grid>
                  ))}
                </FormSection>
              )}

              {step === 3 && (
                <FormSection
                  title="3. Pricing Information"
                  description="Update cost price, selling price, and currency."
                >
                  {[
                    ["Cost Price *", "costPrice", "number", "e.g. 3200"],
                    ["Selling Price *", "price", "number", "e.g. 4500"],
                    ["Currency *", "currency", "text", "e.g. INR"],
                    ["Status *", "status", "text", "e.g. In Stock"],
                  ].map(([label, name, type, placeholder]) => (
                    <Grid size={{ xs: 12, md: 6 }} key={name}>
                      {textField(label, name, type, placeholder)}
                    </Grid>
                  ))}
                </FormSection>
              )}

              {step === 4 && (
                <FormSection
                  title="4. Supplier & Location"
                  description="Update supplier, warehouse location, and internal notes."
                >
                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField(
                      "Supplier *",
                      "supplier",
                      "text",
                      "e.g. Vision Metals Pvt Ltd"
                    )}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField(
                      "Location *",
                      "location",
                      "text",
                      "e.g. Delhi Warehouse - Aisle 4, Shelf B"
                    )}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Created On *", "createdOn", "date")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Updated Date *", "updatedDate", "date")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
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

                  {step < 4 ? (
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
                        onClick={() => router.push("/inventory")}
                        sx={secondaryButtonSx}
                      >
                        Cancel
                      </Button>

                      <Button
                        type="submit"
                        variant="contained"
                        sx={primaryButtonSx}
                      >
                        Update Inventory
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