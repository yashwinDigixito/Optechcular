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

 export const buttonBaseSx = {
  minWidth: 140,
  height: 42,

  borderRadius: "8px",

  px: 3,

  fontWeight: FONT_WEIGHT.BOLD,

  fontFamily: FONT_FAMILY.BUTTON,

  fontSize: "13px",

  textTransform: "none",

  boxShadow: "none",
};

export const primaryButtonSx = {
  ...buttonBaseSx,

  backgroundColor: "#2563EB",

  color: "#FFFFFF",

  border: "1px solid #2563EB",

  "&:hover": {
    backgroundColor: "#1D4ED8",

    border: "1px solid #1D4ED8",

    boxShadow: "none",
  },
};

export const secondaryButtonSx = {
  ...buttonBaseSx,

  backgroundColor: "#FFFFFF",

  color: "#475569",

  border: "1px solid #CBD5E1",

  "&:hover": {
    backgroundColor: "#F8FAFC",

    border: "1px solid #CBD5E1",

    boxShadow: "none",
  },
};

export const successButtonSx = {
  ...buttonBaseSx,

  backgroundColor: "#16A34A",

  color: "#FFFFFF",

  border: "1px solid #16A34A",

  "&:hover": {
    backgroundColor: "#15803D",

    border: "1px solid #15803D",

    boxShadow: "none",
  },
};



