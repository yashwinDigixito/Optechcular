"use client";

import {
  FONT_FAMILY,
  FONT_SIZE,
  FONT_WEIGHT,
  themeConfig,
} from "@/assets/constants";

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

import {
  FormikProvider,
  useFormik,
} from "formik";

import { useRouter } from "next/navigation";

import * as React from "react";

import * as yup from "yup";

const validationSchema =
  yup.object({
    shapeName:
      yup
        .string()
        .required(
          "Shape name is required"
        ),

    rimShapeCode:
      yup
        .string()
        .required(
          "Rim shape code is required"
        ),

    shapeCategory:
      yup
        .string()
        .required(
          "Shape category is required"
        ),

    applicableFor:
      yup
        .string()
        .required(
          "Applicable for is required"
        ),

    categoryName:
      yup
        .string()
        .required(
          "Category name is required"
        ),

    brandGroup:
      yup
        .string()
        .required(
          "Brand group is required"
        ),

    status:
      yup
        .string()
        .required(
          "Status is required"
        ),
  });

export default function RimShapeForm() {

  const router =
    useRouter();

  const [step, setStep] =
    React.useState(1);

  const {
    colors,
    borderRadius,
  } = themeConfig;

  const formik =
    useFormik({
      initialValues: {
        rimShapeId: "",

        rimShapeCode: "",

        shapeName: "",

        shapeCategory: "",

        applicableFor: "",

        categoryName: "",

        brandGroup: "",

        linkedBrands: "",

        materialUsed: "",

        totalProducts: 0,

        status: "",

        description: "",

        notes: "",

        createdOn:
          new Date()
            .toISOString()
            .split("T")[0],

        updatedDate: "",

        createdBy:
          "Admin",
      },

      validationSchema,

      onSubmit: (
        values
      ) => {

        const payload =
          {
            ...values,

            linkedBrands:
              values.linkedBrands
                ? values.linkedBrands
                    .split(",")
                    .map(
                      (
                        item
                      ) =>
                        item.trim()
                    )
                : [],

            materialUsed:
              values.materialUsed
                ? values.materialUsed
                    .split(",")
                    .map(
                      (
                        item
                      ) =>
                        item.trim()
                    )
                : [],
          };

        console.log(
          "Rim Shape Saved Successfully:",
          payload
        );

        router.push(
          "/products/rim-shapes"
        );
      },
    });



  return (
    <Box
      sx={{
        px: 3,

        background:
          colors.bgLight,

        minHeight:
          "100vh",
      }}
    >
      <BackButton href="/products/rim-shapes" />

      <Card
        sx={{
          p: 4,

          borderRadius:
            borderRadius.large,

          border: `1px solid ${colors.border}`,

          boxShadow:
            "none",

          background:
            colors.white,
        }}
      >
        <Typography
          sx={{
            fontSize:
              FONT_SIZE.PAGE_HEADING,

            fontWeight:
              FONT_WEIGHT.BOLD,

            fontFamily:
              FONT_FAMILY.HEADING,

            color:
              colors.textMain,

            mb: 1,
          }}
        >
          Add Rim Shape
        </Typography>

        <Typography
          sx={{
            color:
              colors.textSecondary,

            mb: 4,

            fontSize:
              FONT_SIZE.BODY,

            fontFamily:
              FONT_FAMILY.BODY,
          }}
        >
          Step {step} of 3 - Add rim shape details linked with brand, category,
          materials, and operational information.
        </Typography>

        <FormikProvider
          value={formik}
        >
          <form
            onSubmit={
              formik.handleSubmit
            }
          >
            <Grid
              container
              spacing={1}
            >
              {step === 1 && (
                <FormSection
                  title="1. Rim Shape Information"
                  description="Add rim shape identity, category, and brand group information."
                >
                  {[
                    [
                      "Rim Shape ID",
                      "rimShapeId",
                      "e.g. RIM-1001",
                    ],

                    [
                      "Rim Shape Code *",
                      "rimShapeCode",
                      "e.g. ROUND-001",
                    ],

                    [
                      "Shape Name *",
                      "shapeName",
                      "e.g. Round",
                    ],

                    [
                      "Shape Category *",
                      "shapeCategory",
                      "e.g. Round",
                    ],

                    [
                      "Applicable For *",
                      "applicableFor",
                      "e.g. Frame",
                    ],

                    [
                      "Category Name *",
                      "categoryName",
                      "e.g. Frame",
                    ],

                    [
                      "Brand Group *",
                      "brandGroup",
                      "e.g. Premium Brands",
                    ],

                    [
                      "Status *",
                      "status",
                      "e.g. Active",
                    ],
                  ].map(
                    ([
                      label,
                      name,
                      placeholder,
                    ]) => (
                      <Grid
                        size={{
                          xs: 12,
                          md: 6,
                        }}
                        key={
                          name
                        }
                      >
                        <TextField
                          fullWidth
                          label={
                            label
                          }
                          name={
                            name
                          }
                          value={
                            (
                              formik.values as any
                            )[
                              name
                            ]
                          }
                          onChange={
                            formik.handleChange
                          }
                          onBlur={
                            formik.handleBlur
                          }
                          error={
                            (
                              formik.touched as any
                            )[
                              name
                            ] &&
                            Boolean(
                              (
                                formik.errors as any
                              )[
                                name
                              ]
                            )
                          }
                          helperText={
                            (
                              formik.touched as any
                            )[
                              name
                            ] &&
                            (
                              formik.errors as any
                            )[
                              name
                            ]
                          }
                          placeholder={
                            placeholder
                          }
                        />
                      </Grid>
                    )
                  )}
                </FormSection>
              )}

              {step === 2 && (
                <FormSection
                  title="2. Brand & Material Information"
                  description="Link rim shape with brands and material types."
                >
                  <Grid
                    size={{
                      xs: 12,
                      md: 4,
                    }}
                  >
                    <TextField
                      fullWidth
                      label="Linked Brands"
                      name="linkedBrands"
                      value={
                        formik.values
                          .linkedBrands
                      }
                      onChange={
                        formik.handleChange
                      }
                      placeholder="e.g. RayBan, Police"
                    />
                  </Grid>

                  <Grid
                    size={{
                      xs: 12,
                      md: 4,
                    }}
                  >
                    <TextField
                      fullWidth
                      label="Material Used"
                      name="materialUsed"
                      value={
                        formik.values
                          .materialUsed
                      }
                      onChange={
                        formik.handleChange
                      }
                      placeholder="e.g. Metal, Titanium"
                    />
                  </Grid>

                  <Grid
                    size={{
                      xs: 12,
                      md: 4,
                    }}
                  >
                    <TextField
                      fullWidth
                      type="number"
                      label="Total Products"
                      name="totalProducts"
                      value={
                        formik.values
                          .totalProducts
                      }
                      onChange={
                        formik.handleChange
                      }
                    />
                  </Grid>
                </FormSection>
              )}

              {step === 3 && (
                <FormSection
                  title="3. Additional Information"
                  description="Add description and notes for operational reference."
                >
                  <Grid
                    size={{
                      xs: 12,
                    }}
                  >
                    <TextField
                      fullWidth
                      multiline
                      minRows={3}
                      label="Description"
                      name="description"
                      value={
                        formik.values
                          .description
                      }
                      onChange={
                        formik.handleChange
                      }
                    />
                  </Grid>

                  <Grid
                    size={{
                      xs: 12,
                    }}
                  >
                    <TextField
                      fullWidth
                      multiline
                      minRows={3}
                      label="Notes"
                      name="notes"
                      value={
                        formik.values
                          .notes
                      }
                      onChange={
                        formik.handleChange
                      }
                    />
                  </Grid>
                </FormSection>
              )}

              {formik.submitCount >
                0 &&
                !formik.isValid && (
                  <Grid
                    size={{
                      xs: 12,
                    }}
                    sx={{
                      mb: 2,
                    }}
                  >
                    <Box
                      sx={{
                        p: 2,

                        borderRadius:
                          borderRadius.medium,

                        bgcolor:
                          colors.errorBg,

                        border: `1px solid ${colors.errorLight}`,
                      }}
                    >
                      <Typography
                        sx={{
                          color:
                            colors.error,

                          fontWeight:
                            FONT_WEIGHT.BOLD,

                          fontSize:
                            FONT_SIZE.BODY,

                          fontFamily:
                            FONT_FAMILY.BODY,
                        }}
                      >
                        Please
                        review
                        the
                        highlighted
                        red
                        sections
                        above.
                      </Typography>
                    </Box>
                  </Grid>
                )}

              <Grid
                size={{
                  xs: 12,
                }}
              >
                <Box
                  sx={{
                    display:
                      "flex",

                    justifyContent:
                      "space-between",

                    gap: 2,
                  }}
                >
                  <Button
                    variant="outlined"
                    disabled={
                      step === 1
                    }
                    onClick={() =>
                      setStep(
                        (
                          prev
                        ) =>
                          prev -
                          1
                      )
                    }
                    sx={
                      primaryButtonSx
                    }
                  >
                    Back
                  </Button>

                  {step < 3 ? (
                    <Button
                      variant="contained"
                      onClick={() =>
                        setStep(
                          (
                            prev
                          ) =>
                            prev +
                            1
                        )
                      }
                      sx={
                        primaryButtonSx
                      }
                    >
                      Save & Next
                    </Button>
                  ) : (
                    <Box
                      sx={{
                        display:
                          "flex",

                        gap: 2,
                      }}
                    >
                      <Button
                        variant="outlined"
                        onClick={() =>
                          router.push(
                            "/products/rim-shapes"
                          )
                        }
                        sx={
                          primaryButtonSx
                        }
                      >
                        Cancel
                      </Button>

                      <Button
                        type="submit"
                        variant="contained"
                        sx={
                          primaryButtonSx
                        }
                      >
                        Save Rim Shape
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