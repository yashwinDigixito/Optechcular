"use client";

import {
  FONT_FAMILY,
  FONT_SIZE,
  FONT_WEIGHT,
  themeConfig,
} from "@/assets/constants";
import BackButton, {
  primaryButtonSx,
  secondaryButtonSx,
} from "@/component/common/BackButton";
import FormSection from "@/component/common/FormSection";
import { fieldSx } from "@/component/common/FormSection/FormStyles";
import { brandGroupSchema } from "@/component/common/FormSection/validations";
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
import { toast } from "react-toastify";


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
    validationSchema: brandGroupSchema,
    onSubmit: (values) => {
      console.log("Brand Group Data Saved Successfully:", values);
      toast.success("Saved successfully!");
      router.push("/products/brand-groups");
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

  const selectField = (
    label: string,
    name: string,
    options: string[]
  ) => (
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
  );

  const handleNext = async () => {
    const errors = await formik.validateForm();

    if (step === 1) {
      formik.setTouched(
        {
          groupId: true,
          groupName: true,
          groupType: true,
          parentCategory: true,
          priorityLevel: true,
          status: true,
          description: true,
        },
        true
      );

      const hasError =
        (errors as Record<string, string>).groupId ||
        (errors as Record<string, string>).groupName ||
        (errors as Record<string, string>).groupType ||
        (errors as Record<string, string>).parentCategory ||
        (errors as Record<string, string>).priorityLevel ||
        (errors as Record<string, string>).status ||
        (errors as Record<string, string>).description;

      if (!hasError) setStep(2);
      return;
    }

    if (step === 2) {
      formik.setTouched(
        {
          totalBrands: true,
          activeBrands: true,
          totalProducts: true,
          revenueContribution: true,
          displayOrder: true,
        },
        true
      );

      const hasError =
        (errors as Record<string, string>).totalBrands ||
        (errors as Record<string, string>).activeBrands ||
        (errors as Record<string, string>).totalProducts ||
        (errors as Record<string, string>).revenueContribution ||
        (errors as Record<string, string>).displayOrder;

      if (!hasError) setStep(3);
      return;
    }

    if (step === 3) {
      formik.setTouched(
        {
          managerName: true,
          managerEmail: true,
          managerPhone: true,
        },
        true
      );

      const hasError =
        (errors as Record<string, string>).managerName ||
        (errors as Record<string, string>).managerEmail ||
        (errors as Record<string, string>).managerPhone;

      if (!hasError) setStep(4);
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
                    {textField("Group ID *", "groupId", "text", "e.g. BG-1001")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField(
                      "Group Name *",
                      "groupName",
                      "text",
                      "e.g. Premium Brands"
                    )}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {selectField("Group Type *", "groupType", groupTypes)}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {selectField(
                      "Parent Category *",
                      "parentCategory",
                      parentCategories
                    )}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {selectField(
                      "Priority Level *",
                      "priorityLevel",
                      priorityLevels
                    )}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {selectField("Status *", "status", [
                      "Active",
                      "Inactive",
                    ])}
                  </Grid>

                  <Grid size={{ xs: 12 }}>
                    <TextField
                      fullWidth
                      multiline
                      minRows={3}
                      label="Description *"
                      name="description"
                      value={formik.values.description}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      sx={fieldSx}
                      slotProps={{
                        inputLabel: {
                          shrink: true,
                        },
                      }}
                      error={Boolean(
                        formik.touched.description &&
                          formik.errors.description
                      )}
                      helperText={
                        formik.touched.description
                          ? formik.errors.description
                          : ""
                      }
                    />
                  </Grid>
                </FormSection>
              )}

              {step === 2 && (
                <FormSection
                  title="2. Performance Statistics"
                  description="Track group performance and business metrics."
                >
                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Total Brands *", "totalBrands", "number")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Active Brands *", "activeBrands", "number")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Total Products *", "totalProducts", "number")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField(
                      "Revenue Contribution *",
                      "revenueContribution",
                      "number"
                    )}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Display Order *", "displayOrder", "number")}
                  </Grid>
                </FormSection>
              )}

              {step === 3 && (
                <FormSection
                  title="3. Manager Information"
                  description="Assign group manager and communication details."
                >
                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Manager Name *", "managerName")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Manager Email *", "managerEmail", "email")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Manager Phone *", "managerPhone")}
                  </Grid>
                </FormSection>
              )}

              {step === 4 && (
                <FormSection
                  title="4. Additional Information"
                  description="Add notes and extra operational information."
                >
                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Created On *", "createdOn", "date")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Updated Date *", "updatedDate", "date")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Created By *", "createdBy")}
                  </Grid>

                  <Grid size={{ xs: 12 }}>
                    <TextField
                      fullWidth
                      multiline
                      minRows={3}
                      label="Notes *"
                      name="notes"
                      value={formik.values.notes}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      sx={fieldSx}
                      slotProps={{
                        inputLabel: {
                          shrink: true,
                        },
                      }}
                      error={Boolean(
                        formik.touched.notes && formik.errors.notes
                      )}
                      helperText={
                        formik.touched.notes ? formik.errors.notes : ""
                      }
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
                        onClick={() => router.push("/products/brand-groups")}
                        sx={secondaryButtonSx}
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