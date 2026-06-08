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
import { frames } from "@/assets/genericdata";
import {
  DataNotFound,
  getFadeInStyle,
  IconLine,
  InfoLine,
  SideCard,
} from "@/component/common/ViewPage";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import PaletteOutlinedIcon from "@mui/icons-material/PaletteOutlined";
import StyleOutlinedIcon from "@mui/icons-material/StyleOutlined";
import WarehouseOutlinedIcon from "@mui/icons-material/WarehouseOutlined";
import { formatDate } from "@/assets/utils";
import BackButton from "@/component/common/BackButton";

export default async function FrameViewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const frame = frames.find((item) => item.id === id);

  const { colors, borderRadius } = themeConfig;

  if (!frame) {
    return <DataNotFound message="Frame record not found" />;
  }

  return (
    <Box sx={{ width: "100%", minHeight: "100vh", bgcolor: colors.bgLight }}>
      <BackButton
        href="/products/frames"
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
              Frame: {frame.modelNumber}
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
            Created On: {formatDate(frame.createdOn)}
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
              <SideCard title="Frame Core Information">
                <InfoLine label="Frame ID" value={frame.frameId} />
                <InfoLine label="Brand Name" value={frame.brand} />
                <InfoLine label="Model Number" value={frame.modelNumber} />
                <InfoLine label="Category" value={frame.category} />
                <InfoLine label="Gender" value={frame.gender} />
                <InfoLine label="Rim Type" value={frame.rimType} />
                <InfoLine label="Rim Shape" value={frame.rimShape} />
              </SideCard>

              <SideCard title="Technical Specifications">
                <InfoLine label="Temple Material" value={frame.templeMaterial} />
                <InfoLine label="Front Material" value={frame.frontMaterial} />
                <InfoLine
                  label="Capture Serial No"
                  value={frame.captureSerialNo}
                />
              </SideCard>

              <SideCard title="Pricing & Tax Details">
                <InfoLine label="HSN Code" value={frame.hsnCode} />
                <InfoLine label="Applicable Tax" value={`${frame.tax}%`} />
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
                  {frame.brand}
                </Typography>

                <Typography
                  sx={{
                    color: colors.textSecondary,
                    fontSize: FONT_SIZE.SMALL,
                    fontFamily: FONT_FAMILY.BODY,
                    mt: 0.5,
                  }}
                >
                  {frame.modelNumber} • {frame.category}
                </Typography>
              </Card>

              <SideCard title="Quick Summary">
                <IconLine
                  icon={<StyleOutlinedIcon sx={{ color: colors.primary }} />}
                  text={`Rim: ${frame.rimType}`}
                />
                <IconLine
                  icon={<PaletteOutlinedIcon sx={{ color: colors.primary }} />}
                  text={`Shape: ${frame.rimShape}`}
                />
                <IconLine
                  icon={<Inventory2OutlinedIcon sx={{ color: colors.primary }} />}
                  text={`Category: ${frame.category}`}
                />
                <IconLine
                  icon={<WarehouseOutlinedIcon sx={{ color: colors.primary }} />}
                  text={`Gender: ${frame.gender}`}
                />
              </SideCard>

              <SideCard title="Category Context">
                <InfoLine label="Category" value={frame.category} />
                <InfoLine label="HSN Code" value={frame.hsnCode} />
                <InfoLine label="Tax" value={`${frame.tax}%`} />
              </SideCard>

              <SideCard title="Available Variants">
                <Stack spacing={2}>
                  {frame.variations?.map((variation, index) => (
                    <Box
                      key={index}
                      sx={{
                        p: 1.5,
                        borderRadius: borderRadius.medium,
                        border: `1px solid ${colors.border}`,
                        bgcolor: colors.bgLight,
                        "&:hover": { bgcolor: colors.white },
                      }}
                    >
                      <Stack
                        direction="row"
                        sx={{
                          justifyContent: "space-between",
                          alignItems: "center",
                        }}
                      >
                        <Typography
                          sx={{
                            fontWeight: FONT_WEIGHT.BOLD,
                            fontSize: FONT_SIZE.SMALL,
                            fontFamily: FONT_FAMILY.BODY,
                          }}
                        >
                          {variation.frameFrontColor || "-"}
                        </Typography>

                        <Typography
                          sx={{
                            color: colors.textSecondary,
                            fontSize: FONT_SIZE.SMALL,
                            fontFamily: FONT_FAMILY.BODY,
                          }}
                        >
                          {variation.size || "-"}
                        </Typography>
                      </Stack>

                      <Typography
                        sx={{
                          mt: 0.5,
                          color: colors.primary,
                          fontWeight: FONT_WEIGHT.BOLD,
                          fontFamily: FONT_FAMILY.BODY,
                        }}
                      >
                        ₹{variation.sellingPrice || variation.price || 0}
                      </Typography>

                      <Typography
                        sx={{
                          color: colors.textSecondary,
                          fontSize: FONT_SIZE.SMALL,
                          fontFamily: FONT_FAMILY.BODY,
                        }}
                      >
                        SKU: {variation.sku || "-"}
                      </Typography>

                      <Typography
                        sx={{
                          color: colors.textSecondary,
                          fontSize: FONT_SIZE.SMALL,
                          fontFamily: FONT_FAMILY.BODY,
                        }}
                      >
                        Barcode: {variation.barcode || "-"}
                      </Typography>
                    </Box>
                  ))}

                  {(!frame.variations || frame.variations.length === 0) && (
                    <Typography
                      sx={{
                        color: colors.textSecondary,
                        fontSize: FONT_SIZE.SMALL,
                        fontFamily: FONT_FAMILY.BODY,
                      }}
                    >
                      No variants listed.
                    </Typography>
                  )}
                </Stack>
              </SideCard>
            </Stack>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}