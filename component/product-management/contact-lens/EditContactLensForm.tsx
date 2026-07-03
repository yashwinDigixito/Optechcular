"use client";

import {
  FONT_FAMILY,
  FONT_SIZE,
  FONT_WEIGHT,
  themeConfig,
} from "@/assets/constants";
import { contactLenses } from "@/assets/genericdata";
import { ContactLens } from "@/assets/types";
import BackButton, {
  primaryButtonSx,
  secondaryButtonSx,
} from "@/component/common/BackButton";
import FormSection from "@/component/common/FormSection";
import ContactLensVariants from "@/component/common/FormSection/ContactLensVariants";
import { contactLensValidation } from "@/component/common/FormSection/validations";
import { fieldSx } from "@/component/common/FormSection/FormStyles";
import {
  Box,
  Button,
  Card,
  Grid,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";
import { FormikProvider, getIn, useFormik } from "formik";
import { useRouter } from "next/navigation";
import * as React from "react";
import { toast } from "react-toastify";

export default function EditContactLensPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const [step, setStep] = React.useState(1);
  const { colors, borderRadius } = themeConfig;

  const { id } = React.use(params);

  const lens = React.useMemo(() => {
    return contactLenses.find((item) => item.id === id);
  }, [id]);
  const handleDownloadTemplate = () => {
  const link = document.createElement("a");
  link.href = "/templates/contact-lens-template.xlsx";
  link.download = "contact-lens-template.xlsx";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

  const formik = useFormik<ContactLens>({
    initialValues: {
      powerType: lens?.powerType || "",
      brand: lens?.brand || "",
      modality: lens?.modality || "",
      productName: lens?.productName || "",
      baseCurve: lens?.baseCurve || "",
      diameter: lens?.diameter || "",
      material: lens?.material || "",
      productType: lens?.productType || "",
      hsnCode: lens?.hsnCode || "",
      taxPercentage: lens?.taxPercentage || "",
      mrp: lens?.mrp || "",
      buyingPriceAll: lens?.buyingPriceAll || "",
      sellingPriceAll: lens?.sellingPriceAll || "",
      locationPricing: lens?.locationPricing || [
        {
          location: "Noida120",
          buyingPrice: "",
          sellingPrice: "",
        },
      ],
      contactLensDetails: lens?.contactLensDetails || [
        {
          skuCode: "",
          barcode: "",
          sphericalPower: "",
          cylindricalPower: "",
          axis: "",
          additional: "",
          colour: "",
        },
      ],
    },
    enableReinitialize: true,
    validationSchema: contactLensValidation,
    onSubmit: (values) => {
      console.log("Contact Lens Record Updated Successfully:", values);
      toast.success("Updated successfully!");
      router.push("/products/contact-lens");
    },
  });

  const errorText = (name: string) =>
    (formik.touched as unknown as Record<string, boolean>)[name] ? (formik.errors as unknown as Record<string, string>)[name] : "";

  const handleNext = async () => {
    const errors = await formik.validateForm();

    if (step === 1) {
      formik.setTouched(
        {
          powerType: true,
          brand: true,
          modality: true,
          productName: true,
          baseCurve: true,
          diameter: true,
          material: true,
          productType: true,
          hsnCode: true,
          taxPercentage: true,
          mrp: true,
        },
        true
      );

      const hasError =
        errors.powerType ||
        errors.brand ||
        errors.modality ||
        errors.productName ||
        errors.baseCurve ||
        errors.diameter ||
        errors.material ||
        errors.productType ||
        errors.hsnCode ||
        errors.taxPercentage ||
        errors.mrp;

      if (!hasError) setStep(2);
      return;
    }

    if (step === 2) {
      formik.setTouched(
        {
          buyingPriceAll: true,
          sellingPriceAll: true,
          locationPricing: formik.values.locationPricing.map(() => ({
            location: true,
            buyingPrice: true,
            sellingPrice: true,
          })),
        },
        true
      );

      const hasError =
        errors.buyingPriceAll ||
        errors.sellingPriceAll ||
        errors.locationPricing;

      if (!hasError) setStep(3);
      return;
    }

    if (step === 3) {
      setStep(4);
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
      <BackButton href="/products/contact-lens" />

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
          Edit Contact Lens
        </Typography>

        <Typography
          sx={{
            color: colors.textSecondary,
            mb: 4,
            fontSize: FONT_SIZE.BODY,
            fontFamily: FONT_FAMILY.BODY,
          }}
        >
          Step {step} of 4 - Update contact lens details, pricing, import
          details, and variants.
        </Typography>

        <FormikProvider value={formik}>
          <form onSubmit={formik.handleSubmit}>
            <Grid container spacing={1}>
              {step === 1 && (
                <FormSection
                  title="1. Contact Lens Information"
                  description="Update power type, brand, modality, product details, tax, and MRP."
                >
                  <Grid size={{ xs: 12, md: 4 }}>
                    <TextField
                      select
                      fullWidth
                      label="Power Type *"
                      name="powerType"
                      value={formik.values.powerType}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={Boolean(
                        formik.touched.powerType && formik.errors.powerType
                      )}
                      helperText={errorText("powerType")}
                      sx={fieldSx}
                    >
                      <MenuItem value="Spherical">Spherical</MenuItem>
                      <MenuItem value="Astigmatism">Astigmatism</MenuItem>
                      <MenuItem value="Progressive">Progressive</MenuItem>
                    </TextField>
                  </Grid>

                  <Grid size={{ xs: 12, md: 4 }}>
                    <TextField
                      select
                      fullWidth
                      label="Brand *"
                      name="brand"
                      value={formik.values.brand}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={Boolean(formik.touched.brand && formik.errors.brand)}
                      helperText={errorText("brand")}
                      sx={fieldSx}
                    >
                      <MenuItem value="Johnson & Johnson">
                        Johnson & Johnson
                      </MenuItem>
                      <MenuItem value="Bausch & Lomb">Bausch & Lomb</MenuItem>
                      <MenuItem value="Alcon">Alcon</MenuItem>
                    </TextField>
                  </Grid>

                  <Grid size={{ xs: 12, md: 4 }}>
                    <TextField
                      select
                      fullWidth
                      label="Modality *"
                      name="modality"
                      value={formik.values.modality}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={Boolean(
                        formik.touched.modality && formik.errors.modality
                      )}
                      helperText={errorText("modality")}
                      sx={fieldSx}
                    >
                      <MenuItem value="Daily">Daily</MenuItem>
                      <MenuItem value="BiWeekly">BiWeekly</MenuItem>
                      <MenuItem value="Monthly">Monthly</MenuItem>
                      <MenuItem value="Quarterly">Quarterly</MenuItem>
                      <MenuItem value="Yearly">Yearly</MenuItem>
                    </TextField>
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      fullWidth
                      label="Product Name *"
                      name="productName"
                      placeholder="Enter Product Name"
                      value={formik.values.productName}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={Boolean(
                        formik.touched.productName && formik.errors.productName
                      )}
                      helperText={errorText("productName")}
                      sx={fieldSx}
                    />
                  </Grid>

                  <Grid size={{ xs: 12, md: 3 }}>
                    <TextField
                      fullWidth
                      label="Base Curve *"
                      name="baseCurve"
                      placeholder="Enter Base Curve"
                      value={formik.values.baseCurve}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={Boolean(
                        formik.touched.baseCurve && formik.errors.baseCurve
                      )}
                      helperText={errorText("baseCurve")}
                      sx={fieldSx}
                    />
                  </Grid>

                  <Grid size={{ xs: 12, md: 3 }}>
                    <TextField
                      fullWidth
                      label="Diameter *"
                      name="diameter"
                      placeholder="Enter Diameter"
                      value={formik.values.diameter}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={Boolean(
                        formik.touched.diameter && formik.errors.diameter
                      )}
                      helperText={errorText("diameter")}
                      sx={fieldSx}
                    />
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      select
                      fullWidth
                      label="Material *"
                      name="material"
                      value={formik.values.material}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={Boolean(
                        formik.touched.material && formik.errors.material
                      )}
                      helperText={errorText("material")}
                      sx={fieldSx}
                    >
                      <MenuItem value="Hydrogel">Hydrogel</MenuItem>
                      <MenuItem value="Silicone Hydrogel">
                        Silicone Hydrogel
                      </MenuItem>
                    </TextField>
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      select
                      fullWidth
                      label="Product Type *"
                      name="productType"
                      value={formik.values.productType}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={Boolean(
                        formik.touched.productType && formik.errors.productType
                      )}
                      helperText={errorText("productType")}
                      sx={fieldSx}
                    >
                      <MenuItem value="Rx">Rx</MenuItem>
                      <MenuItem value="Stock">Stock</MenuItem>
                      <MenuItem value="Cosmetic">Cosmetic</MenuItem>
                    </TextField>
                  </Grid>

                  <Grid size={{ xs: 12, md: 4 }}>
                    <TextField
                      fullWidth
                      label="HSN Code *"
                      name="hsnCode"
                      placeholder="Enter HSN Code"
                      value={formik.values.hsnCode}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={Boolean(
                        formik.touched.hsnCode && formik.errors.hsnCode
                      )}
                      helperText={errorText("hsnCode")}
                      sx={fieldSx}
                    />
                  </Grid>

                  <Grid size={{ xs: 12, md: 4 }}>
                    <TextField
                      select
                      fullWidth
                      label="Tax Percentage *"
                      name="taxPercentage"
                      value={formik.values.taxPercentage}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={Boolean(
                        formik.touched.taxPercentage &&
                          formik.errors.taxPercentage
                      )}
                      helperText={errorText("taxPercentage")}
                      sx={fieldSx}
                    >
                      <MenuItem value={5}>5%</MenuItem>
                      <MenuItem value={12}>12%</MenuItem>
                      <MenuItem value={18}>18%</MenuItem>
                    </TextField>
                  </Grid>

                  <Grid size={{ xs: 12, md: 4 }}>
                    <TextField
                      fullWidth
                      label="MRP *"
                      name="mrp"
                      placeholder="Enter MRP"
                      value={formik.values.mrp}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={Boolean(formik.touched.mrp && formik.errors.mrp)}
                      helperText={errorText("mrp")}
                      sx={fieldSx}
                    />
                  </Grid>
                </FormSection>
              )}

              {step === 2 && (
                <FormSection
                  title="2. Location-Based Pricing"
                  description="Update buying and selling prices for all locations."
                >
                  <Grid size={{ xs: 12 }}>
                    <Box
                      sx={{
                        p: 2,
                        pt: 3.5,
                        background: "#EEF6FF",
                        borderRadius: "10px",
                        mb: 2,
                      }}
                    >
                     <Grid container spacing={2} sx={{ alignItems: "center" }}>
  <Grid size={{ xs: 12, md: 4 }}>
    <TextField
      fullWidth
      label="₹ Apply Buying Price To All"
      name="buyingPriceAll"
      placeholder="0.00"
      value={formik.values.buyingPriceAll}
      onChange={formik.handleChange}
      onBlur={formik.handleBlur}
      error={Boolean(
        formik.touched.buyingPriceAll && formik.errors.buyingPriceAll
      )}
      helperText={errorText("buyingPriceAll")}
      sx={fieldSx}
    />
  </Grid>

   <Grid 
                         sx={{
                        mb: 1.5,
                      }}
                        size={{ xs: 12, md: 2 }}>
                          <Button variant="contained" fullWidth sx={primaryButtonSx}>
                            Apply
                          </Button>
                        </Grid>

  <Grid size={{ xs: 12, md: 4 }}>
    <TextField
      fullWidth
      label="₹ Apply Selling Price To All"
      name="sellingPriceAll"
      placeholder="0.00"
      value={formik.values.sellingPriceAll}
      onChange={formik.handleChange}
      onBlur={formik.handleBlur}
      error={Boolean(
        formik.touched.sellingPriceAll && formik.errors.sellingPriceAll
      )}
      helperText={errorText("sellingPriceAll")}
      sx={fieldSx}
    />
  </Grid>

   <Grid 
                         sx={{
                        mb: 1.5,
                      }}
                        size={{ xs: 12, md: 2 }}>
                          <Button variant="contained" fullWidth sx={primaryButtonSx}>
                            Apply
                          </Button>
                        </Grid>
</Grid>
                    </Box>

                    <Box
                      sx={{
                        border: "1px solid #E5E7EB",
                        borderRadius: "10px",
                        overflow: "hidden",
                      }}
                    >
                      <Grid
                        container
                        sx={{
                          background: "#F8FAFC",
                          p: 1.5,
                          fontWeight: 700,
                          fontSize: 12,
                        }}
                      >
                        <Grid size={{ xs: 4 }}>LOCATION</Grid>
                        <Grid size={{ xs: 4 }}>BUYING PRICE</Grid>
                        <Grid size={{ xs: 4 }}>SELLING PRICE</Grid>
                      </Grid>

                      {formik.values.locationPricing.map((item, index) => (
                        <Grid
                          container
                          spacing={2}
                          key={index}
                          sx={{ p: 1.5, alignItems: "center" }}
                        >
                          <Grid size={{ xs: 12, md: 4 }}>
                            <Typography sx={{ fontWeight: 600 }}>
                              {item.location || "Noida120"}
                            </Typography>
                          </Grid>

                          <Grid size={{ xs: 12, md: 4 }}>
                            <TextField
                              fullWidth
                              name={`locationPricing.${index}.buyingPrice`}
                              value={item.buyingPrice}
                              onChange={formik.handleChange}
                              onBlur={formik.handleBlur}
                              placeholder="₹ 0.00"
                              error={Boolean(
                                getIn(
                                  formik.touched,
                                  `locationPricing.${index}.buyingPrice`
                                ) &&
                                  getIn(
                                    formik.errors,
                                    `locationPricing.${index}.buyingPrice`
                                  )
                              )}
                              helperText={
                                getIn(
                                  formik.touched,
                                  `locationPricing.${index}.buyingPrice`
                                )
                                  ? getIn(
                                      formik.errors,
                                      `locationPricing.${index}.buyingPrice`
                                    )
                                  : ""
                              }
                              sx={fieldSx}
                            />
                          </Grid>

                          <Grid size={{ xs: 12, md: 4 }}>
                            <TextField
                              fullWidth
                              name={`locationPricing.${index}.sellingPrice`}
                              value={item.sellingPrice}
                              onChange={formik.handleChange}
                              onBlur={formik.handleBlur}
                              placeholder="₹ 0.00"
                              error={Boolean(
                                getIn(
                                  formik.touched,
                                  `locationPricing.${index}.sellingPrice`
                                ) &&
                                  getIn(
                                    formik.errors,
                                    `locationPricing.${index}.sellingPrice`
                                  )
                              )}
                              helperText={
                                getIn(
                                  formik.touched,
                                  `locationPricing.${index}.sellingPrice`
                                )
                                  ? getIn(
                                      formik.errors,
                                      `locationPricing.${index}.sellingPrice`
                                    )
                                  : ""
                              }
                              sx={fieldSx}
                            />
                          </Grid>
                        </Grid>
                      ))}
                    </Box>
                  </Grid>
                </FormSection>
              )}

              {step === 3 && (
                <FormSection
                  title="3. Import Details From Excel"
                  description="Upload an Excel file to automatically fill the form data or add details manually below."
                >
                  <Grid size={{ xs: 12 }}>
                    <Box
                      sx={{
                        p: 2,
                        border: "1px solid #E5E7EB",
                        borderRadius: "10px",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        flexWrap: "wrap",
                        gap: 2,
                      }}
                    >
                      <Box>
                        <Typography sx={{ fontWeight: 700, fontSize: 13 }}>
                          Need a template?
                        </Typography>

                        <Typography sx={{ color: "#64748B", fontSize: 12 }}>
                          Download our Excel template to ensure proper
                          formatting.
                        </Typography>
                      </Box>

                      <Button onClick={handleDownloadTemplate} variant="outlined">
                        Download Template
                      </Button>
                    </Box>
                  </Grid>
                </FormSection>
              )}

              {step === 4 && (
                <Grid size={{ xs: 12 }}>
                  <ContactLensVariants formik={formik} />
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
                        onClick={() => router.push("/products/contact-lens")}
                        sx={secondaryButtonSx}
                      >
                        Cancel
                      </Button>

                      <Button
                        type="submit"
                        variant="contained"
                        sx={primaryButtonSx}
                      >
                        Update Contact Lens Record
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