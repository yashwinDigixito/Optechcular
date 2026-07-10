"use client";

import {
  FONT_FAMILY,
  FONT_SIZE,
  FONT_WEIGHT,
  themeConfig,
} from "@/assets/constants";

import DeleteIcon from "@mui/icons-material/Delete";
import RefreshIcon from "@mui/icons-material/Refresh";
import { AutoFixHighOutlined } from "@mui/icons-material";

import {
  Box,
  Button,
  Card,
  FormControlLabel,
  Grid,
  IconButton,
  InputAdornment,
  MenuItem,
  Radio,
  RadioGroup,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";

import { FormikProvider, getIn, useFormik } from "formik";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "react-toastify";
import { fieldSx } from "@/component/common/FormSection/FormStyles";

import FormSection from "@/component/common/FormSection";
import BackButton, {
  primaryButtonSx,
  secondaryButtonSx,
} from "../common/BackButton";
import { GRNSchema } from "../common/FormSection/validations";

const emptyItem = {
  barcode: "",
  productName: "",
  productSku: "",
  category: "",
  brand: "",
  modelNo: "",
  size: "",
  so: "",
  polarised: "No",
  photochromatic: "No",
  clipNo: "",
  mrp: 0,
  buyingPrice: 0,
  grnQty: 1,
  receivedQty: 1,
  acceptedQty: 1,
  rejectedQty: 0,
  batchNo: "",
  manufactureDate: "",
  expiryDate: "",
  taxPercentage: 18,
  discount: 0,
  totalAmount: 0,
};

export default function AddGRNForm() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const { colors, borderRadius } = themeConfig;

  const generateEANBarcode = () => {
    let result = "890";

    for (let i = 0; i < 9; i++) {
      result += Math.floor(Math.random() * 10);
    }

    let sum = 0;

    for (let i = 0; i < result.length; i++) {
      sum += parseInt(result[i]) * (i % 2 === 0 ? 1 : 3);
    }

    const checkDigit = (10 - (sum % 10)) % 10;

    return result + checkDigit;
  };

  const formik = useFormik({
    initialValues: {
      grnId: "",
      vendorName: "",
      mobileNumber: "",
      address: "",
      gstNumber: "",

      documentNo: "",
      documentDate: "",
      billingMethod: "Invoice",
      againstPurchaseOrder: "No",
      purchaseOrderNo: "",

      productType: "Frame/Sunglass",
      entryType: "Combined Entry",
      barcode: "",

      status: "Pending",
      remarks: "",
      notes: "",
      createdOn: new Date().toISOString().split("T")[0],
      updatedDate: "",
      createdBy: "Admin",

      grnItems: [emptyItem],
    },
    validationSchema: GRNSchema,
    onSubmit: (values) => {
      console.log("GRN Data:", values);
      toast.success("Saved successfully!");
      router.push("/grn");
    },
  });

  const handleNext = async () => {
  const errors = await formik.validateForm();

  if (step === 1) {
    formik.setTouched(
      {
        grnId: true,
        vendorName: true,
        mobileNumber: true,
        address: true,
        gstNumber: true,
      },
      true
    );

    if (
      !errors.grnId &&
      !errors.vendorName &&
      !errors.mobileNumber &&
      !errors.address &&
      !errors.gstNumber
    ) {
      setStep(2);
    }

    return;
  }

  if (step === 2) {
    formik.setTouched(
      {
        documentNo: true,
        documentDate: true,
        billingMethod: true,
        againstPurchaseOrder: true,
        purchaseOrderNo: true,
      },
      true
    );

    if (
      !errors.documentNo &&
      !errors.documentDate &&
      !errors.billingMethod &&
      !errors.againstPurchaseOrder &&
      !errors.purchaseOrderNo
    ) {
      setStep(3);
    }

    return;
  }

  if (step === 3) {
    formik.setTouched(
      {
        productType: true,
        entryType: true,
        barcode: true,
      },
      true
    );

    if (!errors.productType && !errors.entryType && !errors.barcode) {
      setStep(4);
    }

    return;
  }

  if (step === 4) {
    formik.setTouched(
      {
        grnItems: formik.values.grnItems.map(() => ({
          barcode: true,
          productName: true,
          productSku: true,
          category: true,
          brand: true,
          modelNo: true,
          size: true,
          so: true,
          mrp: true,
          buyingPrice: true,
          grnQty: true,
          receivedQty: true,
          acceptedQty: true,
          rejectedQty: true,
          taxPercentage: true,
          discount: true,
        })),
      },
      true
    );

    const hasStep4Error = formik.values.grnItems.some((_, index) => {
      const itemError = (errors as unknown as Record<string, Record<string, string>[]>).grnItems?.[index];

      return (
        itemError?.barcode ||
        itemError?.productName ||
        itemError?.productSku ||
        itemError?.category ||
        itemError?.brand ||
        itemError?.modelNo ||
        itemError?.size ||
        itemError?.so ||
        itemError?.mrp ||
        itemError?.buyingPrice ||
        itemError?.grnQty ||
        itemError?.receivedQty ||
        itemError?.acceptedQty ||
        itemError?.rejectedQty ||
        itemError?.taxPercentage ||
        itemError?.discount
      );
    });

    if (!hasStep4Error) {
      setStep(5);
    }

    return;
  }

  if (step === 5) {
    formik.setTouched(
      {
        grnItems: formik.values.grnItems.map(() => ({
          batchNo: true,
          manufactureDate: true,
          expiryDate: true,
          polarised: true,
          photochromatic: true,
          clipNo: true,
        })),
      },
      true
    );

    const hasStep5Error = formik.values.grnItems.some((_, index) => {
      const itemError = (errors as unknown as Record<string, Record<string, string>[]>).grnItems?.[index];

      return (
        itemError?.batchNo ||
        itemError?.manufactureDate ||
        itemError?.expiryDate ||
        itemError?.polarised ||
        itemError?.photochromatic ||
        itemError?.clipNo
      );
    });

    if (!hasStep5Error) {
      setStep(6);
    }

    return;
  }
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
        error={
          (formik.touched as unknown as Record<string, boolean>)[name] &&
          Boolean((formik.errors as unknown as Record<string, string>)[name])
        }
        helperText={
          (formik.touched as unknown as Record<string, boolean>)[name] && (formik.errors as unknown as Record<string, string>)[name]
        }
      />
    </Grid>
  );

  const updateItem = (index: number, field: string, value: any) => {
    const updatedItems = [...formik.values.grnItems];

    updatedItems[index] = {
      ...updatedItems[index],
      [field]: value,
    };

    const qty = Number(updatedItems[index].grnQty || 0);
    const price = Number(updatedItems[index].buyingPrice || 0);
    const tax = Number(updatedItems[index].taxPercentage || 0);
    const discount = Number(updatedItems[index].discount || 0);

    updatedItems[index].totalAmount =
      qty * price + (qty * price * tax) / 100 - discount;

    formik.setFieldValue("grnItems", updatedItems);
  };

  const addItem = () => {
    formik.setFieldValue("grnItems", [
      ...formik.values.grnItems,
      { ...emptyItem },
    ]);
  };

  const removeItem = (index: number) => {
    formik.setFieldValue(
      "grnItems",
      formik.values.grnItems.filter((_, i) => i !== index)
    );
  };

  const handleRefresh = (): void => {
    window.location.reload();
  };

  const itemError = (index: number, field: string) =>
    Boolean(
      getIn(formik.touched, `grnItems.${index}.${field}`) &&
        getIn(formik.errors, `grnItems.${index}.${field}`)
    );

  const itemHelper = (index: number, field: string) =>
    getIn(formik.touched, `grnItems.${index}.${field}`) &&
    getIn(formik.errors, `grnItems.${index}.${field}`);

  return (
    <Box
      sx={{
        px: 3,
        background: colors.bgLight,
        minHeight: "100vh",
      }}
    >
      <BackButton href="/grn" />

      <Card
        sx={{
          p: 4,
          borderRadius: borderRadius.large,
          border: `1px solid ${colors.border}`,
          boxShadow: "none",
          background: colors.white,
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 1,
            gap: 2,
          }}
        >
          <Typography
            sx={{
              fontSize: FONT_SIZE.PAGE_HEADING,
              fontWeight: FONT_WEIGHT.BOLD,
              fontFamily: FONT_FAMILY.HEADING,
              color: colors.textMain,
            }}
          >
            Add Product
          </Typography>

          <Button
            type="button"
            onClick={handleRefresh}
            variant="contained"
            startIcon={<RefreshIcon />}
            sx={primaryButtonSx}
          >
            Refresh
          </Button>
        </Box>

        <Typography
          sx={{
            color: colors.textSecondary,
            mb: 4,
            fontSize: FONT_SIZE.BODY,
            fontFamily: FONT_FAMILY.BODY,
          }}
        >
          Step {step} of 6 - Create goods received note.
        </Typography>

        <FormikProvider value={formik}>
          <form onSubmit={formik.handleSubmit}>
            <Grid container spacing={1}>
              {step === 1 && (
                <FormSection
                  title="1. Vendor Details"
                  description="Select vendor and verify contact, address, and GST details."
                >
                  {textField("GRN ID *", "grnId")}
                  {textField("Vendor Name *", "vendorName")}
                  {textField("Mobile Number *", "mobileNumber")}
                  {textField("GST Number *", "gstNumber")}

                  <Grid size={{ xs: 12 }}>
                    <TextField
                      fullWidth
                      multiline
                      minRows={2}
                      label="Address *"
                      name="address"
                      value={formik.values.address}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      sx={fieldSx}
                      error={
                        formik.touched.address &&
                        Boolean(formik.errors.address)
                      }
                      helperText={
                        formik.touched.address && formik.errors.address
                      }
                    />
                  </Grid>
                </FormSection>
              )}

              {step === 2 && (
                <FormSection
                  title="2. Document Details"
                  description="Add document number, date, billing method, and PO details."
                >
                  {textField("Document No *", "documentNo")}
                  {textField("Document Date *", "documentDate", "date")}

                  <Grid size={{ xs: 12, md: 6 }}>
                    <Typography
                      sx={{
                        fontWeight: FONT_WEIGHT.BOLD,
                        color: colors.textSecondary,
                        fontSize: "13px",
                        fontFamily: FONT_FAMILY.BODY,
                        mb: 1,
                      }}
                    >
                      Billing Method *
                    </Typography>

                    <RadioGroup
                      row
                      name="billingMethod"
                      value={formik.values.billingMethod}
                      onChange={formik.handleChange}
                    >
                      <FormControlLabel
                        value="Invoice"
                        control={<Radio />}
                        label="Invoice"
                      />
                      <FormControlLabel
                        value="DC"
                        control={<Radio />}
                        label="DC"
                      />
                    </RadioGroup>
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    <Typography
                      sx={{
                        fontWeight: FONT_WEIGHT.BOLD,
                        color: colors.textSecondary,
                        fontSize: "13px",
                        fontFamily: FONT_FAMILY.BODY,
                        mb: 1,
                      }}
                    >
                      Against Purchase Order *
                    </Typography>

                    <RadioGroup
                      row
                      name="againstPurchaseOrder"
                      value={formik.values.againstPurchaseOrder}
                      onChange={formik.handleChange}
                    >
                      <FormControlLabel
                        value="Yes"
                        control={<Radio />}
                        label="Yes"
                      />
                      <FormControlLabel
                        value="No"
                        control={<Radio />}
                        label="No"
                      />
                    </RadioGroup>
                  </Grid>

                  {formik.values.againstPurchaseOrder === "Yes" &&
                    textField("Purchase Order No *", "purchaseOrderNo")}
                </FormSection>
              )}

              {step === 3 && (
                <FormSection
                  title="3. Product Selection"
                  description="Select product type and GRN entry type."
                >
                  <Grid size={{ xs: 12 }}>
                    <Typography
                      sx={{
                        fontWeight: FONT_WEIGHT.BOLD,
                        color: colors.textSecondary,
                        fontSize: "13px",
                        fontFamily: FONT_FAMILY.BODY,
                        mb: 1,
                      }}
                    >
                      Product Type *
                    </Typography>

                    <RadioGroup
                      row
                      name="productType"
                      value={formik.values.productType}
                      onChange={formik.handleChange}
                    >
                      {[
                        "Optical Lens",
                        "Frame/Sunglass",
                        "Accessories",
                        "Contact Lens",
                        "Frame/Sunglass_Rx",
                        "Accompaniments",
                      ].map((item) => (
                        <FormControlLabel
                          key={item}
                          value={item}
                          control={<Radio />}
                          label={item}
                        />
                      ))}
                    </RadioGroup>
                  </Grid>

                  <Grid size={{ xs: 12 }}>
                    <Typography
                      sx={{
                        fontWeight: FONT_WEIGHT.BOLD,
                        color: colors.textSecondary,
                        fontSize: "13px",
                        fontFamily: FONT_FAMILY.BODY,
                        mb: 1,
                      }}
                    >
                      Entry Type *
                    </Typography>

                    <RadioGroup
                      row
                      name="entryType"
                      value={formik.values.entryType}
                      onChange={formik.handleChange}
                    >
                      {[
                        "Combined Entry",
                        "Separate Entry",
                        "Bulk Process",
                      ].map((item) => (
                        <FormControlLabel
                          key={item}
                          value={item}
                          control={<Radio />}
                          label={item}
                        />
                      ))}
                    </RadioGroup>
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      fullWidth
                      label="Barcode *"
                      name="barcode"
                      value={formik.values.barcode}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      placeholder="Enter or generate barcode"
                      sx={fieldSx}
                      error={
                        formik.touched.barcode &&
                        Boolean(formik.errors.barcode)
                      }
                      helperText={
                        formik.touched.barcode && formik.errors.barcode
                      }
                      slotProps={{
                        input: {
                          endAdornment: (
                            <InputAdornment position="end">
                              <Button
                                type="button"
                                variant="text"
                                onClick={() =>
                                  formik.setFieldValue(
                                    "barcode",
                                    generateEANBarcode()
                                  )
                                }
                                startIcon={<AutoFixHighOutlined />}
                                size="small"
                                sx={{
                                  textTransform: "none",
                                  fontWeight: FONT_WEIGHT.BOLD,
                                  fontFamily: FONT_FAMILY.BUTTON,
                                  minWidth: "auto",
                                  px: 1,
                                  color: colors.primary,
                                }}
                              >
                                Generate
                              </Button>
                            </InputAdornment>
                          ),
                        },
                      }}
                    />
                  </Grid>
                </FormSection>
              )}

              {step === 4 && (
                <FormSection
                  title="4. GRN Items"
                  description="Add item details, then click Add Item to add more editable rows."
                >
                  <Grid size={{ xs: 12 }}>
                    <Card
                      sx={{
                        mb: 3,
                        width: "100%",
                        borderRadius: borderRadius.medium,
                        border: `1px solid ${colors.border}`,
                        boxShadow: "none",
                        background: colors.bgLight,
                      }}
                    >
                      <Box
                        sx={{
                          p: 3,
                          display: "grid",
                          gridTemplateColumns: {
                            xs: "1fr",
                            sm: "1fr 1fr",
                            md: "repeat(5, 1fr)",
                          },
                          gap: 2,
                        }}
                      >
                        {[
                          ["Vendor Name", formik.values.vendorName],
                          ["Mobile Number", formik.values.mobileNumber],
                          ["GST Number", formik.values.gstNumber],
                          ["Document No", formik.values.documentNo],
                          ["Product Type", formik.values.productType],
                        ].map(([label, value]) => (
                          <Box key={label}>
                            <Typography
                              sx={{
                                fontSize: "13px",
                                color: colors.textSecondary,
                                fontWeight: FONT_WEIGHT.SEMI_BOLD,
                                fontFamily: FONT_FAMILY.BODY,
                                mb: 0.5,
                              }}
                            >
                              {label}
                            </Typography>

                            <Typography
                              sx={{
                                fontSize: "15px",
                                fontWeight: FONT_WEIGHT.BOLD,
                                fontFamily: FONT_FAMILY.BODY,
                                color:
                                  label === "Product Type"
                                    ? colors.primary
                                    : colors.textMain,
                                wordBreak: "break-word",
                              }}
                            >
                              {value || "-"}
                            </Typography>
                          </Box>
                        ))}
                      </Box>
                    </Card>

                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "flex-end",
                        mb: 2,
                      }}
                    >
                      <Button
                        type="button"
                        variant="contained"
                        onClick={addItem}
                        sx={primaryButtonSx}
                      >
                        Add Item
                      </Button>
                    </Box>

                    <Box
                      sx={{
                        overflowX: "auto",
                        border: `1px solid ${colors.border}`,
                        borderRadius: borderRadius.medium,
                        scrollbarWidth: "thin",
                        scrollbarColor: `${colors.textSecondary} ${colors.border}`,
                      }}
                    >
                      <Table size="small" sx={{ minWidth: 2200 }}>
                        <TableHead sx={{ background: colors.bgLight }}>
                          <TableRow>
                            {[
                              "Barcode",
                              "Product Name",
                              "SKU",
                              "Category",
                              "Brand",
                              "Model",
                              "Size",
                              "S/O",
                              "MRP",
                              "Buying Price",
                              "GRN Qty",
                              "Received",
                              "Accepted",
                              "Rejected",
                              "Tax %",
                              "Discount",
                              "Total",
                              "Action",
                            ].map((head) => (
                              <TableCell
                                key={head}
                                sx={{
                                  textAlign: "left",
                                  fontWeight: FONT_WEIGHT.BOLD,
                                  fontFamily: FONT_FAMILY.BODY,
                                  color: colors.textMain,
                                  whiteSpace: "nowrap",
                                  borderBottom: `1px solid ${colors.border}`,
                                }}
                              >
                                {head}
                              </TableCell>
                            ))}
                          </TableRow>
                        </TableHead>

                        <TableBody>
                          {formik.values.grnItems.map((item, index) => (
                            <TableRow key={index}>
                              {[
                                "barcode",
                                "productName",
                                "productSku",
                                "category",
                                "brand",
                                "modelNo",
                                "size",
                                "so",
                                "mrp",
                                "buyingPrice",
                                "grnQty",
                                "receivedQty",
                                "acceptedQty",
                                "rejectedQty",
                                "taxPercentage",
                                "discount",
                              ].map((field) => (
                                <TableCell key={field} sx={{ p: 1 }}>
                                  <TextField
                                    size="small"
                                    type={
                                      [
                                        "mrp",
                                        "buyingPrice",
                                        "grnQty",
                                        "receivedQty",
                                        "acceptedQty",
                                        "rejectedQty",
                                        "taxPercentage",
                                        "discount",
                                      ].includes(field)
                                        ? "number"
                                        : "text"
                                    }
                                    value={(item as any)[field]}
                                    onChange={(e) =>
                                      updateItem(index, field, e.target.value)
                                    }
                                    error={itemError(index, field)}
                                    helperText={itemHelper(index, field)}
                                    sx={{
                                      width: 180,
                                        
                                      marginBottom: "14px",
                                      "& .MuiOutlinedInput-root": {
                                        fontSize: "14px",
                                        borderRadius: borderRadius.small,
                                        background: colors.white,
                                        "& input": {
                                          fontWeight: 500,
                                        },
                                      },
                                      "& .MuiFormHelperText-root": {
                                        position: "absolute",
                                        bottom: "-16px",
                                        marginLeft: 0,
                                        whiteSpace: "nowrap",
                                        fontSize: "10px",
                                        fontWeight: 600,
                                        color: "#DC2626",
                                      },
                                    }}
                                  />
                                </TableCell>
                              ))}

                              <TableCell
                                sx={{
                                  textAlign: "center",
                                  whiteSpace: "nowrap",
                                }}
                              >
                                <Typography
                                  sx={{
                                    fontWeight: FONT_WEIGHT.BOLD,
                                    color: colors.textMain,
                                  }}
                                >
                                  ₹{Number(item.totalAmount).toLocaleString()}
                                </Typography>
                              </TableCell>

                              <TableCell sx={{ textAlign: "center" }}>
                                <IconButton
                                  color="error"
                                  onClick={() => removeItem(index)}
                                  disabled={formik.values.grnItems.length === 1}
                                >
                                  <DeleteIcon fontSize="small" />
                                </IconButton>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </Box>
                  </Grid>
                </FormSection>
              )}

              {step === 5 && (
                <FormSection
                  title="5. Batch & Additional Item Details"
                  description="Add batch, manufacture date, expiry date, polarised, photochromatic, and clip details."
                >
                  {formik.values.grnItems.map((item, index) => (
                    <Grid
                      container
                      spacing={2}
                      key={index}
                      sx={{
                        width: "100%",
                        mb: 3,
                        p: 2,
                        border: `1px solid ${colors.border}`,
                        borderRadius: borderRadius.medium,
                        background: colors.bgLight,
                      }}
                    >
                      <Grid size={{ xs: 12 }}>
                        <Typography
                          sx={{
                            fontWeight: FONT_WEIGHT.BOLD,
                            color: colors.textMain,
                            fontFamily: FONT_FAMILY.HEADING,
                          }}
                        >
                          Item {index + 1} -{" "}
                          {item.productName || "Unnamed Product"}
                        </Typography>
                      </Grid>

                      <Grid size={{ xs: 12, md: 4 }}>
                        <TextField
                          fullWidth
                          label="Batch No *"
                          value={item.batchNo}
                          onChange={(e) =>
                            updateItem(index, "batchNo", e.target.value)
                          }
                          sx={fieldSx}
                          error={itemError(index, "batchNo")}
                          helperText={itemHelper(index, "batchNo")}
                        />
                      </Grid>

                      <Grid size={{ xs: 12, md: 4 }}>
                        <TextField
                          fullWidth
                          type="date"
                          label="Manufacture Date *"
                          value={item.manufactureDate}
                          onChange={(e) =>
                            updateItem(
                              index,
                              "manufactureDate",
                              e.target.value
                            )
                          }
                          sx={fieldSx}
                          error={itemError(index, "manufactureDate")}
                          helperText={itemHelper(index, "manufactureDate")}
                          slotProps={{ inputLabel: { shrink: true } }}
                        />
                      </Grid>

                      <Grid size={{ xs: 12, md: 4 }}>
                        <TextField
                          fullWidth
                          type="date"
                          label="Expiry Date *"
                          value={item.expiryDate}
                          onChange={(e) =>
                            updateItem(index, "expiryDate", e.target.value)
                          }
                          sx={fieldSx}
                          error={itemError(index, "expiryDate")}
                          helperText={itemHelper(index, "expiryDate")}
                          slotProps={{ inputLabel: { shrink: true } }}
                        />
                      </Grid>

                      <Grid size={{ xs: 12, md: 4 }}>
                        <TextField
                          select
                          fullWidth
                          label="Polarised *"
                          value={item.polarised}
                          onChange={(e) =>
                            updateItem(index, "polarised", e.target.value)
                          }
                          sx={fieldSx}
                          error={itemError(index, "polarised")}
                          helperText={itemHelper(index, "polarised")}
                        >
                          <MenuItem value="Yes">Yes</MenuItem>
                          <MenuItem value="No">No</MenuItem>
                        </TextField>
                      </Grid>

                      <Grid size={{ xs: 12, md: 4 }}>
                        <TextField
                          select
                          fullWidth
                          label="Photochromatic *"
                          value={item.photochromatic}
                          onChange={(e) =>
                            updateItem(index, "photochromatic", e.target.value)
                          }
                          sx={fieldSx}
                          error={itemError(index, "photochromatic")}
                          helperText={itemHelper(index, "photochromatic")}
                        >
                          <MenuItem value="Yes">Yes</MenuItem>
                          <MenuItem value="No">No</MenuItem>
                        </TextField>
                      </Grid>

                      <Grid size={{ xs: 12, md: 4 }}>
                        <TextField
                          fullWidth
                          label="Clip No *"
                          value={item.clipNo}
                          onChange={(e) =>
                            updateItem(index, "clipNo", e.target.value)
                          }
                          sx={fieldSx}
                          error={itemError(index, "clipNo")}
                          helperText={itemHelper(index, "clipNo")}
                        />
                      </Grid>
                    </Grid>
                  ))}
                </FormSection>
              )}

              {step === 6 && (
                <FormSection
                  title="6. Status & Notes"
                  description="Add GRN status, remarks, notes, and system information."
                >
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
                      error={
                        formik.touched.status && Boolean(formik.errors.status)
                      }
                      helperText={formik.touched.status && formik.errors.status}
                    >
                      <MenuItem value="Draft">Draft</MenuItem>
                      <MenuItem value="Pending">Pending</MenuItem>
                      <MenuItem value="Completed">Completed</MenuItem>
                      <MenuItem value="Cancelled">Cancelled</MenuItem>
                    </TextField>
                  </Grid>

                  {textField("Created On *", "createdOn", "date")}
                  {textField("Updated Date *", "updatedDate", "date")}
                  {textField("Created By *", "createdBy")}

                  <Grid size={{ xs: 12 }}>
                    <TextField
                      fullWidth
                      multiline
                      minRows={3}
                      label="Remarks *"
                      name="remarks"
                      value={formik.values.remarks}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      sx={fieldSx}
                      error={
                        formik.touched.remarks &&
                        Boolean(formik.errors.remarks)
                      }
                      helperText={
                        formik.touched.remarks && formik.errors.remarks
                      }
                    />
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
                      error={
                        formik.touched.notes && Boolean(formik.errors.notes)
                      }
                      helperText={formik.touched.notes && formik.errors.notes}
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
                        onClick={() => router.push("/grn")}
                        sx={secondaryButtonSx}
                      >
                        Cancel
                      </Button>

                      <Button
                        type="submit"
                        variant="contained"
                        sx={primaryButtonSx}
                      >
                        Save GRN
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