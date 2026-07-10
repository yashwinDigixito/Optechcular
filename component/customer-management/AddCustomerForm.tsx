"use client";

import {
  FONT_FAMILY,
  FONT_SIZE,
  FONT_WEIGHT,
  themeConfig,
} from "@/assets/constants";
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

import { toast } from "react-toastify";

import BackButton, {
  primaryButtonSx,
  secondaryButtonSx,
} from "../common/BackButton";
import { CustomerSchema } from "../common/FormSection/validations";
import { fieldSx } from "@/component/common/FormSection/FormStyles";

export default function AddCustomerForm() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const { colors, borderRadius } = themeConfig;

  const formik = useFormik({
    initialValues: {
      id: "",
      customerId: "",
      customerName: "",
      fullName: "",
      customerType: "Individual",
      status: "Active",
      email: "",
      phone: "",
      alternatePhone: "",
      addressLine1: "",
      addressLine2: "",
      address: "",
      city: "",
      state: "",
      country: "India",
      postalCode: "",
      salesPerson: "",
      customerGroup: "",
      totalOrders: 0,
      totalRevenue: 0,
      lastOrderDate: "",
      paymentMethod: "UPI",
      outstandingAmount: 0,
      creditLimit: 0,
      gstNumber: "",
      lastLogin: "",
      lastPurchase: "",
      notes: "",
      createdOn: new Date().toISOString().split("T")[0],
      updatedDate: "",
      createdBy: "Admin",
    },
    validationSchema: CustomerSchema,
    onSubmit: async (values) => {
      try {
        const payload = {
          ...values,
          address:
            values.address ||
            `${values.addressLine1}${
              values.addressLine2 ? ", " + values.addressLine2 : ""
            }`,
        };

        console.log("Customer Data:", payload);

      
        toast.success("Customer saved successfully!");
        
        router.push("/customers");
      } catch (error) {
   
        toast.error("Failed to save customer.");
      }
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

  const handleNext = async () => {
    const errors = await formik.validateForm();

    if (step === 1) {
      formik.setTouched(
        {
          id: true,
          customerId: true,
          customerName: true,
          fullName: true,
          customerType: true,
          status: true,
        },
        true
      );

      const hasError =
        (errors as Record<string, string>).id ||
        (errors as Record<string, string>).customerId ||
        (errors as Record<string, string>).customerName ||
        (errors as Record<string, string>).fullName ||
        (errors as Record<string, string>).customerType ||
        (errors as Record<string, string>).status;


      if (!hasError) setStep(2);
      return;
    }

    if (step === 2) {
      formik.setTouched(
        {
          email: true,
          phone: true,
          alternatePhone: true,
        },
        true
      );

      const hasError =
        (errors as Record<string, string>).email ||
        (errors as Record<string, string>).phone ||
        (errors as Record<string, string>).alternatePhone;

      if (!hasError) setStep(3);
      return;
    }

    if (step === 3) {
      formik.setTouched(
        {
          addressLine1: true,
          addressLine2: true,
          address: true,
          city: true,
          state: true,
          country: true,
          postalCode: true,
        },
        true
      );

      const hasError =
        (errors as Record<string, string>).addressLine1 ||
        (errors as Record<string, string>).addressLine2 ||
        (errors as Record<string, string>).address ||
        (errors as Record<string, string>).city ||
        (errors as Record<string, string>).state ||
        (errors as Record<string, string>).country ||
        (errors as Record<string, string>).postalCode;

      if (!hasError) setStep(4);
      return;
    }

    if (step === 4) {
      formik.setTouched(
        {
          salesPerson: true,
          customerGroup: true,
          totalOrders: true,
          totalRevenue: true,
          lastOrderDate: true,
        },
        true
      );

      const hasError =
        (errors as Record<string, string>).salesPerson ||
        (errors as Record<string, string>).customerGroup ||
        (errors as Record<string, string>).totalOrders ||
        (errors as Record<string, string>).totalRevenue ||
        (errors as Record<string, string>).lastOrderDate;

      if (!hasError) setStep(5);
      return;
    }

    if (step === 5) {
      formik.setTouched(
        {
          paymentMethod: true,
          outstandingAmount: true,
          creditLimit: true,
          gstNumber: true,
        },
        true
      );

      const hasError =
        (errors as Record<string, string>).paymentMethod ||
        (errors as Record<string, string>).outstandingAmount ||
        (errors as Record<string, string>).creditLimit ||
        (errors as Record<string, string>).gstNumber;

      if (!hasError) setStep(6);
    }
  };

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
          Add Customer
        </Typography>

        <Typography
          sx={{
            color: colors.textSecondary,
            mb: 4,
            fontSize: FONT_SIZE.BODY,
            fontFamily: FONT_FAMILY.BODY,
          }}
        >
          Step {step} of 6 - Add customer profile, contact details, billing
          details, and purchase history.
        </Typography>

        <FormikProvider value={formik}>
          <form onSubmit={formik.handleSubmit}>
            <Grid container spacing={1}>
              {step === 1 && (
                <FormSection
                  title="1. Customer Basic Information"
                  description="Add customer identity, type, and current status."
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
                    <TextField
                      select
                      fullWidth
                      label="Customer Type *"
                      name="customerType"
                      value={formik.values.customerType}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      sx={fieldSx}
                      error={Boolean(
                        formik.touched.customerType &&
                          formik.errors.customerType
                      )}
                      helperText={
                        formik.touched.customerType
                          ? formik.errors.customerType
                          : ""
                      }
                    >
                      <MenuItem value="Individual">Individual</MenuItem>
                      <MenuItem value="Business">Business</MenuItem>
                      <MenuItem value="Corporate">Corporate</MenuItem>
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
                      sx={fieldSx}
                      error={Boolean(
                        formik.touched.status && formik.errors.status
                      )}
                      helperText={
                        formik.touched.status ? formik.errors.status : ""
                      }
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
                  description="Add customer email, phone, and alternate contact details."
                >
                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Email *", "email", "email")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Phone *", "phone")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Alternate Phone", "alternatePhone")}
                  </Grid>
                </FormSection>
              )}

              {step === 3 && (
                <FormSection
                  title="3. Address Information"
                  description="Add customer billing or communication address."
                >
                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Address Line 1 *", "addressLine1")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Address Line 2", "addressLine2")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Address", "address")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("City *", "city")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("State *", "state")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Country *", "country")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Postal Code *", "postalCode")}
                  </Grid>
                </FormSection>
              )}

              {step === 4 && (
                <FormSection
                  title="4. Sales & Customer Group"
                  description="Add sales person, customer group, orders, and revenue details."
                >
                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Sales Person", "salesPerson")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Customer Group", "customerGroup")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Total Orders", "totalOrders", "number")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Total Revenue", "totalRevenue", "number")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Last Order Date", "lastOrderDate", "date")}
                  </Grid>
                </FormSection>
              )}

              {step === 5 && (
                <FormSection
                  title="5. Payment & Tax Information"
                  description="Add payment method, outstanding amount, credit limit, and GST details."
                >
                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Payment Method", "paymentMethod")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Outstanding Amount", "outstandingAmount", "number")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Credit Limit", "creditLimit", "number")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("GST Number", "gstNumber")}
                  </Grid>
                </FormSection>
              )}

              {step === 6 && (
                <FormSection
                  title="6. Activity & System Information"
                  description="Add login, purchase, created, updated, and notes information."
                >
                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Last Login", "lastLogin", "date")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Last Purchase", "lastPurchase", "date")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Created On", "createdOn", "date")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Updated Date", "updatedDate", "date")}
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    {textField("Created By", "createdBy")}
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
                      bgcolor: colors.errorBg || "#FEF2F2",
                      border: `1px solid ${colors.errorLight || "#FCA5A5"}`,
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

                  {step < 6 ? (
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
                        onClick={() => router.push("/customers")}
                        sx={secondaryButtonSx}
                      >
                        Cancel
                      </Button>

                      <Button
                        type="submit"
                        variant="contained"
                        sx={primaryButtonSx}
                        onClick={() => {
                        
                          formik.validateForm().then(errors => {
                            if (Object.keys(errors).length > 0) {
                              toast.error("Please fix validation errors before saving.");
                            }
                          })
                        }}
                      >
                        Save Customer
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