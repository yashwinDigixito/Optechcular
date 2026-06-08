import {
  Avatar,
  Box,
  Card,
  Container,
  Stack,
  Typography,
} from "@mui/material";

import {
  FONT_FAMILY,
  FONT_SIZE,
  FONT_WEIGHT,
  themeConfig,
} from "@/assets/constants";
import { contactLenses } from "@/assets/genericdata";
import {
  DataNotFound,
  getFadeInStyle,
  IconLine,
  InfoLine,
  SideCard,
} from "@/component/common/ViewPage";
import ColorLensOutlinedIcon from "@mui/icons-material/ColorLensOutlined";
import PaymentsOutlinedIcon from "@mui/icons-material/PaymentsOutlined";
import RemoveRedEyeOutlinedIcon from "@mui/icons-material/RemoveRedEyeOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import WarehouseOutlinedIcon from "@mui/icons-material/WarehouseOutlined";
import { formatDate } from "@/assets/utils";
import BackButton from "@/component/common/BackButton";

export default async function ContactLensViewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const lens = contactLenses.find((item) => item.id === id);

  const { colors, borderRadius } = themeConfig;

  if (!lens) {
    return <DataNotFound message="Contact lens record not found" />;
  }

  const firstContactLensDetail = lens.contactLensDetails?.[0];
  const firstLocationPricing = lens.locationPricing?.[0];

  return (
    <Box sx={{ width: "100%", minHeight: "100vh", bgcolor: colors.bgLight }}>
      <BackButton
        href="/products/contact-lens"
        fadeInStyle={getFadeInStyle(0.1)}
      />

      <Container maxWidth="xl" sx={{ py: 1 }}>
        <Box sx={{ mb: 4, ...getFadeInStyle(0.2) }}>
          <Stack
            direction="row"
            spacing={1.5}
            sx={{ alignItems: "center", flexWrap: "wrap" }}
          >
            <Typography
              sx={{
                fontSize: FONT_SIZE.PAGE_HEADING,
                fontWeight: FONT_WEIGHT.BOLD,
                fontFamily: FONT_FAMILY.HEADING,
                color: colors.primary,
              }}
            >
              Contact Lens: {lens.productName}
            </Typography>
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
            Created On: {formatDate(lens.createdOn)}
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
              <SideCard title="Product Information">
                <InfoLine label="Lens ID" value={lens.lensId} />
                <InfoLine label="Product Name" value={lens.productName} />
                <InfoLine label="Brand Name" value={lens.brand} />
                <InfoLine label="Product Type" value={lens.productType} />
                <InfoLine label="Power Type" value={lens.powerType} />
                <InfoLine label="Modality" value={lens.modality} />
                <InfoLine label="Material" value={lens.material} />
              </SideCard>

              <SideCard title="Technical Specifications">
                <InfoLine label="Base Curve" value={lens.baseCurve} />
                <InfoLine label="Diameter" value={lens.diameter} />
                <InfoLine
                  label="Spherical Power"
                  value={firstContactLensDetail?.sphericalPower}
                />
                <InfoLine
                  label="Cylindrical Power"
                  value={firstContactLensDetail?.cylindricalPower}
                />
                <InfoLine label="Axis" value={firstContactLensDetail?.axis} />
                <InfoLine
                  label="Additional Power"
                  value={firstContactLensDetail?.additional}
                />
                <InfoLine label="Colour" value={firstContactLensDetail?.colour} />
              </SideCard>

              <SideCard title="Pricing & Tax Details">
                <InfoLine label="MRP" value={`₹${lens.mrp || 0}`} />
                <InfoLine
                  label="Buying Price"
                  value={`₹${lens.buyingPriceAll || 0}`}
                />
                <InfoLine
                  label="Selling Price"
                  value={`₹${lens.sellingPriceAll || 0}`}
                />
                <InfoLine
                  label="Applicable Tax"
                  value={`${lens.taxPercentage || 0}%`}
                />
                <InfoLine label="HSN Code" value={lens.hsnCode} />
              </SideCard>

              <SideCard title="Location Based Pricing">
                <InfoLine
                  label="Location"
                  value={firstLocationPricing?.location}
                />
                <InfoLine
                  label="Buying Price"
                  value={`₹${firstLocationPricing?.buyingPrice || 0}`}
                />
                <InfoLine
                  label="Selling Price"
                  value={`₹${firstLocationPricing?.sellingPrice || 0}`}
                />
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
                  transition: "transform 0.3s ease",
                  "&:hover": { transform: "scale(1.02)" },
                }}
              >
                <Avatar
                  variant="rounded"
                  sx={{
                    width: 100,
                    height: 100,
                    mx: "auto",
                    mb: 2,
                    borderRadius: borderRadius.large,
                    bgcolor: colors.bgLight,
                    border: `1px solid ${colors.border}`,
                  }}
                />

                <Typography
                  sx={{
                    fontSize: FONT_SIZE.SECTION_HEADING,
                    fontWeight: FONT_WEIGHT.BOLD,
                    fontFamily: FONT_FAMILY.HEADING,
                    color: colors.textMain,
                  }}
                >
                  {lens.brand}
                </Typography>

                <Typography
                  sx={{
                    color: colors.textSecondary,
                    fontSize: FONT_SIZE.SMALL,
                    fontFamily: FONT_FAMILY.BODY,
                    mt: 0.5,
                  }}
                >
                  {lens.productName} • {lens.modality}
                </Typography>
              </Card>

              <SideCard title="Quick Summary">
                <IconLine
                  icon={<VisibilityOutlinedIcon sx={{ color: colors.primary }} />}
                  text={`Power Type: ${lens.powerType || "-"}`}
                />
                <IconLine
                  icon={<RemoveRedEyeOutlinedIcon sx={{ color: colors.primary }} />}
                  text={`Base Curve: ${lens.baseCurve || "-"}`}
                />
                <IconLine
                  icon={<ColorLensOutlinedIcon sx={{ color: colors.primary }} />}
                  text={`Lens Colour: ${firstContactLensDetail?.colour || "-"}`}
                />
                <IconLine
                  icon={<PaymentsOutlinedIcon sx={{ color: colors.primary }} />}
                  text={`MRP: ₹${lens.mrp || 0}`}
                />
                <IconLine
                  icon={<PaymentsOutlinedIcon sx={{ color: colors.primary }} />}
                  text={`Selling Price: ₹${lens.sellingPriceAll || 0}`}
                />
              </SideCard>

              <SideCard title="Contact Lens Details">
                <InfoLine
                  label="SKU Code"
                  value={firstContactLensDetail?.skuCode}
                />
                <InfoLine
                  label="Barcode"
                  value={firstContactLensDetail?.barcode}
                />
                <InfoLine
                  label="Spherical Power"
                  value={firstContactLensDetail?.sphericalPower}
                />
                <InfoLine
                  label="Cylindrical Power"
                  value={firstContactLensDetail?.cylindricalPower}
                />
                <InfoLine label="Axis" value={firstContactLensDetail?.axis} />
                <InfoLine
                  label="Additional"
                  value={firstContactLensDetail?.additional}
                />
                <InfoLine label="Colour" value={firstContactLensDetail?.colour} />
              </SideCard>

              <SideCard title="Location & Pricing">
                <IconLine
                  icon={<WarehouseOutlinedIcon sx={{ color: colors.primary }} />}
                  text={`Location: ${firstLocationPricing?.location || "-"}`}
                />
                <InfoLine
                  label="Buying Price"
                  value={`₹${firstLocationPricing?.buyingPrice || 0}`}
                />
                <InfoLine
                  label="Selling Price"
                  value={`₹${firstLocationPricing?.sellingPrice || 0}`}
                />
              </SideCard>
            </Stack>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}