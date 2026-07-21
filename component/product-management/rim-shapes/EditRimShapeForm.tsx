"use client";

import {
  FONT_FAMILY,
  FONT_SIZE,
  FONT_WEIGHT,
  themeConfig,
} from "@/assets/constants";
import { rimShapes } from "@/assets/genericdata";
import BackButton, {
  primaryButtonSx,
  secondaryButtonSx,
} from "@/component/common/BackButton";
import FormSection from "@/component/common/FormSection";
import { rimShapeSchema } from "@/component/common/FormSection/validations";
import { fieldSx } from "@/component/common/FormSection/FormStyles";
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
import { toast } from "react-toastify";

export default function EditRimShapePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const [step, setStep] = React.useState(1);
  const { colors, borderRadius } = themeConfig;

  const { id } = React.use(params);

  const shape = React.useMemo(() => {
    return rimShapes.find((item) => item.id === id);
  }, [id]);

  const formik = useFormik({
    initialValues: {
      rimShapeId: shape?.rimShapeId || "",
      rimShapeCode: shape?.rimShapeCode || "",
      shapeName: shape?.shapeName || "",
      shapeCategory: shape?.shapeCategory || "",
      applicableFor: shape?.applicableFor || "",
      categoryName: shape?.categoryName || "",
      brandGroup: shape?.brandGroup || "",
      linkedBrands: shape?.linkedBrands?.join(", ") || "",
      materialUsed: shape?.materialUsed?.join(", ") || "",
      totalProducts: shape?.totalProducts || 0,
      status: shape?.status || "",
      description: shape?.description || "",
      notes: shape?.notes || "",
      createdOn: shape?.createdOn || "",
      updatedDate: new Date().toISOString().split("T")[0],
      createdBy: shape?.createdBy || "",
    },
    enableReinitialize: true,
    validationSchema: rimShapeSchema,
    onSubmit: (values) => {
      const payload = {
        ...values,
        linkedBrands: values.linkedBrands
          ? values.linkedBrands.split(",").map((item) => item.trim())
          : [],
        materialUsed: values.materialUsed
          ? values.materialUsed.split(",").map((item) => item.trim())
          : [],
      };

      console.log("Updated Rim Shape Data Successfully:", payload);
      toast.success("Updated successfully!");
      router.push("/products/rim-shapes");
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
          rimShapeId: true,
          rimShapeCode: true,
          shapeName: true,
          shapeCategory: true,
          applicableFor: true,
          categoryName: true,
          brandGroup: true,
          status: true,
        },
        true
      );

      const hasError =
        (errors as Record<string, string>).rimShapeId ||
        (errors as Record<string, string>).rimShapeCode ||
        (errors as Record<string, string>).shapeName ||
        (errors as Record<string, string>).shapeCategory ||
        (errors as Record<string, string>).applicableFor ||
        (errors as Record<string, string>).categoryName ||
        (errors as Record<string, string>).brandGroup ||
        (errors as Record<string, string>).status;

      if (!hasError) setStep(2);
      return;
    }

    if (step === 2) {
      formik.setTouched(
        {
          linkedBrands: true,
          materialUsed: true,
          totalProducts: true,
        },
        true
      );

      const hasError =
        (errors as Record<string, string>).linkedBrands ||
        (errors as Record<string, string>).materialUsed ||
        (errors as Record<string, string>).totalProducts;

      if (!hasError) setStep(3);
      return;
    }
  };

  return (
    <Box sx={{ px: 3, background: colors.bgLight, minHeight: "100vh" }}>
      <BackButton href="/products/rim-shapes" />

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
          Edit Rim Shape
        </Typography>

        <Typography
          sx={{
            color: colors.textSecondary,
            mb: 4,
            fontSize: FONT_SIZE.BODY,
            fontFamily: FONT_FAMILY.BODY,
          }}
        >
          Step {step} of 3 - Update rim shape details linked with brand,
          category, materials, and operational information.
        </Typography>

        <FormikProvider value={formik}>
          <form onSubmit={formik.handleSubmit}>
            <Grid container spacing={1}>
              {step === 1 && (
                <FormSection
                  title="1. Rim Shape Information"
                  description="Update rim shape identity, category, and brand group information."
                >
                  {[
                    ["Rim Shape ID *", "rimShapeId", "text", "e.g. RIM-1001"],
                    ["Rim Shape Code *", "rimShapeCode", "text", "e.g. ROUND-001"],
                    ["Shape Name *", "shapeName", "text", "e.g. Round"],
                    ["Shape Category *", "shapeCategory", "text", "e.g. Round"],
                    ["Applicable For *", "applicableFor", "text", "e.g. Frame"],
                    ["Category Name *", "categoryName", "text", "e.g. Frame"],
                    ["Brand Group *", "brandGroup", "text", "e.g. Premium Brands"],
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
                  title="2. Brand & Material Information"
                  description="Update linked brands and material types."
                >
                  <Grid size={{ xs: 12, md: 4 }}>
                    {textField(
                      "Linked Brands *",
                      "linkedBrands",
                      "text",
                      "e.g. RayBan, Police"
                    )}
                  </Grid>

                  <Grid size={{ xs: 12, md: 4 }}>
                    {textField(
                      "Material Used *",
                      "materialUsed",
                      "text",
                      "e.g. Metal, Titanium"
                    )}
                  </Grid>

                  <Grid size={{ xs: 12, md: 4 }}>
                    {textField("Total Products *", "totalProducts", "number")}
                  </Grid>
                </FormSection>
              )}

              {step === 3 && (
                <FormSection
                  title="3. Additional Information"
                  description="Update description and notes for operational reference."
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
                        onClick={() => router.push("/products/rim-shapes")}
                        sx={secondaryButtonSx}
                      >
                        Cancel
                      </Button>

                      <Button
                        type="submit"
                        variant="contained"
                        sx={primaryButtonSx}
                      >
                        Update Rim Shape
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