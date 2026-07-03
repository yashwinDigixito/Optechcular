"use client";

import {
  FONT_FAMILY,
  FONT_SIZE,
  FONT_WEIGHT,
  themeConfig,
} from "@/assets/constants";
import {
  Box,
  Button,
  Card,
  Divider,
  Grid,
  TextField,
  Typography,
} from "@mui/material";
import { FormikProvider, useFormik } from "formik";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";

import { Invoice } from "@/assets/types";
import BackButton, {
  primaryButtonSx,
  secondaryButtonSx,
} from "@/component/common/BackButton";
import FormSection from "@/component/common/FormSection";
import { invoiceSchema } from "../common/FormSection/validations";
import { fieldSx } from "@/component/common/FormSection/FormStyles";

interface Props {
  invoice: Invoice;
}

export default function EditInvoiceForm({ invoice }: Props) {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const { colors, borderRadius } = themeConfig;

  const formik = useFormik({
    initialValues: {
      invoiceId: invoice.invoiceId || "",
      invoiceNo: invoice.invoiceNo || "",
      orderNo: invoice.orderNo || "",
      customerName: invoice.customerName || "",
      email: invoice.email || "",
      phone: invoice.phone || "",
      billingAddress: invoice.billingAddress || "",
      shippingAddress: invoice.shippingAddress || "",
      invoiceDate: invoice.invoiceDate || "",
      dueDate: invoice.dueDate || "",
      invoiceStatus: invoice.invoiceStatus || "Pending",
      paymentStatus: invoice.paymentStatus || "Pending",
      productName: invoice.productName || "",
      productType: invoice.productType || "",
      category: invoice.category || "",
      brand: invoice.brand || "",
      brandGroup: invoice.brandGroup || "",
      material: invoice.material || "",
      quantity: invoice.quantity || 1,
      unitPrice: invoice.unitPrice || 0,
      tax: invoice.tax || 18,
      discount: invoice.discount || 0,
      lineTotal: invoice.lineTotal || 0,
      subtotal: invoice.subtotal || 0,
      taxAmount: invoice.taxAmount || 0,
      discountAmount: invoice.discountAmount || 0,
      shippingCharge: invoice.shippingCharge || 0,
      grandTotal: invoice.grandTotal || 0,
      paidAmount: invoice.paidAmount || 0,
      balanceDue: invoice.balanceDue || 0,
      paymentMethod: invoice.paymentMethod || "UPI",
      transactionId: invoice.transactionId || "",
      notes: invoice.notes || "",
      createdOn: invoice.createdOn || "",
      updatedDate: new Date().toISOString().split("T")[0],
      createdBy: invoice.createdBy || "Admin",
    },
    enableReinitialize: true,
    validationSchema: invoiceSchema,
    onSubmit: (values) => {
      console.log("Updated Invoice Data:", values);
      toast.success("Updated successfully!");
      router.push("/invoices");
    },
  });

  const grandTotal =
    Number(formik.values.subtotal) +
    Number(formik.values.taxAmount) +
    Number(formik.values.shippingCharge) -
    Number(formik.values.discountAmount);

  const textField = (
    label: string,
    name: string,
    type: string = "text",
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

  const multilineField = (label: string, name: string) => (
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
        sx={fieldSx}
        slotProps={{
          inputLabel: {
            shrink: true,
          },
        }}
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
          invoiceId: true,
          invoiceNo: true,
          orderNo: true,
          invoiceDate: true,
          dueDate: true,
        },
        true
      );

      const hasError =
        (errors as Record<string, string>).invoiceId ||
        (errors as Record<string, string>).invoiceNo ||
        (errors as Record<string, string>).orderNo ||
        (errors as Record<string, string>).invoiceDate ||
        (errors as Record<string, string>).dueDate;

      if (!hasError) setStep(2);
      return;
    }

    if (step === 2) {
      formik.setTouched(
        {
          customerName: true,
          email: true,
          phone: true,
          billingAddress: true,
          shippingAddress: true,
        },
        true
      );

      const hasError =
        (errors as Record<string, string>).customerName ||
        (errors as Record<string, string>).email ||
        (errors as Record<string, string>).phone ||
        (errors as Record<string, string>).billingAddress ||
        (errors as Record<string, string>).shippingAddress;

      if (!hasError) setStep(3);
      return;
    }

    if (step === 3) {
      formik.setTouched(
        {
          productName: true,
          productType: true,
          category: true,
          brand: true,
          brandGroup: true,
          material: true,
          quantity: true,
          unitPrice: true,
          tax: true,
          discount: true,
        },
        true
      );

      const hasError =
        (errors as Record<string, string>).productName ||
        (errors as Record<string, string>).productType ||
        (errors as Record<string, string>).category ||
        (errors as Record<string, string>).brand ||
        (errors as Record<string, string>).brandGroup ||
        (errors as Record<string, string>).material ||
        (errors as Record<string, string>).quantity ||
        (errors as Record<string, string>).unitPrice ||
        (errors as Record<string, string>).tax ||
        (errors as Record<string, string>).discount;

      if (!hasError) setStep(4);
      return;
    }

    if (step === 4) {
      formik.setTouched(
        {
          lineTotal: true,
          subtotal: true,
          taxAmount: true,
          discountAmount: true,
          shippingCharge: true,
          paidAmount: true,
          balanceDue: true,
        },
        true
      );

      const hasError =
        (errors as Record<string, string>).lineTotal ||
        (errors as Record<string, string>).subtotal ||
        (errors as Record<string, string>).taxAmount ||
        (errors as Record<string, string>).discountAmount ||
        (errors as Record<string, string>).shippingCharge ||
        (errors as Record<string, string>).paidAmount ||
        (errors as Record<string, string>).balanceDue;

      if (!hasError) setStep(5);
      return;
    }

    if (step === 5) {
      formik.setTouched(
        {
          invoiceStatus: true,
          paymentStatus: true,
          paymentMethod: true,
          transactionId: true,
          notes: true,
        },
        true
      );

      const hasError =
        (errors as Record<string, string>).invoiceStatus ||
        (errors as Record<string, string>).paymentStatus ||
        (errors as Record<string, string>).paymentMethod ||
        (errors as Record<string, string>).transactionId ||
        (errors as Record<string, string>).notes;

      if (!hasError) setStep(6);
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
      <BackButton href="/invoices" />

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
          Edit Invoice
        </Typography>

        <Typography
          sx={{
            color: colors.textSecondary,
            mb: 4,
            fontSize: FONT_SIZE.BODY,
            fontFamily: FONT_FAMILY.BODY,
          }}
        >
          Step {step} of 6 - Update invoice details, customer information,
          product details, payment, and invoice summary.
        </Typography>

        <FormikProvider value={formik}>
          <form onSubmit={formik.handleSubmit}>
            <Grid container spacing={1}>
              {step === 1 && (
                <FormSection
                  title="1. Invoice Details"
                  description="Update invoice number, order number, invoice date, and due date."
                >
                  {textField("Invoice ID *", "invoiceId")}
                  {textField("Invoice No *", "invoiceNo")}
                  {textField("Order No *", "orderNo")}
                  {textField("Invoice Date *", "invoiceDate", "date")}
                  {textField("Due Date *", "dueDate", "date")}
                </FormSection>
              )}

              {step === 2 && (
                <FormSection
                  title="2. Customer Details"
                  description="Update customer name, email, phone, billing address, and shipping address."
                >
                  {textField("Customer Name *", "customerName")}
                  {textField("Email *", "email", "email")}
                  {textField("Phone *", "phone")}
                  {multilineField("Billing Address *", "billingAddress")}
                  {multilineField("Shipping Address *", "shippingAddress")}
                </FormSection>
              )}

              {step === 3 && (
                <FormSection
                  title="3. Product Details"
                  description="Update product, category, brand, material, quantity, and price details."
                >
                  {textField("Product Name *", "productName")}
                  {textField("Product Type *", "productType")}
                  {textField("Category *", "category")}
                  {textField("Brand *", "brand")}
                  {textField("Brand Group *", "brandGroup")}
                  {textField("Material *", "material")}
                  {textField("Quantity *", "quantity", "number")}
                  {textField("Unit Price *", "unitPrice", "number")}
                  {textField("Tax % *", "tax", "number")}
                  {textField("Discount *", "discount", "number")}
                </FormSection>
              )}

              {step === 4 && (
                <FormSection
                  title="4. Amount Details"
                  description="Update subtotal, tax, discount, shipping, paid amount, and balance due."
                >
                  {textField("Line Total *", "lineTotal", "number")}
                  {textField("Subtotal *", "subtotal", "number")}
                  {textField("Tax Amount *", "taxAmount", "number")}
                  {textField("Discount Amount *", "discountAmount", "number")}
                  {textField("Shipping Charge *", "shippingCharge", "number")}
                  {textField("Paid Amount *", "paidAmount", "number")}
                  {textField("Balance Due *", "balanceDue", "number")}
                </FormSection>
              )}

              {step === 5 && (
                <FormSection
                  title="5. Payment Details"
                  description="Update invoice status, payment status, payment method, and transaction ID."
                >
                  {textField("Invoice Status *", "invoiceStatus")}
                  {textField("Payment Status *", "paymentStatus")}
                  {textField("Payment Method *", "paymentMethod")}
                  {textField("Transaction ID *", "transactionId")}
                  {multilineField("Notes *", "notes")}
                </FormSection>
              )}

              {step === 6 && (
                <Grid size={{ xs: 12 }}>
                  <Box
                    sx={{
                      mt: 2,
                      p: 3,
                      borderRadius: borderRadius.medium,
                      background: colors.bgLight,
                      border: `1px solid ${colors.border}`,
                    }}
                  >
                    <Typography
                      sx={{
                        fontWeight: FONT_WEIGHT.BOLD,
                        fontSize: "20px",
                        fontFamily: FONT_FAMILY.HEADING,
                        color: colors.textMain,
                        mb: 2,
                      }}
                    >
                      Invoice Summary
                    </Typography>

                    <Divider sx={{ mb: 2 }} />

                    <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                      <Typography>Subtotal</Typography>
                      <Typography sx={{ fontWeight: FONT_WEIGHT.SEMI_BOLD }}>
                        ₹{Number(formik.values.subtotal).toLocaleString()}
                      </Typography>
                    </Box>

                    <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                      <Typography>Tax Amount</Typography>
                      <Typography sx={{ fontWeight: FONT_WEIGHT.SEMI_BOLD }}>
                        ₹{Number(formik.values.taxAmount).toLocaleString()}
                      </Typography>
                    </Box>

                    <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                      <Typography>Shipping</Typography>
                      <Typography sx={{ fontWeight: FONT_WEIGHT.SEMI_BOLD }}>
                        ₹{Number(formik.values.shippingCharge).toLocaleString()}
                      </Typography>
                    </Box>

                    <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
                      <Typography>Discount</Typography>
                      <Typography sx={{ fontWeight: FONT_WEIGHT.SEMI_BOLD }}>
                        -₹{Number(formik.values.discountAmount).toLocaleString()}
                      </Typography>
                    </Box>

                    <Divider sx={{ mb: 2 }} />

                    <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                      <Typography
                        sx={{
                          fontWeight: FONT_WEIGHT.BOLD,
                          fontSize: "18px",
                          color: colors.textMain,
                        }}
                      >
                        Grand Total
                      </Typography>

                      <Typography
                        sx={{
                          fontWeight: FONT_WEIGHT.BOLD,
                          fontSize: "20px",
                          color: colors.primary,
                        }}
                      >
                        ₹{grandTotal.toLocaleString()}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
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
                    mt: 3,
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
                        onClick={() => router.push("/invoices")}
                        sx={secondaryButtonSx}
                      >
                        Cancel
                      </Button>

                      <Button
                        type="submit"
                        variant="contained"
                        sx={primaryButtonSx}
                      >
                        Update Invoice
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