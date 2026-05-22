"use client";

import {
  FONT_FAMILY,
  FONT_SIZE,
  FONT_WEIGHT,
  themeConfig,
} from "@/assets/constants";
import { materials } from "@/assets/genericdata";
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
import * as React from "react";
import * as yup from "yup";

const validationSchema = yup.object({
  materialName: yup.string().required("Material name is required"),
  materialCode: yup.string().required("Material code is required"),
  applicableFor: yup.string().required("Applicable for is required"),
  categoryName: yup.string().required("Category name is required"),
  brandGroup: yup.string().required("Brand group is required"),
  supplierName: yup.string().required("Supplier name is required"),
  warehouseLocation: yup.string().required("Warehouse location is required"),
  status: yup.string().required("Status is required"),
});

export default function EditMaterialPage({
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
    validationSchema,
    onSubmit: (values) => {
      const payload = {
        ...values,
        linkedBrands: values.linkedBrands
          ? values.linkedBrands.split(",").map((item) => item.trim())
          : [],
      };

      console.log("Updated Material Data Successfully:", payload);
      router.push("/products/materials");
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
                    ["Material ID", "materialId", "e.g. MAT-1001"],
                    ["Material Code *", "materialCode", "e.g. METAL-001"],
                    ["Material Name *", "materialName", "e.g. Metal"],
                    ["Applicable For *", "applicableFor", "e.g. Frame"],
                    ["Category Name *", "categoryName", "e.g. Frame"],
                    ["Brand Group *", "brandGroup", "e.g. Premium Brands"],
                    ["Linked Brands", "linkedBrands", "e.g. RayBan, Police"],
                    ["Status *", "status", "e.g. Active"],
                  ].map(([label, name, placeholder]) => (
                    <Grid size={{ xs: 12, md: 6 }} key={name}>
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
                </FormSection>
              )}

              {step === 2 && (
                <FormSection
                  title="2. Pricing & Tax Information"
                  description="Update purchase, selling price, tax, and HSN code."
                >
                  {[
                    ["Purchase Price", "purchasePrice"],
                    ["Selling Price", "sellingPrice"],
                    ["Tax %", "tax"],
                    ["HSN Code", "hsnCode"],
                  ].map(([label, name]) => (
                    <Grid size={{ xs: 12, md: 6 }} key={name}>
                      <TextField
                        fullWidth
                        type={name === "hsnCode" ? "text" : "number"}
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
                  title="3. Stock & Supplier Information"
                  description="Update stock quantity, minimum level, warehouse, and supplier."
                >
                  {[
                    ["Stock Quantity", "stockQuantity"],
                    ["Minimum Stock Level", "minimumStockLevel"],
                    ["Warehouse Location *", "warehouseLocation"],
                    ["Supplier Name *", "supplierName"],
                  ].map(([label, name]) => (
                    <Grid size={{ xs: 12, md: 6 }} key={name}>
                      <TextField
                        fullWidth
                        type={
                          name === "stockQuantity" ||
                          name === "minimumStockLevel"
                            ? "number"
                            : "text"
                        }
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
                      />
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

                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      fullWidth
                      label="Last Modified By"
                      name="lastModifiedBy"
                      value={formik.values.lastModifiedBy}
                      onChange={formik.handleChange}
                      placeholder="e.g. Manager"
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
                        onClick={() => router.push("/products/materials")}
                        sx={primaryButtonSx}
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