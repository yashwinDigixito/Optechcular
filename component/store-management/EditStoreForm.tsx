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

import { FormikProvider, useFormik } from "formik";
import { useRouter } from "next/navigation";
import { useState } from "react";
import * as yup from "yup";

import FormSection from "@/component/common/FormSection";
import BackButton, { primaryButtonSx }from "@/component/common/BackButton";

interface Props {
  store: Store;
}

const validationSchema = yup.object({
  storeName: yup.string().required("Store name is required"),
  storeCode: yup.string().required("Store code is required"),
  location: yup.string().required("Location is required"),
  phone: yup.string().required("Phone is required"),
  email: yup.string().email("Enter valid email").required("Email is required"),
  manager: yup.string().required("Manager is required"),
  status: yup.string().required("Status is required"),
  storeType: yup.string().required("Store type is required"),
  gstin: yup.string().required("GSTIN is required"),
  monthlyTarget: yup.number().min(0).required("Monthly target is required"),
  monthlyRevenue: yup.number().min(0).required("Monthly revenue is required"),
  totalStaff: yup.number().min(0).required("Total staff is required"),
  totalSKUs: yup.number().min(0).required("Total SKUs is required"),
  inventoryValue: yup.number().min(0).required("Inventory value is required"),
  operatingHours: yup.string().required("Operating hours are required"),
  capacityLimit: yup.number().min(0).required("Capacity limit is required"),
});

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
    validationSchema,
    onSubmit: (values) => {
      console.log("Updated Store:", values);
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
        value={(formik.values as any)[name]}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        placeholder={placeholder}
        slotProps={
          type === "date"
            ? {
                inputLabel: {
                  shrink: true,
                },
              }
            : undefined
        }
        error={
          (formik.touched as any)[name] &&
          Boolean((formik.errors as any)[name])
        }
        helperText={
          (formik.touched as any)[name] && (formik.errors as any)[name]
        }
      />
    </Grid>
  );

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
                  {textField("ID", "id", "text", "e.g. 1")}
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

                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      select
                      fullWidth
                      label="Store Type *"
                      name="storeType"
                      value={formik.values.storeType}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.storeType &&
                        Boolean(formik.errors.storeType)
                      }
                      helperText={
                        formik.touched.storeType && formik.errors.storeType
                      }
                    >
                      <MenuItem value="Retail Outlet">Retail Outlet</MenuItem>
                      <MenuItem value="Mega Showroom">Mega Showroom</MenuItem>
                      <MenuItem value="Warehouse Hub">Warehouse Hub</MenuItem>
                      <MenuItem value="Distribution Center">
                        Distribution Center
                      </MenuItem>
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

                  {textField("Created On", "createdOn", "date")}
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

                  <Grid size={{ xs: 12 }}>
                    <TextField
                      fullWidth
                      multiline
                      minRows={3}
                      label="Store Address *"
                      name="location"
                      value={formik.values.location}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      placeholder="MG Road, Bandra West, Mumbai, Maharashtra 400050"
                      error={
                        formik.touched.location &&
                        Boolean(formik.errors.location)
                      }
                      helperText={
                        formik.touched.location && formik.errors.location
                      }
                    />
                  </Grid>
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
                  {textField("Total Staff *", "totalStaff", "number", "e.g. 14", 4)}
                  {textField("Total SKUs *", "totalSKUs", "number", "e.g. 1420", 4)}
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
                    sx={primaryButtonSx}
                  >
                    Back
                  </Button>

                  {step < 3 ? (
                    <Button
                      type="button"
                      variant="contained"
                      onClick={() => setStep((prev) => prev + 1)}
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
                        sx={primaryButtonSx}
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