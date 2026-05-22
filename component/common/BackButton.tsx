"use client";

import { FONT_FAMILY, FONT_SIZE, FONT_WEIGHT, themeConfig, } from "@/assets/constants";


import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { Box, Button } from "@mui/material";
import { SxProps, Theme } from "@mui/material/styles";
import Link from "next/link";

interface Props {
  href: string;
  label?: string;
  color?: string;
  fadeInStyle?: SxProps<Theme>;
}

export default function BackButton({
  href,
  label = "Back",
  color = "#2563EB",
  fadeInStyle,
}: Props) {
  const boxSx: SxProps<Theme> = {
    px: 2,
    py: 2,
    ...(fadeInStyle && typeof fadeInStyle === "object" && !Array.isArray(fadeInStyle)
      ? fadeInStyle
      : {}),
  };

  return (
    <Box sx={boxSx}>
      <Link href={href} style={{ textDecoration: "none" }}>
        <Button
          startIcon={<ArrowBackIcon />}
          sx={{
            textTransform: "none",
            fontWeight: FONT_WEIGHT.MEDIUM,
            fontFamily: FONT_FAMILY.BUTTON,
            fontSize: FONT_SIZE.SUB_HEADING,
            color,
          }}
        >
          {label}
        </Button>
      </Link>
    </Box>
  );
}



// Form Button Styles

 export const buttonBaseSx =
    {
      height: 52,

      borderRadius:
        themeConfig.borderRadius.medium,

      px: 4,

      fontWeight:
        FONT_WEIGHT.BOLD,

      fontFamily:
        FONT_FAMILY.BUTTON,

      fontSize:
        FONT_SIZE.BUTTON,

      textTransform:
        "none",
    };

  export const primaryButtonSx =
    {
      ...buttonBaseSx,

      background:
        themeConfig.colors.primary,

      color:
        themeConfig.colors.white,

      border: `1px solid ${themeConfig.colors.primary}`,

      boxShadow:
        "none",

      "&:hover": {
        background:
          themeConfig.colors.primaryDark,

        border: `1px solid ${themeConfig.colors.primaryDark}`,

        color:
          themeConfig.colors.white,

        boxShadow:
          "none",
      },
    };





