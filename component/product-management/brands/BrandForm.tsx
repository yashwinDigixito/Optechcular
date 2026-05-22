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
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";
import { FormikProvider, useFormik } from "formik";
import { useRouter } from "next/navigation";
import { useState } from "react";
import * as yup from "yup";

const categoriesList = ["Contact Lens", "Optical Lens", "Frame", "Accessories"];

const brandTypes = ["Manufacturer", "Supplier", "Distributor", "Private Label"];

const brandGroups = ["Premium Brands", "Budget Brands", "Luxury Brands"];

const validationSchema = yup.object({
  brandName: yup.string().required("Brand name is required"),
  brandGroup: yup.string().required("Brand group is required"),
  category: yup.string().required("Category is required"),
  status: yup.string().required("Status is required"),
  contactPerson: yup.string().required("Contact person is required"),
  email: yup.string().email("Enter valid email").required("Email is required"),
  phone: yup.string().required("Phone number is required"),
});

export default function BrandForm() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const { colors, borderRadius } = themeConfig;

  const formik = useFormik({
    initialValues: {
      brandId: "",
      brandName: "",
      brandLogo: "",
      brandType: "",
      brandGroup: "",
      category: "",
      status: "Active",

      contactPerson: "",
      email: "",
      phone: "",
      website: "",

      address: "",
      city: "",
      state: "",
      country: "",
      postalCode: "",

      gstNumber: "",
      panNumber: "",

      totalProducts: 0,
      activeProducts: 0,
      totalOrders: 0,
      revenue: 0,

      description: "",
      notes: "",

      createdDate: new Date().toISOString().split("T")[0],
      updatedDate: "",
      createdBy: "",
    },
    validationSchema,
    onSubmit: (values) => {
      console.log("Brand Data Saved Successfully:", values);
      router.push("/products/brands");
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
      <BackButton href="/products/brands" />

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
          Add Brand
        </Typography>

        <Typography
          sx={{
            color: colors.textSecondary,
            mb: 4,
            fontSize: FONT_SIZE.BODY,
            fontFamily: FONT_FAMILY.BODY,
          }}
        >
          Step {step} of 6 - Register brand details, contact information,
          address, tax details, and business statistics.
        </Typography>

        <FormikProvider value={formik}>
          <form onSubmit={formik.handleSubmit}>
            <Grid container spacing={1}>
              {step === 1 && (
                <FormSection
                  title="1. Brand Identity & Classification"
                  description="Add brand basic details, category, group, and status."
                >
                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      fullWidth
                      label="Brand ID"
                      name="brandId"
                      value={formik.values.brandId}
                      onChange={formik.handleChange}
                      placeholder="e.g. BRD-001"
                    />
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      fullWidth
                      label="Brand Name *"
                      name="brandName"
                      value={formik.values.brandName}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.brandName &&
                        Boolean(formik.errors.brandName)
                      }
                      helperText={
                        formik.touched.brandName && formik.errors.brandName
                      }
                      placeholder="e.g. RayBan"
                    />
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      fullWidth
                      label="Brand Logo URL"
                      name="brandLogo"
                      value={formik.values.brandLogo}
                      onChange={formik.handleChange}
                      placeholder="Enter logo image URL"
                    />
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      select
                      fullWidth
                      label="Brand Type"
                      name="brandType"
                      value={formik.values.brandType}
                      onChange={formik.handleChange}
                    >
                      {brandTypes.map((type) => (
                        <MenuItem key={type} value={type}>
                          {type}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      select
                      fullWidth
                      label="Brand Group *"
                      name="brandGroup"
                      value={formik.values.brandGroup}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.brandGroup &&
                        Boolean(formik.errors.brandGroup)
                      }
                      helperText={
                        formik.touched.brandGroup && formik.errors.brandGroup
                      }
                    >
                      {brandGroups.map((group) => (
                        <MenuItem key={group} value={group}>
                          {group}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      select
                      fullWidth
                      label="Category *"
                      name="category"
                      value={formik.values.category}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.category &&
                        Boolean(formik.errors.category)
                      }
                      helperText={
                        formik.touched.category && formik.errors.category
                      }
                    >
                      {categoriesList.map((cat) => (
                        <MenuItem key={cat} value={cat}>
                          {cat}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      select
                      fullWidth
                      label="Status *"
                      name="status"
                      value={formik.values.status}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.status && Boolean(formik.errors.status)
                      }
                      helperText={formik.touched.status && formik.errors.status}
                    >
                      <MenuItem value="Active">Active</MenuItem>
                      <MenuItem value="Inactive">Inactive</MenuItem>
                    </TextField>
                  </Grid>
                </FormSection>
              )}

              {step === 2 && (
                <FormSection
                  title="2. Contact Information"
                  description="Add contact person and communication details."
                >
                  {[
                    ["Contact Person *", "contactPerson"],
                    ["Email *", "email"],
                    ["Phone *", "phone"],
                    ["Website", "website"],
                  ].map(([label, name]) => (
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
                      />
                    </Grid>
                  ))}
                </FormSection>
              )}

              {step === 3 && (
                <FormSection
                  title="3. Address Information"
                  description="Add brand office or supplier address details."
                >
                  {[
                    ["Address", "address"],
                    ["City", "city"],
                    ["State", "state"],
                    ["Country", "country"],
                    ["Postal Code", "postalCode"],
                  ].map(([label, name]) => (
                    <Grid size={{ xs: 12, md: 6 }} key={name}>
                      <TextField
                        fullWidth
                        label={label}
                        name={name}
                        value={(formik.values as any)[name]}
                        onChange={formik.handleChange}
                      />
                    </Grid>
                  ))}
                </FormSection>
              )}

              {step === 4 && (
                <FormSection
                  title="4. Tax Information"
                  description="Add GST and PAN details if applicable."
                >
                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      fullWidth
                      label="GST Number"
                      name="gstNumber"
                      value={formik.values.gstNumber}
                      onChange={formik.handleChange}
                    />
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      fullWidth
                      label="PAN Number"
                      name="panNumber"
                      value={formik.values.panNumber}
                      onChange={formik.handleChange}
                    />
                  </Grid>
                </FormSection>
              )}

              {step === 5 && (
                <FormSection
                  title="5. Business Statistics"
                  description="These values can be auto calculated later."
                >
                  {[
                    ["Total Products", "totalProducts"],
                    ["Active Products", "activeProducts"],
                    ["Total Orders", "totalOrders"],
                    ["Revenue", "revenue"],
                  ].map(([label, name]) => (
                    <Grid size={{ xs: 12, md: 6 }} key={name}>
                      <TextField
                        fullWidth
                        type="number"
                        label={label}
                        name={name}
                        value={(formik.values as any)[name]}
                        onChange={formik.handleChange}
                      />
                    </Grid>
                  ))}
                </FormSection>
              )}

              {step === 6 && (
                <FormSection
                  title="6. Additional Information"
                  description="Add description and internal notes."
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
                      type="date"
                      label="Created Date"
                      name="createdDate"
                      value={formik.values.createdDate}
                      onChange={formik.handleChange}
                      slotProps={{
                        inputLabel: {
                          shrink: true,
                        },
                      }}
                    />
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      fullWidth
                      type="date"
                      label="Updated Date"
                      name="updatedDate"
                      value={formik.values.updatedDate}
                      onChange={formik.handleChange}
                      slotProps={{
                        inputLabel: {
                          shrink: true,
                        },
                      }}
                    />
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      fullWidth
                      label="Created By"
                      name="createdBy"
                      value={formik.values.createdBy}
                      onChange={formik.handleChange}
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
                      Please review the highlighted red sections above. Make
                      sure all required fields are filled.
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

                  {step < 6 ? (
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
                        onClick={() => router.push("/products/brands")}
                        sx={primaryButtonSx}
                      >
                        Cancel
                      </Button>

                      <Button
                        type="submit"
                        variant="contained"
                        sx={primaryButtonSx}
                      >
                        Save Brand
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