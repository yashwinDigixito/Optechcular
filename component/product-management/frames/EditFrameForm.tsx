"use client";

import {
  FONT_FAMILY,
  FONT_SIZE,
  FONT_WEIGHT,
  themeConfig,
} from "@/assets/constants";
import { frames } from "@/assets/genericdata";
import { FrameFormValues } from "@/assets/types";
import BackButton, { primaryButtonSx }from "@/component/common/BackButton";
import FormSection from "@/component/common/FormSection";
import BasicInfo from "@/component/common/FormSection/BasicInfo";
import FrameVariationForm from "@/component/common/FormSection/FrameVariationForm";
import ProductSpecs from "@/component/common/FormSection/ProductSpecs";
import RimDetails from "@/component/common/FormSection/RimDetails";
import TaxSection from "@/component/common/FormSection/TaxSection";
import { frameValidation } from "@/component/common/FormSection/validations";
import {
  Box,
  Button,
  Card,
  Grid,
  Typography,
} from "@mui/material";
import { FormikProvider, useFormik } from "formik";
import { useRouter } from "next/navigation";
import * as React from "react";

export default function EditFramePage({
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

  const frame = React.useMemo(() => {
    return frames.find((item) => item.id === id);
  }, [id]);

  const formik = useFormik<FrameFormValues>({
    initialValues: {
      brand: frame?.brand || "",
      modelNo: frame?.modelNumber || "",
      manufacturer: frame?.manufacturer || "",
      gender: frame?.gender || "Unisex",
      rimType: frame?.rimType || "Full Rim",
      rimShape: frame?.rimShape || "",
      lensWidth: frame?.lensWidth ?? "",
      lensHeight: frame?.lensHeight ?? "",
      bridgeWidth: frame?.bridgeWidth ?? "",
      templeMaterial: frame?.templeMaterial || "",
      category: frame?.category || "Optical Frame",
      material: frame?.material || frame?.frameMaterial || "Acetate",
      weight: frame?.weight ?? "",
      shelfLocation: frame?.shelfLocation || frame?.warehouseLocation || "",
      hsn: frame?.hsnCode || "",
      tax: frame?.tax ?? "",
      costPrice: frame?.costPrice || frame?.purchasePrice || "",
      minStockLevel: frame?.minStockLevel || frame?.lowStockLimit || "",
      variations: frame?.variations || [],
      images: [],
    },
    enableReinitialize: true,
    validationSchema: frameValidation,
    onSubmit: (values) => {
      console.log("Frame Record Updated Successfully:", values);
      router.push("/products/frames");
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
          Edit Eyewear Frame
        </Typography>

        <Typography
          sx={{
            color: colors.textSecondary,
            mb: 4,
            fontSize: FONT_SIZE.BODY,
            fontFamily: FONT_FAMILY.BODY,
          }}
        >
          Step {step} of 5 - Modify frame brand attributes, technical lab
          dimensions, material compositions, cost margins, and variations.
        </Typography>

        <FormikProvider value={formik}>
          <form onSubmit={formik.handleSubmit}>
            <Grid container spacing={1}>
              {step === 1 && (
                <FormSection
                  title="1. Eyewear Brand Details"
                  description="General brand attributes, manufacturer registries, and demographic target audience."
                >
                  <BasicInfo formik={formik} />
                </FormSection>
              )}

              {step === 2 && (
                <FormSection
                  title="2. Optical & Rim Specifications"
                  description="Dimensions, sizes, and shape configurations required by custom lens laboratory cutters."
                >
                  <RimDetails formik={formik} />
                </FormSection>
              )}

              {step === 3 && (
                <FormSection
                  title="3. Weight & Material Composition"
                  description="Physical specifications, frame compounds, and stock shelf storage locator tags."
                >
                  <ProductSpecs formik={formik} />
                </FormSection>
              )}

              {step === 4 && (
                <FormSection
                  title="4. Tax & Financial Audit Specs"
                  description="Compliance HSN tracking codes, VAT/tax zones, purchasing cost lines, and safety stock reorder triggers."
                >
                  <TaxSection formik={formik} />
                </FormSection>
              )}

              {step === 5 && (
               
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
                    variant="outlined"
                    disabled={step === 1}
                    onClick={() => setStep((prev) => prev - 1)}
                    sx={primaryButtonSx}
                  >
                    Back
                  </Button>

                  {step < 5 ? (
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
                        onClick={() => router.push("/products/frames")}
                        sx={primaryButtonSx}
                      >
                        Cancel
                      </Button>

                      <Button
                        type="submit"
                        variant="contained"
                        sx={primaryButtonSx}
                      >
                        Update Frame Record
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