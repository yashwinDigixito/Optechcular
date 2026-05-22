import {
  Box,
  Button,
  Card,
  Container,
  Stack,
  Typography,
} from "@mui/material";
import Link from "next/link";

import {
  FONT_FAMILY,
  FONT_SIZE,
  FONT_WEIGHT,
  themeConfig,
} from "@/assets/constants";
import { grnData } from "@/assets/genericdata";
import {
  DataNotFound,
  IconLine,
  InfoLine,
  SideCard,
  getFadeInStyle,
} from "@/component/common/ViewPage";
import { formatDate } from "@/assets/utils";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import AssignmentTurnedInOutlinedIcon from "@mui/icons-material/AssignmentTurnedInOutlined";
import BusinessOutlinedIcon from "@mui/icons-material/BusinessOutlined";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import SummarizeOutlinedIcon from "@mui/icons-material/SummarizeOutlined";
import StatusChip from "../common/StatusChip";
import BackButton from "../common/BackButton";




export default async function GRNDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const grn = grnData.find((item) => item.id === id);

  const { colors, borderRadius } = themeConfig;

  if (!grn) {
    return <DataNotFound message="GRN record not found" />;
  }

  const totalAmount = grn.grnItems.reduce(
    (sum, item) => sum + Number(item.totalAmount || 0),
    0
  );

  const totalQty = grn.grnItems.reduce(
    (sum, item) => sum + Number(item.grnQty || 0),
    0
  );

  const acceptedQty = grn.grnItems.reduce(
    (sum, item) => sum + Number(item.acceptedQty || 0),
    0
  );

  const rejectedQty = grn.grnItems.reduce(
    (sum, item) => sum + Number(item.rejectedQty || 0),
    0
  );

  return (
    <Box sx={{ width: "100%", minHeight: "100vh", bgcolor: colors.bgLight }}>
       <BackButton
                                        href="/grn"
                                        fadeInStyle={getFadeInStyle(0.1)}
                                      />

      <Container maxWidth="xl" sx={{ py: 1 }}>
        <Box sx={{ mb: 4, ...getFadeInStyle(0.2) }}>
          <Stack direction="row" spacing={1.5} sx={{ alignItems: "center", flexWrap: "wrap" }}>
            <Typography
              sx={{
                fontSize: FONT_SIZE.PAGE_HEADING,
                fontWeight: FONT_WEIGHT.BOLD,
                fontFamily: FONT_FAMILY.HEADING,
                color: colors.primary,
              }}
            >
              {grn.grnId}
            </Typography>

            <StatusChip status={grn.documentNo} />
            <StatusChip status={grn.status} />
          </Stack>

          <Typography
            sx={{
              mt: 1,
              color: colors.textSecondary,
              fontSize: FONT_SIZE.BODY,
              fontFamily: FONT_FAMILY.SUB_HEADING,
              fontWeight: FONT_WEIGHT.BOLD,
            }}
          >
            Document Date: {formatDate(grn.documentDate)}
          </Typography>
        </Box>

        <Box
          sx={{
            display: "flex",
            gap: 3,
            alignItems: "flex-start",
            flexDirection: { xs: "column", lg: "row" },
          }}
        >
          <Box sx={{ width: { xs: "100%", lg: "60%" }, ...getFadeInStyle(0.3) }}>
            <Stack spacing={3}>
              <SideCard title="Vendor Details">
                <InfoLine label="Vendor Name" value={grn.vendorName} />
                <InfoLine label="Mobile Number" value={grn.mobileNumber || "-"} />
                <InfoLine label="GST Number" value={grn.gstNumber} />
                <InfoLine label="Address" value={grn.address} />
              </SideCard>

              <SideCard title="Document Details">
                <InfoLine label="Document No" value={grn.documentNo} />
                <InfoLine label="Document Date" value={formatDate(grn.documentDate)} />
                <InfoLine label="Billing Method" value={grn.billingMethod} />
                <InfoLine label="Against Purchase Order" value={grn.againstPurchaseOrder} />
                <InfoLine label="Purchase Order No" value={grn.purchaseOrderNo || "-"} />
              </SideCard>

              <SideCard title="Product & Entry Details">
                <InfoLine label="Product Type" value={grn.productType} />
                <InfoLine label="Entry Type" value={grn.entryType} />
                <InfoLine label="Barcode" value={grn.barcode || "-"} />
              </SideCard>

              <SideCard title="GRN Items">
                <Stack spacing={2}>
                  {grn.grnItems.map((item, index) => (
                    <Card
                      key={index}
                      sx={{
                        p: 2.5,
                        borderRadius: borderRadius.medium,
                        border: `1px solid ${colors.border}`,
                        boxShadow: "none",
                        bgcolor: colors.bgLight,
                      }}
                    >
                      <Stack
                        direction="row"
                        spacing={1}
                        sx={{
                          alignItems: "center",
                          flexWrap: "wrap",
                          mb: 2,
                        }}
                      >
                        <Typography
                          sx={{
                            fontSize: "17px",
                            fontWeight: FONT_WEIGHT.BOLD,
                            fontFamily: FONT_FAMILY.HEADING,
                            color: colors.textMain,
                          }}
                        >
                          {item.productName}
                        </Typography>

                        <StatusChip status={item.productSku} />
                        <StatusChip status={item.brand} />
                      </Stack>

                      <InfoLine label="Barcode" value={item.barcode} />
                      <InfoLine label="Category" value={item.category} />
                      <InfoLine label="Model No" value={item.modelNo} />
                      <InfoLine label="Size" value={item.size} />
                      <InfoLine label="S/O" value={item.so} />
                      <InfoLine label="MRP" value={`₹${item.mrp.toLocaleString()}`} />
                      <InfoLine label="Buying Price" value={`₹${item.buyingPrice.toLocaleString()}`} />
                      <InfoLine label="GRN Qty" value={item.grnQty} />
                      <InfoLine label="Received Qty" value={item.receivedQty} />
                      <InfoLine label="Accepted Qty" value={item.acceptedQty} />
                      <InfoLine label="Rejected Qty" value={item.rejectedQty} />
                      <InfoLine label="Batch No" value={item.batchNo || "-"} />
                      <InfoLine label="Manufacture Date" value={item.manufactureDate ? formatDate(item.manufactureDate) : "-"} />
                      <InfoLine label="Expiry Date" value={item.expiryDate ? formatDate(item.expiryDate) : "-"} />
                      <InfoLine label="Polarised" value={item.polarised} />
                      <InfoLine label="Photochromatic" value={item.photochromatic} />
                      <InfoLine label="Clip No" value={item.clipNo || "-"} />
                      <InfoLine label="Tax" value={`${item.taxPercentage}%`} />
                      <InfoLine label="Discount" value={`₹${item.discount.toLocaleString()}`} />
                      <InfoLine label="Total Amount" value={`₹${item.totalAmount.toLocaleString()}`} />
                    </Card>
                  ))}
                </Stack>
              </SideCard>

              <SideCard title="System Audit">
                <InfoLine label="Created On" value={formatDate(grn.createdOn)} />
                <InfoLine label="Last Updated" value={formatDate(grn.updatedDate)} />
                <InfoLine label="Created By" value={grn.createdBy} />
              </SideCard>
            </Stack>
          </Box>

          <Box
            sx={{
              width: { xs: "100%", lg: "40%" },
              position: { lg: "sticky" },
              top: 24,
              alignSelf: "flex-start",
              ...getFadeInStyle(0.4),
            }}
          >
            <Stack spacing={3}>
              <Card
                sx={{
                  p: 3,
                  borderRadius: borderRadius.large,
                  boxShadow: "none",
                  border: `1px solid ${colors.border}`,
                  bgcolor: colors.white,
                  textAlign: "center",
                }}
              >
                <Box
                  sx={{
                    width: 80,
                    height: 80,
                    mx: "auto",
                    mb: 2,
                    borderRadius: borderRadius.large,
                    bgcolor: colors.primaryLight,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <AssignmentTurnedInOutlinedIcon sx={{ fontSize: 40, color: colors.primary }} />
                </Box>

                <Typography
                  sx={{
                    fontSize: "2rem",
                    fontWeight: FONT_WEIGHT.BOLD,
                    fontFamily: FONT_FAMILY.HEADING,
                    color: colors.textMain,
                  }}
                >
                  ₹{totalAmount.toLocaleString()}
                </Typography>

                <Typography
                  sx={{
                    color: colors.textSecondary,
                    fontSize: FONT_SIZE.SMALL,
                    fontFamily: FONT_FAMILY.BODY,
                    mt: 0.5,
                  }}
                >
                  Total GRN Amount
                </Typography>
              </Card>

              <SideCard title="GRN Summary">
                <IconLine icon={<Inventory2OutlinedIcon sx={{ color: colors.primary }} />} text={`Total Items: ${grn.grnItems.length}`} />
                <IconLine icon={<LocalShippingOutlinedIcon sx={{ color: colors.primary }} />} text={`Total Qty: ${totalQty}`} />
                <IconLine icon={<AssignmentTurnedInOutlinedIcon sx={{ color: colors.primary }} />} text={`Accepted Qty: ${acceptedQty}`} />
                <IconLine icon={<ReceiptLongOutlinedIcon sx={{ color: colors.primary }} />} text={`Rejected Qty: ${rejectedQty}`} />
              </SideCard>

              <SideCard title="Vendor Overview">
                <IconLine icon={<BusinessOutlinedIcon sx={{ color: colors.primary }} />} text={`Vendor: ${grn.vendorName}`} />
                <IconLine icon={<SummarizeOutlinedIcon sx={{ color: colors.primary }} />} text={`GST: ${grn.gstNumber}`} />
                <IconLine icon={<CalendarMonthOutlinedIcon sx={{ color: colors.primary }} />} text={`Date: ${formatDate(grn.documentDate)}`} />
              </SideCard>

              {grn.remarks && grn.remarks.trim() !== "" && (
                <SideCard title="Remarks">
                  <Typography
                    sx={{
                      color: colors.textSecondary,
                      fontSize: FONT_SIZE.SMALL,
                      fontFamily: FONT_FAMILY.BODY,
                      lineHeight: 1.6,
                      fontStyle: "italic",
                    }}
                  >
                    {grn.remarks}
                  </Typography>
                </SideCard>
              )}

              {grn.notes && grn.notes.trim() !== "" && (
                <SideCard title="Internal Notes">
                  <Typography
                    sx={{
                      color: colors.textSecondary,
                      fontSize: FONT_SIZE.SMALL,
                      fontFamily: FONT_FAMILY.BODY,
                      lineHeight: 1.6,
                      fontStyle: "italic",
                    }}
                  >
                    {grn.notes}
                  </Typography>
                </SideCard>
              )}
            </Stack>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}