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
  Grid,
  TextField,
  Typography,
} from "@mui/material";

import { FormikProvider, useFormik } from "formik";
import { useRouter } from "next/navigation";
import { useState } from "react";
import * as yup from "yup";

import FormSection from "@/component/common/FormSection";
import BackButton from "../common/BackButton";

interface Props {
  order: {
    id: string;
    orderNo: string;
    customerName: string;
    email: string;
    phone: string;
    salesPerson: string;
    orderSource: string;
    productType: string;
    category: string;
    brand: string;
    brandGroup: string;
    material: string;
    rimShape: string;
    productName: string;
    productSku: string;
    productVariant: string;
    quantity: number;
    productPrice: number;
    status: string;
    paymentStatus: string;
    deliveryStatus: string;
    orderDate: string;
    subtotal: number;
    discount: number;
    tax: number;
    shippingCharge: number;
    totalAmount: number;
    paymentMethod: string;
    transactionId: string;
    paidAmount: number;
    paymentDue: number;
    shippingPartner: string;
    trackingNo: string;
    estimatedDeliveryDate: string;
    shippingAddress: string;
    billingAddress: string;
    notes: string;
  };
}

const validationSchema = yup.object({
  orderNo: yup.string().required("Order no is required"),
  customerName: yup.string().required("Customer name is required"),
  email: yup.string().email("Enter valid email").required("Email is required"),
  phone: yup.string().required("Phone is required"),
  productType: yup.string().required("Product type is required"),
  category: yup.string().required("Category is required"),
  brand: yup.string().required("Brand is required"),
  brandGroup: yup.string().required("Brand group is required"),
  material: yup.string().required("Material is required"),
  rimShape: yup.string().required("Rim shape is required"),
  productName: yup.string().required("Product name is required"),
  productSku: yup.string().required("Product SKU is required"),
  quantity: yup.number().min(1).required("Quantity is required"),
  productPrice: yup.number().min(0).required("Product price is required"),
  status: yup.string().required("Status is required"),
  paymentStatus: yup.string().required("Payment status is required"),
  deliveryStatus: yup.string().required("Delivery status is required"),
});

export default function EditOrderForm({ order }: Props) {
  const router = useRouter();
  const [step, setStep] = useState(1);

  const { colors, borderRadius } = themeConfig;

  const formik = useFormik({
    initialValues: {
      orderNo: order.orderNo || "",
      customerName: order.customerName || "",
      email: order.email || "",
      phone: order.phone || "",
      salesPerson: order.salesPerson || "",
      orderSource: order.orderSource || "",
      productType: order.productType || "",
      category: order.category || "",
      brand: order.brand || "",
      brandGroup: order.brandGroup || "",
      material: order.material || "",
      rimShape: order.rimShape || "",
      productName: order.productName || "",
      productSku: order.productSku || "",
      productVariant: order.productVariant || "",
      quantity: order.quantity || 1,
      productPrice: order.productPrice || 0,
      status: order.status || "Pending",
      paymentStatus: order.paymentStatus || "Pending",
      deliveryStatus: order.deliveryStatus || "Processing",
      orderDate: order.orderDate || "",
      subtotal: order.subtotal || 0,
      discount: order.discount || 0,
      tax: order.tax || 0,
      shippingCharge: order.shippingCharge || 0,
      totalAmount: order.totalAmount || 0,
      paymentMethod: order.paymentMethod || "UPI",
      transactionId: order.transactionId || "",
      paidAmount: order.paidAmount || 0,
      paymentDue: order.paymentDue || 0,
      shippingPartner: order.shippingPartner || "",
      trackingNo: order.trackingNo || "",
      estimatedDeliveryDate: order.estimatedDeliveryDate || "",
      shippingAddress: order.shippingAddress || "",
      billingAddress: order.billingAddress || "",
      notes: order.notes || "",
    },
    enableReinitialize: true,
    validationSchema,
    onSubmit: (values) => {
      console.log("Updated Order:", values);
      router.push("/orders");
    },
  });

  const buttonBaseSx = {
    height: 52,
    borderRadius: borderRadius.medium,
    px: 4,
    fontWeight: FONT_WEIGHT.BOLD,
    fontFamily: FONT_FAMILY.BUTTON,
    fontSize: FONT_SIZE.BUTTON,
    textTransform: "none",
  };

  const primaryButtonSx = {
    ...buttonBaseSx,
    background: colors.primary,
    color: colors.white,
    border: `1px solid ${colors.primary}`,
    boxShadow: "none",

    "&:hover": {
      background: colors.primaryDark,
      border: `1px solid ${colors.primaryDark}`,
      color: colors.white,
      boxShadow: "none",
    },

    "&.Mui-disabled": {
      background: colors.primary,
      color: colors.white,
      opacity: 0.5,
    },
  };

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
        value={(formik.values as any)[name]}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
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
          Edit Order
        </Typography>

        <Typography
          sx={{
            color: colors.textSecondary,
            mb: 4,
            fontSize: FONT_SIZE.BODY,
            fontFamily: FONT_FAMILY.BODY,
          }}
        >
          Step {step} of 6 - Update order details linked with brand, category,
          material, rim shape, and customer information.
        </Typography>

        <FormikProvider value={formik}>
          <form onSubmit={formik.handleSubmit}>
            <Grid container spacing={1}>
              {step === 1 && (
                <FormSection
                  title="1. Customer Information"
                  description="Update order number, customer contact details, sales person, and order source."
                >
                  {textField("Order No *", "orderNo")}
                  {textField("Customer Name *", "customerName")}
                  {textField("Email *", "email", "email")}
                  {textField("Phone *", "phone")}
                  {textField("Sales Person", "salesPerson")}
                  {textField("Order Source", "orderSource")}
                  {textField("Order Date", "orderDate", "date")}
                </FormSection>
              )}

              {step === 2 && (
                <FormSection
                  title="2. Product Information"
                  description="Update product type, category, brand, material, SKU, and variant details."
                >
                  {textField("Product Type *", "productType")}
                  {textField("Category *", "category")}
                  {textField("Brand *", "brand")}
                  {textField("Brand Group *", "brandGroup")}
                  {textField("Material *", "material")}
                  {textField("Rim Shape *", "rimShape")}
                  {textField("Product Name *", "productName")}
                  {textField("Product SKU *", "productSku")}
                  {textField("Product Variant", "productVariant")}
                </FormSection>
              )}

              {step === 3 && (
                <FormSection
                  title="3. Pricing Information"
                  description="Update quantity, product price, discount, tax, shipping, and total amount."
                >
                  {textField("Quantity *", "quantity", "number", 4)}
                  {textField("Product Price *", "productPrice", "number", 4)}
                  {textField("Subtotal", "subtotal", "number", 4)}
                  {textField("Discount", "discount", "number", 4)}
                  {textField("Tax", "tax", "number", 4)}
                  {textField("Shipping Charge", "shippingCharge", "number", 4)}
                  {textField("Total Amount", "totalAmount", "number", 4)}
                </FormSection>
              )}

              {step === 4 && (
                <FormSection
                  title="4. Payment Information"
                  description="Update payment status, method, transaction ID, paid amount, and payment due."
                >
                  {textField("Payment Status *", "paymentStatus")}
                  {textField("Payment Method", "paymentMethod")}
                  {textField("Transaction ID", "transactionId")}
                  {textField("Paid Amount", "paidAmount", "number")}
                  {textField("Payment Due", "paymentDue", "number")}
                </FormSection>
              )}

              {step === 5 && (
                <FormSection
                  title="5. Order Status"
                  description="Update current order and delivery status."
                >
                  {textField("Status *", "status")}
                  {textField("Delivery Status *", "deliveryStatus")}
                </FormSection>
              )}

              {step === 6 && (
                <FormSection
                  title="6. Shipping Details"
                  description="Update shipping partner, tracking number, delivery date, and addresses."
                >
                  {textField("Shipping Partner", "shippingPartner")}
                  {textField("Tracking No", "trackingNo")}
                  {textField(
                    "Estimated Delivery Date",
                    "estimatedDeliveryDate",
                    "date"
                  )}

                  <Grid size={{ xs: 12 }}>
                    <TextField
                      fullWidth
                      multiline
                      minRows={3}
                      label="Shipping Address"
                      name="shippingAddress"
                      value={formik.values.shippingAddress}
                      onChange={formik.handleChange}
                    />
                  </Grid>

                  <Grid size={{ xs: 12 }}>
                    <TextField
                      fullWidth
                      multiline
                      minRows={3}
                      label="Billing Address"
                      name="billingAddress"
                      value={formik.values.billingAddress}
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
                    type="button"
                    variant="outlined"
                    disabled={step === 1}
                    onClick={() => setStep((prev) => prev - 1)}
                    sx={primaryButtonSx}
                  >
                    Back
                  </Button>

                  {step < 6 ? (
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
                        onClick={() => router.push("/orders")}
                        sx={primaryButtonSx}
                      >
                        Cancel
                      </Button>

                      <Button
                        type="submit"
                        variant="contained"
                        sx={primaryButtonSx}
                      >
                        Update Order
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