"use client";

import {
  FONT_FAMILY,
  FONT_SIZE,
  FONT_WEIGHT,
  themeConfig,
} from "@/assets/constants";

import BackButton, { primaryButtonSx } from "../common/BackButton";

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

import {
  useRouter,
} from "next/navigation";

import {
  useState,
} from "react";

import * as yup from "yup";

const validationSchema =
  yup.object({
    productName:
      yup
        .string()
        .required(
          "Product name is required"
        ),

    sku:
      yup
        .string()
        .required(
          "SKU is required"
        ),

    category:
      yup
        .string()
        .required(
          "Category is required"
        ),

    brand:
      yup
        .string()
        .required(
          "Brand is required"
        ),

    brandGroup:
      yup
        .string()
        .required(
          "Brand group is required"
        ),

    material:
      yup
        .string()
        .required(
          "Material is required"
        ),

    rimShape:
      yup
        .string()
        .required(
          "Rim shape is required"
        ),

    branch:
      yup
        .string()
        .required(
          "Branch is required"
        ),

    status:
      yup
        .string()
        .required(
          "Status is required"
        ),
  });

export default function AddInventoryForm() {

  const router =
    useRouter();

  const [step, setStep] =
    useState(1);

  const {
    colors,
    borderRadius,
  } = themeConfig;

  const formik =
    useFormik({
      initialValues: {
        productName: "",
        sku: "",
        barcode: "",

        category: "",
        brand: "",
        brandGroup: "",
        material: "",
        rimShape: "",

        branch: "",
        stock: 0,
        minStock: 0,
        unitOfMeasure: "",

        costPrice: 0,
        price: 0,
        currency: "INR",

        status: "",

        supplier: "",
        location: "",

        createdOn:
          new Date()
            .toISOString()
            .split("T")[0],

        updatedDate: "",

        createdBy:
          "Admin",

        notes: "",
      },

      validationSchema,

      onSubmit: (
        values
      ) => {

        console.log(
          "Inventory Data Saved Successfully:",
          values
        );

        router.push(
          "/inventory"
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
      <BackButton href="/inventory" />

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
          Add Inventory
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
          Step {step} of 4 - Add inventory details linked with category, brand,
          brand group, material, and rim shape.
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
                  title="1. Product Information"
                  description="Add product identity, SKU, barcode, and classification details."
                >
                  {[
                    [
                      "Product Name *",
                      "productName",
                      "e.g. RayBan Aviator Metal Frame",
                    ],

                    [
                      "SKU *",
                      "sku",
                      "e.g. RB-AVI-MET-001",
                    ],

                    [
                      "Barcode",
                      "barcode",
                      "e.g. 123456789",
                    ],

                    [
                      "Category *",
                      "category",
                      "e.g. Frame",
                    ],

                    [
                      "Brand *",
                      "brand",
                      "e.g. RayBan",
                    ],

                    [
                      "Brand Group *",
                      "brandGroup",
                      "e.g. Premium Brands",
                    ],

                    [
                      "Material *",
                      "material",
                      "e.g. Metal",
                    ],

                    [
                      "Rim Shape *",
                      "rimShape",
                      "e.g. Aviator",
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
                        key={name}
                      >
                        <TextField
                          fullWidth
                          label={label}
                          name={name}
                          value={
                            (
                              formik.values as any
                            )[name]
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
                            )[name] &&
                            Boolean(
                              (
                                formik.errors as any
                              )[name]
                            )
                          }
                          helperText={
                            (
                              formik.touched as any
                            )[name] &&
                            (
                              formik.errors as any
                            )[name]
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
                  title="2. Stock Details"
                  description="Manage branch, stock quantity, and unit details."
                >
                  {[
                    [
                      "Branch *",
                      "branch",
                      "e.g. Delhi",
                    ],

                    [
                      "Current Stock",
                      "stock",
                      "e.g. 25",
                    ],

                    [
                      "Minimum Stock",
                      "minStock",
                      "e.g. 10",
                    ],

                    [
                      "Unit of Measure",
                      "unitOfMeasure",
                      "e.g. Pair",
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
                        key={name}
                      >
                        <TextField
                          fullWidth
                          type={
                            name === "stock" ||
                            name === "minStock"
                              ? "number"
                              : "text"
                          }
                          label={label}
                          name={name}
                          value={
                            (
                              formik.values as any
                            )[name]
                          }
                          onChange={
                            formik.handleChange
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

              {step === 3 && (
                <FormSection
                  title="3. Pricing Information"
                  description="Add cost price, selling price, and currency."
                >
                  {[
                    [
                      "Cost Price",
                      "costPrice",
                      "e.g. 3200",
                    ],

                    [
                      "Selling Price",
                      "price",
                      "e.g. 4500",
                    ],

                    [
                      "Currency",
                      "currency",
                      "e.g. INR",
                    ],

                    [
                      "Status *",
                      "status",
                      "e.g. In Stock",
                    ],
                  ].map(
                    ([
                      label,
                      name,
                      placeholder,
                    ]) => (
                      <Grid size={{
                          xs: 12,
                          md: 6,
                        }}
                        key={name}
                      >
                        <TextField
                          fullWidth
                          type={
                            name ===
                              "costPrice" ||
                            name ===
                              "price"
                              ? "number"
                              : "text"
                          }
                          label={label}
                          name={name}
                          value={
                            (
                              formik.values as any
                            )[name]
                          }
                          onChange={
                            formik.handleChange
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

              {step === 4 && (
                <FormSection
                  title="4. Supplier & Location"
                  description="Add supplier, warehouse location, and internal notes."
                >
                  <Grid
                    size={{
                      xs: 12,
                      md: 6,
                    }}
                  >
                    <TextField
                      fullWidth
                      label="Supplier"
                      name="supplier"
                      value={
                        formik.values
                          .supplier
                      }
                      onChange={
                        formik.handleChange
                      }
                      placeholder="e.g. Vision Metals Pvt Ltd"
                    />
                  </Grid>

                  <Grid
                    size={{
                      xs: 12,
                      md: 6,
                    }}
                  >
                    <TextField
                      fullWidth
                      label="Location"
                      name="location"
                      value={
                        formik.values
                          .location
                      }
                      onChange={
                        formik.handleChange
                      }
                      placeholder="e.g. Delhi Warehouse - Aisle 4, Shelf B"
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
                    type="button"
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

                  {step < 4 ? (
                    <Button
                      type="button"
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
                        type="button"
                        variant="outlined"
                        onClick={() =>
                          router.push(
                            "/inventory"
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
                        Save Inventory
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