"use client";

import {
  FONT_FAMILY,
  FONT_SIZE,
  FONT_WEIGHT,
  themeConfig,
} from "@/assets/constants";
import { materials } from "@/assets/genericdata";
import BackButton, {
  primaryButtonSx,
  secondaryButtonSx,
} from "@/component/common/BackButton";
import FormSection from "@/component/common/FormSection";
import { materialSchema } from "@/component/common/FormSection/validations";
import {
  Box,
  Button,
  Card,
  Grid,
  TextField,
  Typography,
} from "@mui/material";
import { FormikProvider, useFormik } from "formik";
import { fieldSx } from "@/component/common/FormSection/FormStyles";
import { useRouter } from "next/navigation";
import * as React from "react";
import { toast } from "react-toastify";

export default function EditMaterialPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const { colors, borderRadius } = themeConfig;
  const [step, setStep] = React.useState(1);

  const { id } = React.use(params);

  const material = React.useMemo(() => {
    return materials.find((item) => item.id === id);
  }, [id]);

  const formik = useFormik({
    initialValues: {
      materialId: material?.materialId || "",
      materialCode: material?.materialCode || "",
      materialName: material?.materialName || "",
      applicableFor: material?.applicableFor || "",
      categoryName: material?.categoryName || "",
      brandGroup: material?.brandGroup || "",
      linkedBrands: material?.linkedBrands?.join(", ") || "",
      purchasePrice: material?.purchasePrice || 0,
      sellingPrice: material?.sellingPrice || 0,
      tax: material?.tax || 0,
      hsnCode: material?.hsnCode || "",
      stockQuantity: material?.stockQuantity || 0,
      minimumStockLevel: material?.minimumStockLevel || 0,
      warehouseLocation: material?.warehouseLocation || "",
      supplierName: material?.supplierName || "",
      status: material?.status || "",
      description: material?.description || "",
      notes: material?.notes || "",
      createdOn: material?.createdOn || "",
      updatedDate: new Date().toISOString().split("T")[0],
      createdBy: material?.createdBy || "",
      lastModifiedBy: material?.lastModifiedBy || "",
    },
    enableReinitialize: true,
    validationSchema: materialSchema,
    onSubmit: (values) => {
      const payload = {
        ...values,
        linkedBrands: values.linkedBrands
          ? values.linkedBrands.split(",").map((item) => item.trim())
          : [],
      };

      console.log("Updated Material Data Successfully:", payload);
      toast.success("Updated successfully!");
      router.push("/products/materials");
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
          materialId: true,
          materialCode: true,
          materialName: true,
          applicableFor: true,
          categoryName: true,
          brandGroup: true,
          linkedBrands: true,
          status: true,
        },
        true
      );

      const hasError =
        (errors as Record<string, string>).materialId ||
        (errors as Record<string, string>).materialCode ||
        (errors as Record<string, string>).materialName ||
        (errors as Record<string, string>).applicableFor ||
        (errors as Record<string, string>).categoryName ||
        (errors as Record<string, string>).brandGroup ||
        (errors as Record<string, string>).linkedBrands ||
        (errors as Record<string, string>).status;

      if (!hasError) setStep(2);
      return;
    }

    if (step === 2) {
      formik.setTouched(
        {
          purchasePrice: true,
          sellingPrice: true,
          tax: true,
          hsnCode: true,
        },
        true
      );

      const hasError =
        (errors as Record<string, string>).purchasePrice ||
        (errors as Record<string, string>).sellingPrice ||
        (errors as Record<string, string>).tax ||
        (errors as Record<string, string>).hsnCode;

      if (!hasError) setStep(3);
      return;
    }

    if (step === 3) {
      formik.setTouched(
        {
          stockQuantity: true,
          minimumStockLevel: true,
          warehouseLocation: true,
          supplierName: true,
        },
        true
      );

      const hasError =
        (errors as Record<string, string>).stockQuantity ||
        (errors as Record<string, string>).minimumStockLevel ||
        (errors as Record<string, string>).warehouseLocation ||
        (errors as Record<string, string>).supplierName;

      if (!hasError) setStep(4);
      return;
    }
  };

  return (
    <Box sx={{ px: 3, background: colors.bgLight, minHeight: "100vh" }}>
      <BackButton href="/products/materials" />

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
          Edit Material
        </Typography>

        <Typography
          sx={{
            color: colors.textSecondary,
            mb: 4,
            fontSize: FONT_SIZE.BODY,
            fontFamily: FONT_FAMILY.BODY,
          }}
        >
          Step {step} of 4 - Update material details linked with brand, brand
          group, category, pricing, and stock information.
        </Typography>

        <FormikProvider value={formik}>
          <form onSubmit={formik.handleSubmit}>
            <Grid container spacing={1}>
              {step === 1 && (
                <FormSection
                  title="1. Material Information"
                  description="Update material identity, category, brand group, and applicable product type."
                >
                  {[
                    ["Material ID *", "materialId", "text", "e.g. MAT-1001"],
                    ["Material Code *", "materialCode", "text", "e.g. METAL-001"],
                    ["Material Name *", "materialName", "text", "e.g. Metal"],
                    ["Applicable For *", "applicableFor", "text", "e.g. Frame"],
                    ["Category Name *", "categoryName", "text", "e.g. Frame"],
                    ["Brand Group *", "brandGroup", "text", "e.g. Premium Brands"],
                    ["Linked Brands *", "linkedBrands", "text", "e.g. RayBan, Police"],
                    ["Status *", "status", "text", "e.g. Active"],
                  ].map(([label, name, type, placeholder]) => (
                    <Grid size={{ xs: 12, md: 6 }} key={name}>
                      {textField(label, name, type, placeholder)}
                    </Grid>
                  ))}
                </FormSection>
              )}

              {step === 2 && (
                <FormSection
                  title="2. Pricing & Tax Information"
                  description="Update purchase, selling price, tax, and HSN code."
                >
                  {[
                    ["Purchase Price *", "purchasePrice", "number"],
                    ["Selling Price *", "sellingPrice", "number"],
                    ["Tax % *", "tax", "number"],
                    ["HSN Code *", "hsnCode", "text"],
                  ].map(([label, name, type]) => (
                    <Grid size={{ xs: 12, md: 6 }} key={name}>
                      {textField(label, name, type)}
                    </Grid>
                  ))}
                </FormSection>
              )}

              {step === 3 && (
                <FormSection
                  title="3. Stock & Supplier Information"
                  description="Update stock quantity, minimum level, warehouse, and supplier."
                >
                  {[
                    ["Stock Quantity *", "stockQuantity", "number"],
                    ["Minimum Stock Level *", "minimumStockLevel", "number"],
                    ["Warehouse Location *", "warehouseLocation", "text"],
                    ["Supplier Name *", "supplierName", "text"],
                  ].map(([label, name, type]) => (
                    <Grid size={{ xs: 12, md: 6 }} key={name}>
                      {textField(label, name, type)}
                    </Grid>
                  ))}
                </FormSection>
              )}

              {step === 4 && (
                <FormSection
                  title="4. Additional Information"
                  description="Update description, notes, and modification information."
                >
                  <Grid size={{ xs: 12 }}>
                    {multilineField("Description *", "description")}
                  </Grid>

                  <Grid size={{ xs: 12 }}>
                    {multilineField("Notes *", "notes")}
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

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField(
                      "Last Modified By *",
                      "lastModifiedBy",
                      "text",
                      "e.g. Manager"
                    )}
                  </Grid>
                </FormSection>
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
                        onClick={() => router.push("/products/materials")}
                        sx={secondaryButtonSx}
                      >
                        Cancel
                      </Button>

                      <Button
                        type="submit"
                        variant="contained"
                        sx={primaryButtonSx}
                      >
                        Update Material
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