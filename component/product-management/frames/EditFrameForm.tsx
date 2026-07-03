"use client";

import {
  FONT_FAMILY,
  FONT_SIZE,
  FONT_WEIGHT,
  themeConfig,
} from "@/assets/constants";
import { frames } from "@/assets/genericdata";
import { FrameFormValues } from "@/assets/types";
import BackButton, {
  primaryButtonSx,
  secondaryButtonSx,
} from "@/component/common/BackButton";
import { fieldSx } from "@/component/common/FormSection/FormStyles";
import FormSection from "@/component/common/FormSection";
import FrameVariationForm from "@/component/common/FormSection/FrameVariationForm";
import { frameValidation } from "@/component/common/FormSection/validations";
import {
  Box,
  Button,
  Card,
  Checkbox,
  FormControlLabel,
  Grid,
  MenuItem,
  Radio,
  TextField,
  Typography,
} from "@mui/material";
import { FormikProvider, useFormik } from "formik";
import { useRouter } from "next/navigation";
import * as React from "react";

export default function EditFramePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const [step, setStep] = React.useState(1);
  const { colors, borderRadius } = themeConfig;

  const { id } = React.use(params);

  const frame = React.useMemo(() => {
    return frames.find((item) => item.id === id);
  }, [id]);

  const formik = useFormik<FrameFormValues>({
    initialValues: {
      brand: frame?.brand || "",
      modelNo: frame?.modelNumber || "",
      rimType: frame?.rimType || "",
      rimShape: frame?.rimShape || "",
      templeMaterial: frame?.templeMaterial || "",
      frontMaterial: frame?.frontMaterial || "",
      category: frame?.category || "Rx-able",
      gender: frame?.gender || "",
      hsn: frame?.hsnCode || "",
      tax: frame?.tax || "",
      captureSerialNo: frame?.captureSerialNo || "No",
      variations: frame?.variations || [],
    } as FrameFormValues,
    enableReinitialize: true,
    validationSchema: frameValidation,
    onSubmit: (values) => {
      console.log("Frame Record Updated Successfully:", values);
      toast.success("Updated successfully!");
      router.push("/products/frames");
    },
  });

  const selectField = (
    label: string,
    name: string,
    options: string[],
    md: number = 6
  ) => (
    <Grid size={{ xs: 12, md }} key={name}>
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
    </Grid>
  );

  const textField = (
    label: string,
    name: string,
    type: string = "text",
    md: number = 6
  ) => (
    <Grid size={{ xs: 12, md }} key={name}>
      <TextField
        fullWidth
        type={type}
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
      />
    </Grid>
  );

  const handleNext = async () => {
    const errors = await formik.validateForm();

    if (step === 1) {
      formik.setTouched(
        {
          brand: true,
          modelNo: true,
          rimType: true,
          rimShape: true,
          templeMaterial: true,
          frontMaterial: true,
        },
        true
      );

      const hasError =
        (errors as Record<string, string>).brand ||
        (errors as Record<string, string>).modelNo ||
        (errors as Record<string, string>).rimType ||
        (errors as Record<string, string>).rimShape ||
        (errors as Record<string, string>).templeMaterial ||
        (errors as Record<string, string>).frontMaterial;

      if (!hasError) setStep(2);
      return;
    }

    if (step === 2) {
      formik.setTouched(
        {
          category: true,
          gender: true,
          hsn: true,
          tax: true,
          captureSerialNo: true,
        },
        true
      );

      const hasError =
        (errors as Record<string, string>).category ||
        (errors as Record<string, string>).gender ||
        (errors as Record<string, string>).hsn ||
        (errors as Record<string, string>).tax ||
        (errors as Record<string, string>).captureSerialNo;

      if (!hasError) setStep(3);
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
      <BackButton href="/products/frames" />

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
          Edit Frame
        </Typography>

        <Typography
          sx={{
            color: colors.textSecondary,
            mb: 4,
            fontSize: FONT_SIZE.BODY,
            fontFamily: FONT_FAMILY.BODY,
          }}
        >
          Step {step} of 3 - Update frame master details, category information,
          tax details, and variations.
        </Typography>

        <FormikProvider value={formik}>
          <form onSubmit={formik.handleSubmit}>
            <Grid container spacing={1}>
              {step === 1 && (
                <FormSection
                  title="1. Frame Details"
                  description="Update brand, model, rim type, rim shape, and material information."
                >
                  {selectField("Brand *", "brand", [
                    "Ray-Ban",
                    "Oakley",
                    "Titan",
                  ])}

                  {textField("Model No *", "modelNo")}

                  {selectField("Rim Type *", "rimType", [
                    "Full Rim",
                    "Half Rim",
                    "Rimless",
                  ])}

                  {selectField("Rim Shape *", "rimShape", [
                    "Round",
                    "Rectangle",
                    "Square",
                    "Aviator",
                  ])}

                  {selectField("Temple Material *", "templeMaterial", [
                    "Metal",
                    "Acetate",
                    "TR90",
                  ])}

                  {selectField("Front Material *", "frontMaterial", [
                    "Metal",
                    "Acetate",
                    "TR90",
                  ])}
                </FormSection>
              )}

              {step === 2 && (
                <FormSection
                  title="2. Category & Tax Details"
                  description="Update category, gender, HSN code, tax, and serial number preference."
                >
                  <Grid size={{ xs: 12 }}>
                    <Typography
                      sx={{
                        fontSize: "13px",
                        mb: 0.5,
                        fontWeight: FONT_WEIGHT.SEMI_BOLD,
                        fontFamily: FONT_FAMILY.BODY,
                        color:
                          formik.touched.category && formik.errors.category
                            ? colors.error
                            : colors.textMain,
                      }}
                    >
                      Category *
                    </Typography>

                    <Box sx={{ display: "flex", gap: 2, flexWrap: "wrap" }}>
                      {["Optical Frame", "Sunglasses"].map((item) => (
                        <FormControlLabel
                          key={item}
                          control={
                            <Radio
                              checked={formik.values.category === item}
                              onChange={() =>
                                formik.setFieldValue("category", item)
                              }
                              size="small"
                            />
                          }
                          label={item}
                        />
                      ))}

                      {["Rx-able", "Clip-on"].map((item) => (
                        <FormControlLabel
                          key={item}
                          control={
                            <Checkbox
                              checked={formik.values.category === item}
                              onChange={() =>
                                formik.setFieldValue("category", item)
                              }
                              size="small"
                            />
                          }
                          label={item}
                        />
                      ))}
                    </Box>

                    {formik.touched.category && formik.errors.category && (
                      <Typography
                        sx={{
                          color: colors.error,
                          fontSize: "11px",
                          fontWeight: 600,
                          mt: 0.5,
                        }}
                      >
                        {formik.errors.category}
                      </Typography>
                    )}
                  </Grid>

                  {selectField("Gender *", "gender", [
                    "Men",
                    "Women",
                    "Unisex",
                    "Kids",
                  ], 3)}

                  {textField("HSN Code *", "hsn", "text", 3)}

                  {selectField("Tax % *", "tax", ["5", "12", "18"], 3)}

                  <Grid size={{ xs: 12, md: 3 }}>
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        height: "100%",
                        flexWrap: "wrap",
                        gap: 1,
                      }}
                    >
                      <Typography
                        sx={{
                          fontSize: "13px",
                          fontWeight: FONT_WEIGHT.SEMI_BOLD,
                          fontFamily: FONT_FAMILY.BODY,
                        }}
                      >
                        Capture Serial No *
                      </Typography>

                      {["Yes", "No"].map((item) => (
                        <FormControlLabel
                          key={item}
                          control={
                            <Radio
                              checked={formik.values.captureSerialNo === item}
                              onChange={() =>
                                formik.setFieldValue("captureSerialNo", item)
                              }
                              size="small"
                            />
                          }
                          label={item}
                        />
                      ))}
                    </Box>

                    {formik.touched.captureSerialNo &&
                      formik.errors.captureSerialNo && (
                        <Typography
                          sx={{
                            color: colors.error,
                            fontSize: "11px",
                            fontWeight: 600,
                            mt: 0.5,
                          }}
                        >
                          {formik.errors.captureSerialNo}
                        </Typography>
                      )}
                  </Grid>
                </FormSection>
              )}

              {step === 3 && (
                <Grid size={{ xs: 12 }}>
                  <FrameVariationForm formik={formik} />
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
                        onClick={() => router.push("/products/frames")}
                        sx={secondaryButtonSx}
                      >
                        Cancel
                      </Button>

                      <Button
                        type="submit"
                        variant="contained"
                        sx={primaryButtonSx}
                      >
                        Update Frame Master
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