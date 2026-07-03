"use client";

import {
  FONT_FAMILY,
  FONT_SIZE,
  FONT_WEIGHT,
  themeConfig,
} from "@/assets/constants";

import { Store } from "@/assets/types";

import {
  Box,
  Button,
  Card,
  Grid,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";
import { fieldSx } from "@/component/common/FormSection/FormStyles";
import { FormikProvider, useFormik } from "formik";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";

import FormSection from "@/component/common/FormSection";
import BackButton, {
  primaryButtonSx,
  secondaryButtonSx,
} from "@/component/common/BackButton";
import { storeSchema } from "../common/FormSection/validations";

interface Props {
  store: Store;
}

export default function EditStoreForm({ store }: Props) {
  const router = useRouter();
  const [step, setStep] = useState(1);

  const { colors, borderRadius } = themeConfig;

  const formik = useFormik({
    initialValues: {
      id: store.id || "",
      storeName: store.storeName || "",
      storeCode: store.storeCode || "",
      location: store.location || "",
      phone: store.phone || "",
      email: store.email || "",
      manager: store.manager || "",
      status: store.status || "Active",
      createdOn: store.createdOn || "",
      storeType: store.storeType || "Retail Outlet",
      gstin: store.gstin || "",
      monthlyTarget: store.monthlyTarget || 0,
      monthlyRevenue: store.monthlyRevenue || 0,
      totalStaff: store.totalStaff || 0,
      totalSKUs: store.totalSKUs || 0,
      inventoryValue: store.inventoryValue || 0,
      operatingHours: store.operatingHours || "10:00 AM - 09:30 PM",
      capacityLimit: store.capacityLimit || 0,
    },
    enableReinitialize: true,
    validationSchema: storeSchema,
    onSubmit: (values) => {
      console.log("Updated Store:", values);
      toast.success("Updated successfully!");
      router.push("/stores");
    },
  });



  const textField = (
    label: string,
    name: string,
    type: string = "text",
    placeholder?: string,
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
    </Grid>
  );

  const selectField = (
    label: string,
    name: string,
    options: string[]
  ) => (
    <Grid size={{ xs: 12, md: 6 }}>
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

  const multilineField = (
    label: string,
    name: string,
    placeholder?: string
  ) => (
    <Grid size={{ xs: 12 }}>
      <TextField
        fullWidth
        multiline
        minRows={3}
        label={label}
        name={name}
        value={(formik.values as unknown as Record<string, string | number | boolean>)[name]}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        placeholder={placeholder}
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
          id: true,
          storeName: true,
          storeCode: true,
          storeType: true,
          status: true,
          createdOn: true,
        },
        true
      );

      const hasError =
        (errors as Record<string, string>).id ||
        (errors as Record<string, string>).storeName ||
        (errors as Record<string, string>).storeCode ||
        (errors as Record<string, string>).storeType ||
        (errors as Record<string, string>).status ||
        (errors as Record<string, string>).createdOn;

      if (!hasError) setStep(2);
      return;
    }

    if (step === 2) {
      formik.setTouched(
        {
          manager: true,
          operatingHours: true,
          phone: true,
          email: true,
          location: true,
        },
        true
      );

      const hasError =
        (errors as Record<string, string>).manager ||
        (errors as Record<string, string>).operatingHours ||
        (errors as Record<string, string>).phone ||
        (errors as Record<string, string>).email ||
        (errors as Record<string, string>).location;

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
      <BackButton href="/stores" />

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
          Edit Store
        </Typography>

        <Typography
          sx={{
            color: colors.textSecondary,
            mb: 4,
            fontSize: FONT_SIZE.BODY,
            fontFamily: FONT_FAMILY.BODY,
          }}
        >
          Step {step} of 3 - Update branch, warehouse, or retail showroom
          details in the ERP network.
        </Typography>

        <FormikProvider value={formik}>
          <form onSubmit={formik.handleSubmit}>
            <Grid container spacing={1}>
              {step === 1 && (
                <FormSection
                  title="1. Branch Profiling"
                  description="Update store ID, name, code, type, status, and created date."
                >
                  {textField("ID *", "id", "text", "e.g. 1")}

                  {textField(
                    "Store Name *",
                    "storeName",
                    "text",
                    "e.g. Mumbai Flagship Store"
                  )}

                  {textField(
                    "Store Code *",
                    "storeCode",
                    "text",
                    "e.g. STR-MUM-01"
                  )}

                  {selectField("Store Type *", "storeType", [
                    "Retail Outlet",
                    "Mega Showroom",
                    "Warehouse Hub",
                    "Distribution Center",
                  ])}

                  {selectField("Status *", "status", [
                    "Active",
                    "Inactive",
                  ])}

                  {textField("Created On *", "createdOn", "date")}
                </FormSection>
              )}

              {step === 2 && (
                <FormSection
                  title="2. Operations & Contacts"
                  description="Update store manager, operating hours, phone, email, and address."
                >
                  {textField(
                    "Store Manager Name *",
                    "manager",
                    "text",
                    "e.g. Amit Sharma"
                  )}

                  {textField(
                    "Operating Hours *",
                    "operatingHours",
                    "text",
                    "e.g. 10:00 AM - 09:30 PM"
                  )}

                  {textField(
                    "Contact Phone *",
                    "phone",
                    "text",
                    "e.g. +91 9876543211"
                  )}

                  {textField(
                    "Contact Email *",
                    "email",
                    "email",
                    "e.g. mumbai01@optechcular.com"
                  )}

                  {multilineField(
                    "Store Address *",
                    "location",
                    "MG Road, Bandra West, Mumbai, Maharashtra 400050"
                  )}
                </FormSection>
              )}

              {step === 3 && (
                <FormSection
                  title="3. ERP & Financial Target Specifications"
                  description="Update GSTIN, monthly target, revenue, staff, SKUs, inventory value, and capacity."
                >
                  {textField(
                    "GSTIN / Tax ID *",
                    "gstin",
                    "text",
                    "e.g. 27AAAAA1111A1Z1",
                    4
                  )}

                  {textField(
                    "Monthly Sales Target (₹) *",
                    "monthlyTarget",
                    "number",
                    "e.g. 3000000",
                    4
                  )}

                  {textField(
                    "Current Month Revenue (₹) *",
                    "monthlyRevenue",
                    "number",
                    "e.g. 2650000",
                    4
                  )}

                  {textField(
                    "Total Staff *",
                    "totalStaff",
                    "number",
                    "e.g. 14",
                    4
                  )}

                  {textField(
                    "Total SKUs *",
                    "totalSKUs",
                    "number",
                    "e.g. 1420",
                    4
                  )}

                  {textField(
                    "Inventory Value (₹) *",
                    "inventoryValue",
                    "number",
                    "e.g. 5850000",
                    4
                  )}

                  {textField(
                    "Capacity Limit *",
                    "capacityLimit",
                    "number",
                    "e.g. 92",
                    4
                  )}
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
                        onClick={() => router.push("/stores")}
                        sx={secondaryButtonSx}
                      >
                        Cancel
                      </Button>

                      <Button
                        type="submit"
                        variant="contained"
                        sx={primaryButtonSx}
                      >
                        Update Store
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