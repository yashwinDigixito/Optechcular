"use client";

import {
  FONT_FAMILY,
  FONT_SIZE,
  FONT_WEIGHT,
  themeConfig,
} from "@/assets/constants";
import FormSection from "@/component/common/FormSection";

import BackButton, { primaryButtonSx }from "@/component/common/BackButton";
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

const groupTypes = [
  "Premium Brand Group",
  "Value Brand Group",
  "Luxury Brand Group",
];

const parentCategories = [
  "Frame",
  "Contact Lens",
  "Optical Lens",
  "Accessories",
];

const priorityLevels = ["High", "Medium", "Low"];

const validationSchema = yup.object({
  groupName: yup.string().required("Group name is required"),
  groupType: yup.string().required("Group type is required"),
  parentCategory: yup.string().required("Parent category is required"),
  priorityLevel: yup.string().required("Priority level is required"),
  managerName: yup.string().required("Manager name is required"),
  managerEmail: yup
    .string()
    .email("Enter valid email")
    .required("Manager email is required"),
  managerPhone: yup.string().required("Manager phone is required"),
  status: yup.string().required("Status is required"),
});

export default function BrandGroupForm() {
  const router = useRouter();
  const [step, setStep] = useState(1);

  const { colors, borderRadius } = themeConfig;

  const formik = useFormik({
    initialValues: {
      groupId: "",
      groupName: "",
      groupType: "",
      status: "Active",

      description: "",
      parentCategory: "",
      priorityLevel: "Medium",
      displayOrder: 1,

      totalBrands: 0,
      activeBrands: 0,
      totalProducts: 0,
      revenueContribution: 0,

      managerName: "",
      managerEmail: "",
      managerPhone: "",

      notes: "",

      createdOn: new Date().toISOString().split("T")[0],
      updatedDate: "",
      createdBy: "Admin",
    },

    validationSchema,

    onSubmit: (values) => {
      console.log("Brand Group Data Saved Successfully:", values);
      router.push("/products/brand-groups");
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
      <BackButton href="/products/brand-groups" />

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
          Add Brand Group
        </Typography>

        <Typography
          sx={{
            color: colors.textSecondary,
            mb: 4,
            fontSize: FONT_SIZE.BODY,
            fontFamily: FONT_FAMILY.BODY,
          }}
        >
          Step {step} of 4 - Create and manage premium, budget, and luxury brand
          group classifications.
        </Typography>

        <FormikProvider value={formik}>
          <form onSubmit={formik.handleSubmit}>
            <Grid container spacing={1}>
              {step === 1 && (
                <FormSection
                  title="1. Brand Group Information"
                  description="Configure group identity, classification, and operational settings."
                >
                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      fullWidth
                      label="Group ID"
                      name="groupId"
                      value={formik.values.groupId}
                      onChange={formik.handleChange}
                      placeholder="e.g. BG-1001"
                    />
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      fullWidth
                      label="Group Name *"
                      name="groupName"
                      value={formik.values.groupName}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.groupName &&
                        Boolean(formik.errors.groupName)
                      }
                      helperText={
                        formik.touched.groupName && formik.errors.groupName
                      }
                      placeholder="e.g. Premium Brands"
                    />
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      select
                      fullWidth
                      label="Group Type *"
                      name="groupType"
                      value={formik.values.groupType}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.groupType &&
                        Boolean(formik.errors.groupType)
                      }
                      helperText={
                        formik.touched.groupType && formik.errors.groupType
                      }
                    >
                      {groupTypes.map((type) => (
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
                      label="Parent Category *"
                      name="parentCategory"
                      value={formik.values.parentCategory}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.parentCategory &&
                        Boolean(formik.errors.parentCategory)
                      }
                      helperText={
                        formik.touched.parentCategory &&
                        formik.errors.parentCategory
                      }
                    >
                      {parentCategories.map((cat) => (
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
                      label="Priority Level *"
                      name="priorityLevel"
                      value={formik.values.priorityLevel}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.priorityLevel &&
                        Boolean(formik.errors.priorityLevel)
                      }
                      helperText={
                        formik.touched.priorityLevel &&
                        formik.errors.priorityLevel
                      }
                    >
                      {priorityLevels.map((level) => (
                        <MenuItem key={level} value={level}>
                          {level}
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
                </FormSection>
              )}

              {step === 2 && (
                <FormSection
                  title="2. Performance Statistics"
                  description="Track group performance and business metrics."
                >
                  {[
                    ["Total Brands", "totalBrands"],
                    ["Active Brands", "activeBrands"],
                    ["Total Products", "totalProducts"],
                    ["Revenue Contribution", "revenueContribution"],
                    ["Display Order", "displayOrder"],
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

              {step === 3 && (
                <FormSection
                  title="3. Manager Information"
                  description="Assign group manager and communication details."
                >
                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      fullWidth
                      label="Manager Name *"
                      name="managerName"
                      value={formik.values.managerName}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.managerName &&
                        Boolean(formik.errors.managerName)
                      }
                      helperText={
                        formik.touched.managerName &&
                        formik.errors.managerName
                      }
                    />
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      fullWidth
                      label="Manager Email *"
                      name="managerEmail"
                      value={formik.values.managerEmail}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.managerEmail &&
                        Boolean(formik.errors.managerEmail)
                      }
                      helperText={
                        formik.touched.managerEmail &&
                        formik.errors.managerEmail
                      }
                    />
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      fullWidth
                      label="Manager Phone *"
                      name="managerPhone"
                      value={formik.values.managerPhone}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.managerPhone &&
                        Boolean(formik.errors.managerPhone)
                      }
                      helperText={
                        formik.touched.managerPhone &&
                        formik.errors.managerPhone
                      }
                    />
                  </Grid>
                </FormSection>
              )}

              {step === 4 && (
                <FormSection
                  title="4. Additional Information"
                  description="Add notes and extra operational information."
                >
                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      fullWidth
                      type="date"
                      label="Created On"
                      name="createdOn"
                      value={formik.values.createdOn}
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
                        onClick={() => router.push("/products/brand-groups")}
                        sx={primaryButtonSx}
                      >
                        Cancel
                      </Button>

                      <Button
                        type="submit"
                        variant="contained"
                        sx={primaryButtonSx}
                      >
                        Save Group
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