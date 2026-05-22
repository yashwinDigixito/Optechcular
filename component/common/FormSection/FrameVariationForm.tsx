"use client";

import {
  FONT_FAMILY,
  FONT_SIZE,
  FONT_WEIGHT,
  themeConfig,
} from "@/assets/constants";

import { FrameFormValues, FrameVariation } from "@/assets/types";
import AddIcon from "@mui/icons-material/Add";
import AutoFixHighIcon from "@mui/icons-material/AutoFixHigh";
import CloseIcon from "@mui/icons-material/Close";

import {
  Box,
  Button,
  Card,
  Divider,
  Grid,
  IconButton,
  InputAdornment,
  TextField,
  Typography,
} from "@mui/material";

import { FieldArray, FormikErrors, FormikProps, FormikTouched } from "formik";
import FormSection from "../FormSection";
import VariationImageUpload from "./ImageUpload";

type Props = {
  formik: FormikProps<FrameFormValues>;
};

export default function FrameVariationForm({ formik }: Props) {
  const { colors, borderRadius } = themeConfig;

  const generateEANBarcode = () => {
    let result = "890";

    for (let i = 0; i < 9; i++) {
      result += Math.floor(Math.random() * 10);
    }

    let sum = 0;

    for (let i = 0; i < result.length; i++) {
      sum += parseInt(result[i]) * (i % 2 === 0 ? 1 : 3);
    }

    const checkDigit = (10 - (sum % 10)) % 10;

    return result + checkDigit;
  };

  const defaultBranchPricing = [
    { branchName: "Mumbai Flagship Store", price: "" as const },
    { branchName: "Delhi CP Store", price: "" as const },
    { branchName: "Bangalore Warehouse Hub", price: "" as const },
  ];

  const primaryButtonSx = {
    height: 44,
    borderRadius: borderRadius.medium,
    px: 3,
    fontWeight: FONT_WEIGHT.BOLD,
    fontFamily: FONT_FAMILY.BUTTON,
    fontSize: FONT_SIZE.BUTTON,
    textTransform: "none",
    background: colors.primary,
    color: colors.white,
    border: `1px solid ${colors.primary}`,
    boxShadow: "none",

    "&:hover": {
      background: colors.primaryDark,
      border: `1px solid ${colors.primaryDark}`,
      color: colors.white,
      boxShadow: "none",
    },
  };

  return (
    <FieldArray name="variations">
      {({ push, remove }) => (
        <FormSection
          title="5. Eyewear Frame Color, Size & Price Variations"
          description="Manage eyewear frame color options, sizing specs, and branch retail pricing."
        >
          {(formik.values.variations || []).map((v, index) => {
            const errorsArray = formik.errors.variations;
            const touchedArray = formik.touched.variations;

            const vErrors = Array.isArray(errorsArray)
              ? (errorsArray[index] as FormikErrors<FrameVariation>)
              : undefined;

            const vTouched = Array.isArray(touchedArray)
              ? (touchedArray[index] as FormikTouched<FrameVariation>)
              : undefined;

            return (
              <Grid size={{ xs: 12 }} key={index}>
                <Card
                  sx={{
                    p: 3,
                    border: `1px solid ${colors.border}`,
                    borderRadius: borderRadius.large,
                    background: colors.white,
                    boxShadow: "none",
                    mb: 3,
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      mb: 3,
                    }}
                  >
                    <Typography
                      sx={{
                        fontWeight: FONT_WEIGHT.BOLD,
                        fontSize: FONT_SIZE.BODY,
                        fontFamily: FONT_FAMILY.HEADING,
                        color: colors.textMain,
                      }}
                    >
                      Variation Spec : {index + 1}
                    </Typography>

                    <IconButton
                      type="button"
                      onClick={() => remove(index)}
                      sx={{
                        color: colors.error,

                        "&:hover": {
                          bgcolor: colors.errorBg,
                        },
                      }}
                    >
                      <CloseIcon sx={{ fontSize: 18 }} />
                    </IconButton>
                  </Box>

                  <Grid container spacing={2}>
                    <Grid size={{ xs: 12, sm: 6, md: 2.4 }}>
                      <TextField
                        fullWidth
                        label="Color Code *"
                        value={v.colorCode}
                        onChange={(e) =>
                          formik.setFieldValue(
                            `variations.${index}.colorCode`,
                            e.target.value
                          )
                        }
                        onBlur={formik.handleBlur}
                        name={`variations.${index}.colorCode`}
                        error={Boolean(
                          vTouched?.colorCode && vErrors?.colorCode
                        )}
                        helperText={vTouched?.colorCode && vErrors?.colorCode}
                      />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, md: 2.4 }}>
                      <TextField
                        fullWidth
                        label="Size *"
                        value={v.size}
                        onChange={(e) =>
                          formik.setFieldValue(
                            `variations.${index}.size`,
                            e.target.value
                          )
                        }
                        onBlur={formik.handleBlur}
                        name={`variations.${index}.size`}
                        error={Boolean(vTouched?.size && vErrors?.size)}
                        helperText={vTouched?.size && vErrors?.size}
                      />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, md: 2.4 }}>
                      <TextField
                        fullWidth
                        label="DBL (Bridge Size) *"
                        value={v.dbl}
                        onChange={(e) =>
                          formik.setFieldValue(
                            `variations.${index}.dbl`,
                            e.target.value
                          )
                        }
                        onBlur={formik.handleBlur}
                        name={`variations.${index}.dbl`}
                        error={Boolean(vTouched?.dbl && vErrors?.dbl)}
                        helperText={vTouched?.dbl && vErrors?.dbl}
                      />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, md: 2.4 }}>
                      <TextField
                        fullWidth
                        label="Temple Length"
                        value={v.templeLength}
                        onChange={(e) =>
                          formik.setFieldValue(
                            `variations.${index}.templeLength`,
                            e.target.value
                          )
                        }
                        placeholder="e.g. 140"
                      />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, md: 2.4 }}>
                      <TextField
                        fullWidth
                        label="Launch Season"
                        value={v.launchSeason}
                        onChange={(e) =>
                          formik.setFieldValue(
                            `variations.${index}.launchSeason`,
                            e.target.value
                          )
                        }
                        placeholder="e.g. Summer 2026"
                      />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                      <TextField
                        fullWidth
                        label="Lens Color"
                        value={v.lensColor}
                        onChange={(e) =>
                          formik.setFieldValue(
                            `variations.${index}.lensColor`,
                            e.target.value
                          )
                        }
                        placeholder="e.g. Classic Brown"
                      />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                      <TextField
                        fullWidth
                        label="Frame Front Color"
                        value={v.frameFrontColor}
                        onChange={(e) =>
                          formik.setFieldValue(
                            `variations.${index}.frameFrontColor`,
                            e.target.value
                          )
                        }
                        placeholder="e.g. Tortoise Shell"
                      />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                      <TextField
                        fullWidth
                        label="Temple Color"
                        value={v.templeColor}
                        onChange={(e) =>
                          formik.setFieldValue(
                            `variations.${index}.templeColor`,
                            e.target.value
                          )
                        }
                        placeholder="e.g. Matte Black"
                      />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                      <TextField
                        fullWidth
                        label="Barcoded SKU *"
                        value={v.sku}
                        onChange={(e) =>
                          formik.setFieldValue(
                            `variations.${index}.sku`,
                            e.target.value
                          )
                        }
                        onBlur={formik.handleBlur}
                        name={`variations.${index}.sku`}
                        error={Boolean(vTouched?.sku && vErrors?.sku)}
                        helperText={vTouched?.sku && vErrors?.sku}
                        placeholder="e.g. SKU-RAY-MUM-01"
                      />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                      <TextField
                        fullWidth
                        label="Retail Price SRP (₹) *"
                        value={v.price}
                        onBlur={formik.handleBlur}
                        name={`variations.${index}.price`}
                        error={Boolean(vTouched?.price && vErrors?.price)}
                        helperText={vTouched?.price && vErrors?.price}
                        onChange={(e) => {
                          const val = e.target.value;

                          if (val === "") {
                            formik.setFieldValue(
                              `variations.${index}.price`,
                              ""
                            );
                            return;
                          }

                          if (!isNaN(Number(val))) {
                            formik.setFieldValue(
                              `variations.${index}.price`,
                              Number(val)
                            );
                          }
                        }}
                        placeholder="e.g. 4500"
                      />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 12, md: 4 }}>
                      <TextField
                        fullWidth
                        label="Barcode Identifier"
                        value={v.barcode}
                        onChange={(e) =>
                          formik.setFieldValue(
                            `variations.${index}.barcode`,
                            e.target.value
                          )
                        }
                        slotProps={{
                          input: {
                            endAdornment: (
                              <InputAdornment position="end">
                                <Button
                                  type="button"
                                  variant="text"
                                  onClick={() =>
                                    formik.setFieldValue(
                                      `variations.${index}.barcode`,
                                      generateEANBarcode()
                                    )
                                  }
                                  startIcon={<AutoFixHighIcon />}
                                  size="small"
                                  sx={{
                                    textTransform: "none",
                                    fontWeight: FONT_WEIGHT.BOLD,
                                    fontFamily: FONT_FAMILY.BUTTON,
                                    color: colors.primary,
                                  }}
                                >
                                  Generate
                                </Button>
                              </InputAdornment>
                            ),
                          },
                        }}
                        placeholder="EAN check bar"
                      />
                    </Grid>

                    <Grid size={{ xs: 12 }}>
                      <Divider sx={{ my: 1.5 }} />

                      <Typography
                        sx={{
                          fontWeight: FONT_WEIGHT.BOLD,
                          fontSize: "13px",
                          fontFamily: FONT_FAMILY.BODY,
                          color: colors.textSecondary,
                          mb: 2,
                        }}
                      >
                        Location-Based Branch Pricing Matrix (INR)
                      </Typography>

                      <Grid container spacing={2}>
                        {v.branchPricing.map((bp: any, bpIdx: number) => (
                          <Grid size={{ xs: 12, sm: 4 }} key={bpIdx}>
                            <TextField
                              fullWidth
                              label={`${bp.branchName || bp.location} Price`}
                              value={bp.price}
                              type="number"
                              onChange={(e) => {
                                const val = e.target.value;

                                formik.setFieldValue(
                                  `variations.${index}.branchPricing.${bpIdx}.price`,
                                  val === "" ? "" : Number(val)
                                );
                              }}
                              placeholder={`Base SRP: ₹${v.price || "N/A"}`}
                            />
                          </Grid>
                        ))}
                      </Grid>
                    </Grid>

                    <Grid size={{ xs: 12 }}>
                      <Divider sx={{ my: 1.5 }} />
                      <VariationImageUpload formik={formik} index={index} />
                    </Grid>
                  </Grid>
                </Card>
              </Grid>
            );
          })}

          <Grid size={{ xs: 12 }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                mt: 1,
              }}
            >
              <Button
                type="button"
                variant="contained"
                startIcon={<AddIcon />}
                onClick={() =>
                  push({
                    colorCode: "",
                    size: "",
                    dbl: "",
                    sku: "",
                    price: "",
                    templeLength: "",
                    launchSeason: "",
                    lensColor: "",
                    frameFrontColor: "",
                    templeColor: "",
                    barcode: "",
                    branchPricing: [...defaultBranchPricing],
                    images: [],
                  })
                }
                sx={{
                  ...primaryButtonSx,
                  minWidth: 240,
                }}
              >
                Add Another Variation
              </Button>
            </Box>
          </Grid>
        </FormSection>
      )}
    </FieldArray>
  );
}