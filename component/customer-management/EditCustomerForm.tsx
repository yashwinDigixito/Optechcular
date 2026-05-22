"use client";

import {
  FONT_FAMILY,
  FONT_SIZE,
  FONT_WEIGHT,
  themeConfig,
} from "@/assets/constants";
import { Customer } from "@/assets/types";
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
import BackButton, { primaryButtonSx } from "../common/BackButton";

interface Props {
  customer: Customer;
}

const validationSchema = yup.object({
  customerId: yup.string().required("Customer ID is required"),
  customerName: yup.string().required("Customer name is required"),
  fullName: yup.string().required("Full name is required"),
  customerType: yup.string().required("Customer type is required"),
  status: yup.string().required("Status is required"),
  email: yup.string().email("Enter valid email").required("Email is required"),
  phone: yup.string().required("Phone is required"),
  addressLine1: yup.string().required("Address line 1 is required"),
  city: yup.string().required("City is required"),
  state: yup.string().required("State is required"),
  country: yup.string().required("Country is required"),
  postalCode: yup.string().required("Postal code is required"),
});

export default function EditCustomerForm({ customer }: Props) {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const { colors, borderRadius } = themeConfig;

  const formik = useFormik({
    initialValues: {
      id: customer.id || "",
      customerId: customer.customerId || "",
      customerName: customer.customerName || "",
      fullName: customer.fullName || "",
      customerType: customer.customerType || "Individual",
      status: customer.status || "Active",
      email: customer.email || "",
      phone: customer.phone || "",
      alternatePhone: customer.alternatePhone || "",
      addressLine1: customer.addressLine1 || "",
      addressLine2: customer.addressLine2 || "",
      address: customer.address || "",
      city: customer.city || "",
      state: customer.state || "",
      country: customer.country || "India",
      postalCode: customer.postalCode || "",
      salesPerson: customer.salesPerson || "",
      customerGroup: customer.customerGroup || "",
      totalOrders: customer.totalOrders || 0,
      totalRevenue: customer.totalRevenue || 0,
      lastOrderDate: customer.lastOrderDate || "",
      paymentMethod: customer.paymentMethod || "UPI",
      outstandingAmount: customer.outstandingAmount || 0,
      creditLimit: customer.creditLimit || 0,
      gstNumber: customer.gstNumber || "",
      lastLogin: customer.lastLogin || "",
      lastPurchase: customer.lastPurchase || "",
      notes: customer.notes || "",
      createdOn: customer.createdOn || "",
      updatedDate: new Date().toISOString().split("T")[0],
      createdBy: customer.createdBy || "Admin",
    },
    enableReinitialize: true,
    validationSchema,
    onSubmit: (values) => {
      const payload = {
        ...values,
        address:
          values.address ||
          `${values.addressLine1}${
            values.addressLine2 ? ", " + values.addressLine2 : ""
          }`,
      };

      console.log("Updated Customer:", payload);
      router.push("/customers");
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
      value={(formik.values as any)[name]}
      onChange={formik.handleChange}
      onBlur={formik.handleBlur}
      placeholder={placeholder}
      slotProps={type === "date" ? { inputLabel: { shrink: true } } : undefined}
      error={(formik.touched as any)[name] && Boolean((formik.errors as any)[name])}
      helperText={(formik.touched as any)[name] && (formik.errors as any)[name]}
    />
  );

  return (
    <Box sx={{ px: 3, background: colors.bgLight, minHeight: "100vh" }}>
      <BackButton href="/customers" />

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
          Edit Customer
        </Typography>

        <Typography
          sx={{
            color: colors.textSecondary,
            mb: 4,
            fontSize: FONT_SIZE.BODY,
            fontFamily: FONT_FAMILY.BODY,
          }}
        >
          Step {step} of 6 - Update customer profile, contact details, billing
          details, and purchase history.
        </Typography>

        <FormikProvider value={formik}>
          <form onSubmit={formik.handleSubmit}>
            <Grid container spacing={1}>
              {step === 1 && (
                <FormSection
                  title="1. Customer Basic Information"
                  description="Update customer identity, type, and current status."
                >
                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("ID", "id", "text", "e.g. 1")}
                  </Grid>
                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Customer ID *", "customerId", "text", "e.g. CUS-1001")}
                  </Grid>
                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Customer Name *", "customerName", "text", "e.g. Rahul Sharma")}
                  </Grid>
                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Full Name *", "fullName", "text", "e.g. Rahul Sharma")}
                  </Grid>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField select fullWidth label="Customer Type *" name="customerType" value={formik.values.customerType} onChange={formik.handleChange}>
                      <MenuItem value="Individual">Individual</MenuItem>
                      <MenuItem value="Business">Business</MenuItem>
                      <MenuItem value="Corporate">Corporate</MenuItem>
                    </TextField>
                  </Grid>
                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField select fullWidth label="Status *" name="status" value={formik.values.status} onChange={formik.handleChange}>
                      <MenuItem value="Active">Active</MenuItem>
                      <MenuItem value="Inactive">Inactive</MenuItem>
                    </TextField>
                  </Grid>
                </FormSection>
              )}

              {step === 2 && (
                <FormSection title="2. Contact Information" description="Update customer email, phone, and alternate contact details.">
                  <Grid size={{ xs: 12, md: 6 }}>{textField("Email *", "email", "email")}</Grid>
                  <Grid size={{ xs: 12, md: 6 }}>{textField("Phone *", "phone")}</Grid>
                  <Grid size={{ xs: 12, md: 6 }}>{textField("Alternate Phone", "alternatePhone")}</Grid>
                </FormSection>
              )}

              {step === 3 && (
                <FormSection title="3. Address Information" description="Update customer billing or communication address.">
                  <Grid size={{ xs: 12, md: 6 }}>{textField("Address Line 1 *", "addressLine1")}</Grid>
                  <Grid size={{ xs: 12, md: 6 }}>{textField("Address Line 2", "addressLine2")}</Grid>
                  <Grid size={{ xs: 12, md: 6 }}>{textField("Address", "address")}</Grid>
                  <Grid size={{ xs: 12, md: 6 }}>{textField("City *", "city")}</Grid>
                  <Grid size={{ xs: 12, md: 6 }}>{textField("State *", "state")}</Grid>
                  <Grid size={{ xs: 12, md: 6 }}>{textField("Country *", "country")}</Grid>
                  <Grid size={{ xs: 12, md: 6 }}>{textField("Postal Code *", "postalCode")}</Grid>
                </FormSection>
              )}

              {step === 4 && (
                <FormSection title="4. Sales & Customer Group" description="Update sales person, customer group, orders, and revenue details.">
                  <Grid size={{ xs: 12, md: 6 }}>{textField("Sales Person", "salesPerson")}</Grid>
                  <Grid size={{ xs: 12, md: 6 }}>{textField("Customer Group", "customerGroup")}</Grid>
                  <Grid size={{ xs: 12, md: 6 }}>{textField("Total Orders", "totalOrders", "number")}</Grid>
                  <Grid size={{ xs: 12, md: 6 }}>{textField("Total Revenue", "totalRevenue", "number")}</Grid>
                  <Grid size={{ xs: 12, md: 6 }}>{textField("Last Order Date", "lastOrderDate", "date")}</Grid>
                </FormSection>
              )}

              {step === 5 && (
                <FormSection title="5. Payment & Tax Information" description="Update payment method, outstanding amount, credit limit, and GST details.">
                  <Grid size={{ xs: 12, md: 6 }}>{textField("Payment Method", "paymentMethod")}</Grid>
                  <Grid size={{ xs: 12, md: 6 }}>{textField("Outstanding Amount", "outstandingAmount", "number")}</Grid>
                  <Grid size={{ xs: 12, md: 6 }}>{textField("Credit Limit", "creditLimit", "number")}</Grid>
                  <Grid size={{ xs: 12, md: 6 }}>{textField("GST Number", "gstNumber")}</Grid>
                </FormSection>
              )}

              {step === 6 && (
                <FormSection title="6. Activity & System Information" description="Update login, purchase, created, updated, and notes information.">
                  <Grid size={{ xs: 12, md: 6 }}>{textField("Last Login", "lastLogin", "date")}</Grid>
                  <Grid size={{ xs: 12, md: 6 }}>{textField("Last Purchase", "lastPurchase", "date")}</Grid>
                  <Grid size={{ xs: 12, md: 6 }}>{textField("Created On", "createdOn", "date")}</Grid>
                  <Grid size={{ xs: 12, md: 6 }}>{textField("Updated Date", "updatedDate", "date")}</Grid>
                  <Grid size={{ xs: 12, md: 6 }}>{textField("Created By", "createdBy")}</Grid>
                  <Grid size={{ xs: 12 }}>
                    <TextField fullWidth multiline minRows={3} label="Notes" name="notes" value={formik.values.notes} onChange={formik.handleChange} />
                  </Grid>
                </FormSection>
              )}

              <Grid size={{ xs: 12 }}>
                <Box sx={{ display: "flex", justifyContent: "space-between", gap: 2 }}>
                  <Button variant="outlined" disabled={step === 1} onClick={() => setStep((prev) => prev - 1)} sx={primaryButtonSx}>
                    Back
                  </Button>

                  {step < 6 ? (
                    <Button variant="contained" onClick={() => setStep((prev) => prev + 1)} sx={primaryButtonSx}>
                      Save & Next
                    </Button>
                  ) : (
                    <Box sx={{ display: "flex", gap: 2 }}>
                      <Button variant="outlined" onClick={() => router.push("/customers")} sx={primaryButtonSx}>
                        Cancel
                      </Button>
                      <Button type="submit" variant="contained" sx={primaryButtonSx}>
                        Update Customer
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