"use client";

import {
  FONT_FAMILY,
  FONT_SIZE,
  FONT_WEIGHT,
  themeConfig,
} from "@/assets/constants";
import FormSection from "@/component/common/FormSection";
import BackButton, {
  primaryButtonSx,
  secondaryButtonSx,
} from "@/component/common/BackButton";
import {
  Box,
  Button,
  Card,
  Grid,
  TextField,
  Typography,
} from "@mui/material";
import { FormikProvider, useFormik } from "formik";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";
import { orderSchema } from "../common/FormSection/validations";
import { fieldSx } from "@/component/common/FormSection/FormStyles";
export default function AddOrderForm() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const { colors, borderRadius } = themeConfig;

  const formik = useFormik({
    initialValues: {
      orderNo: "",
      customerName: "",
      email: "",
      phone: "",
      salesPerson: "",
      orderSource: "",
      productType: "",
      category: "",
      brand: "",
      brandGroup: "",
      material: "",
      rimShape: "",
      productName: "",
      productSku: "",
      productVariant: "",
      quantity: 1,
      productPrice: 0,
      status: "Pending",
      paymentStatus: "Pending",
      deliveryStatus: "Processing",
      orderDate: new Date().toISOString().split("T")[0],
      subtotal: 0,
      discount: 0,
      tax: 0,
      shippingCharge: 0,
      totalAmount: 0,
      paymentMethod: "UPI",
      transactionId: "",
      paidAmount: 0,
      paymentDue: 0,
      shippingPartner: "",
      trackingNo: "",
      estimatedDeliveryDate: "",
      shippingAddress: "",
      billingAddress: "",
      notes: "",
    },
    validationSchema: orderSchema,
    onSubmit: (values) => {
      console.log("Order Data:", values);
      toast.success("Saved successfully!");
      router.push("/orders");
    },
  });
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
          (formik.touched as unknown as Record<string, boolean>)[name] &&
            (formik.errors as unknown as Record<string, string>)[name]
        )}
        helperText={
          (formik.touched as unknown as Record<string, boolean>)[name]
            ? (formik.errors as unknown as Record<string, string>)[name]
            : ""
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
          (formik.touched as unknown as Record<string, boolean>)[name] &&
            (formik.errors as unknown as Record<string, string>)[name]
        )}
        helperText={
          (formik.touched as unknown as Record<string, boolean>)[name]
            ? (formik.errors as unknown as Record<string, string>)[name]
            : ""
        }
      />
    </Grid>
  );

  const handleNext = async () => {
    const errors = await formik.validateForm();

    if (step === 1) {
      formik.setTouched(
        {
          orderNo: true,
          customerName: true,
          email: true,
          phone: true,
          salesPerson: true,
          orderSource: true,
          orderDate: true,
        },
        true
      );

      const hasError =
        (errors as Record<string, string>).orderNo ||
        (errors as Record<string, string>).customerName ||
        (errors as Record<string, string>).email ||
        (errors as Record<string, string>).phone ||
        (errors as Record<string, string>).salesPerson ||
        (errors as Record<string, string>).orderSource ||
        (errors as Record<string, string>).orderDate;

      if (!hasError) setStep(2);
      return;
    }

    if (step === 2) {
      formik.setTouched(
        {
          productType: true,
          category: true,
          brand: true,
          brandGroup: true,
          material: true,
          rimShape: true,
          productName: true,
          productSku: true,
          productVariant: true,
        },
        true
      );

      const hasError =
        (errors as Record<string, string>).productType ||
        (errors as Record<string, string>).category ||
        (errors as Record<string, string>).brand ||
        (errors as Record<string, string>).brandGroup ||
        (errors as Record<string, string>).material ||
        (errors as Record<string, string>).rimShape ||
        (errors as Record<string, string>).productName ||
        (errors as Record<string, string>).productSku ||
        (errors as Record<string, string>).productVariant;

      if (!hasError) setStep(3);
      return;
    }

    if (step === 3) {
      formik.setTouched(
        {
          quantity: true,
          productPrice: true,
          subtotal: true,
          discount: true,
          tax: true,
          shippingCharge: true,
          totalAmount: true,
        },
        true
      );

      const hasError =
        (errors as Record<string, string>).quantity ||
        (errors as Record<string, string>).productPrice ||
        (errors as Record<string, string>).subtotal ||
        (errors as Record<string, string>).discount ||
        (errors as Record<string, string>).tax ||
        (errors as Record<string, string>).shippingCharge ||
        (errors as Record<string, string>).totalAmount;

      if (!hasError) setStep(4);
      return;
    }

    if (step === 4) {
      formik.setTouched(
        {
          paymentStatus: true,
          paymentMethod: true,
          transactionId: true,
          paidAmount: true,
          paymentDue: true,
        },
        true
      );

      const hasError =
        (errors as Record<string, string>).paymentStatus ||
        (errors as Record<string, string>).paymentMethod ||
        (errors as Record<string, string>).transactionId ||
        (errors as Record<string, string>).paidAmount ||
        (errors as Record<string, string>).paymentDue;

      if (!hasError) setStep(5);
      return;
    }

    if (step === 5) {
      formik.setTouched(
        {
          status: true,
          deliveryStatus: true,
        },
        true
      );

      const hasError =
        (errors as Record<string, string>).status ||
        (errors as Record<string, string>).deliveryStatus;

      if (!hasError) setStep(6);
      return;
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
      <BackButton href="/orders" />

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
          Add Order
        </Typography>

        <Typography
          sx={{
            color: colors.textSecondary,
            mb: 4,
            fontSize: FONT_SIZE.BODY,
            fontFamily: FONT_FAMILY.BODY,
          }}
        >
          Step {step} of 6 - Add order details linked with brand, category,
          material, rim shape, and customer information.
        </Typography>

        <FormikProvider value={formik}>
          <form onSubmit={formik.handleSubmit}>
            <Grid container spacing={1}>
              {step === 1 && (
                <FormSection
                  title="1. Customer Information"
                  description="Add order number, customer contact details, sales person, and order source."
                >
                  {textField("Order No *", "orderNo")}
                  {textField("Customer Name *", "customerName")}
                  {textField("Email *", "email", "email")}
                  {textField("Phone *", "phone")}
                  {textField("Sales Person *", "salesPerson")}
                  {textField("Order Source *", "orderSource")}
                  {textField("Order Date *", "orderDate", "date")}
                </FormSection>
              )}

              {step === 2 && (
                <FormSection
                  title="2. Product Information"
                  description="Add product type, category, brand, material, SKU, and variant details."
                >
                  {textField("Product Type *", "productType")}
                  {textField("Category *", "category")}
                  {textField("Brand *", "brand")}
                  {textField("Brand Group *", "brandGroup")}
                  {textField("Material *", "material")}
                  {textField("Rim Shape *", "rimShape")}
                  {textField("Product Name *", "productName")}
                  {textField("Product SKU *", "productSku")}
                  {textField("Product Variant *", "productVariant")}
                </FormSection>
              )}

              {step === 3 && (
                <FormSection
                  title="3. Pricing Information"
                  description="Add quantity, product price, discount, tax, shipping, and total amount."
                >
                  {textField("Quantity *", "quantity", "number", 4)}
                  {textField("Product Price *", "productPrice", "number", 4)}
                  {textField("Subtotal *", "subtotal", "number", 4)}
                  {textField("Discount *", "discount", "number", 4)}
                  {textField("Tax *", "tax", "number", 4)}
                  {textField("Shipping Charge *", "shippingCharge", "number", 4)}
                  {textField("Total Amount *", "totalAmount", "number", 4)}
                </FormSection>
              )}

              {step === 4 && (
                <FormSection
                  title="4. Payment Information"
                  description="Add payment method, transaction ID, paid amount, and payment due."
                >
                  {textField("Payment Status *", "paymentStatus")}
                  {textField("Payment Method *", "paymentMethod")}
                  {textField("Transaction ID *", "transactionId")}
                  {textField("Paid Amount *", "paidAmount", "number")}
                  {textField("Payment Due *", "paymentDue", "number")}
                </FormSection>
              )}

              {step === 5 && (
                <FormSection
                  title="5. Order Status"
                  description="Add current order, payment, and delivery status."
                >
                  {textField("Status *", "status")}
                  {textField("Delivery Status *", "deliveryStatus")}
                </FormSection>
              )}

              {step === 6 && (
                <FormSection
                  title="6. Shipping Details"
                  description="Add shipping partner, tracking number, delivery date, and addresses."
                >
                  {textField("Shipping Partner *", "shippingPartner")}
                  {textField("Tracking No *", "trackingNo")}
                  {textField(
                    "Estimated Delivery Date *",
                    "estimatedDeliveryDate",
                    "date"
                  )}

                  {multilineField("Shipping Address *", "shippingAddress")}
                  {multilineField("Billing Address *", "billingAddress")}
                  {multilineField("Notes *", "notes")}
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
                        onClick={() => router.push("/orders")}
                        sx={secondaryButtonSx}
                      >
                        Cancel
                      </Button>

                      <Button
                        type="submit"
                        variant="contained"
                        sx={primaryButtonSx}
                      >
                        Save Order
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