
import {
  FONT_FAMILY,
  FONT_SIZE,
  FONT_WEIGHT,
  themeConfig,
} from "@/assets/constants";

import { FormikProvider, useFormik, useFormikContext } from "formik";
import {
  Avatar,
  Box,
  Button,
  Card,
  Chip,
  Container,
  Divider,
  LinearProgress,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import {
  IconLine,
  InfoLine,
  SideCard,
  getFadeInStyle,
} from "@/component/common/ViewPage";





export function ModernCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Card sx={modernCard}>
      <Typography sx={cardTitle}>{title}</Typography>
      <Divider sx={{ my: 2 }} />
      {children}
    </Card>
  );
}

export function EditableInfoLine({
  label,
  name,
  isEdit,
}: {
  label: string;
  name: string;
  isEdit: boolean;
}) {
  const formik = useFormikContext<Record<string, string | number | boolean>>();

  if (!isEdit) {
    return <InfoLine label={label} value={String(formik.values[name])} />;
  }

  return (
    <Stack
      direction={{ xs: "column", sm: "row" }}
      spacing={2}
      sx={{
        py: 1.5,
        alignItems: { xs: "stretch", sm: "center" },
        borderBottom: "1px solid #E2E8F0",
        "&:last-child": { borderBottom: "none" },
      }}
    >
      <Typography sx={editableLabel}>{label}</Typography>
      <EditableTextField name={name} />
    </Stack>
  );
}

export function EditableTextField({ name }: { name: string }) {
  const formik = useFormikContext<Record<string, string | number | boolean>>();
  const error = Boolean(formik.touched[name] && formik.errors[name]);

  return (
    <TextField
      fullWidth
      size="small"
      name={name}
      value={String(formik.values[name])}
      onChange={formik.handleChange}
      onBlur={formik.handleBlur}
      error={error}
      helperText={error ? String(formik.errors[name]) : ""}
    />
  );
}

export const heroCard = {
  p: { xs: 2.5, md: 3 },
  mt: 2,
  borderRadius: "24px",
  boxShadow: "0 20px 45px rgba(15, 23, 42, 0.08)",
  border: "1px solid #E2E8F0",
  bgcolor: themeConfig.colors.white,
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  flexWrap: "wrap",
  gap: 2,
  
};

export const heroAvatar = {
  width: 64,
  height: 64,
  bgcolor: themeConfig.colors.primaryLight,
  color: themeConfig.colors.primary,
};

export const pageTitle = {
  fontSize: { xs: "22px", md: FONT_SIZE.PAGE_HEADING },
  fontWeight: FONT_WEIGHT.BOLD,
  fontFamily: FONT_FAMILY.HEADING,
  color: themeConfig.colors.textMain,
};

export const headerSubTitle = {
  mt: 0.5,
  color: themeConfig.colors.textSecondary,
  fontSize: FONT_SIZE.BODY,
  fontFamily: FONT_FAMILY.BODY,
};

export const statusChip = {
  bgcolor: themeConfig.colors.successBg,
  color: themeConfig.colors.success,
  fontWeight: FONT_WEIGHT.BOLD,
  fontFamily: FONT_FAMILY.BODY,
  borderRadius: "999px",
};

export const primaryBtn = {
  bgcolor: themeConfig.colors.primary,
  color: themeConfig.colors.white,
  textTransform: "none",
  borderRadius: "12px",
  fontWeight: FONT_WEIGHT.BOLD,
  fontFamily: FONT_FAMILY.BUTTON,
  px: 2.5,
  py: 1,
  "&:hover": {
    bgcolor: themeConfig.colors.primary,
  },
};

export const outlineBtn = {
  textTransform: "none",
  borderRadius: "12px",
  fontWeight: FONT_WEIGHT.BOLD,
  fontFamily: FONT_FAMILY.BUTTON,
  color: themeConfig.colors.error,
  border: `1px solid ${themeConfig.colors.error}`,
  px: 2.5,
  py: 1,
};

export const statCard = {
  p: 2.5,
  borderRadius: "20px",
  boxShadow: "0 14px 30px rgba(15, 23, 42, 0.06)",
  border: "1px solid #E2E8F0",
  bgcolor: themeConfig.colors.white,
  display: "flex",
  alignItems: "center",
  gap: 2,
};

export const statIcon = {
  width: 54,
  height: 54,
  borderRadius: "16px",
  bgcolor: themeConfig.colors.primaryLight,
  color: themeConfig.colors.primary,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

export const statValue = {
  fontSize: FONT_SIZE.SECTION_HEADING,
  fontWeight: FONT_WEIGHT.BOLD,
  fontFamily: FONT_FAMILY.HEADING,
  color: themeConfig.colors.textMain,
};

export const statLabel = {
  color: themeConfig.colors.textSecondary,
  fontSize: FONT_SIZE.SMALL,
  fontFamily: FONT_FAMILY.BODY,
};

export const modernCard = {
  p: 3,
  borderRadius: "22px",
  boxShadow: "0 14px 30px rgba(15, 23, 42, 0.06)",
  border: "1px solid #E2E8F0",
  bgcolor: themeConfig.colors.white,
};

export const cardTitle = {
  fontSize: FONT_SIZE.SECTION_HEADING,
  fontWeight: FONT_WEIGHT.BOLD,
  fontFamily: FONT_FAMILY.HEADING,
  color: themeConfig.colors.textMain,
};

export const branchCard = {
  p: 2,
  borderRadius: "18px",
  boxShadow: "none",
  bgcolor: "#F8FAFC",
  border: "1px solid #E2E8F0",
};

export const branchName = {
  fontWeight: FONT_WEIGHT.BOLD,
  fontFamily: FONT_FAMILY.BODY,
  color: themeConfig.colors.textMain,
};

export const branchValue = {
  fontWeight: FONT_WEIGHT.BOLD,
  fontFamily: FONT_FAMILY.BODY,
  color: themeConfig.colors.success,
};

export const progressStyle = {
  mt: 1.5,
  height: 8,
  borderRadius: 10,
  bgcolor: "#E2E8F0",
  "& .MuiLinearProgress-bar": {
    bgcolor: themeConfig.colors.primary,
    borderRadius: 10,
  },
};

export const profileCard = {
  p: 3,
  borderRadius: "24px",
  boxShadow: "0 16px 35px rgba(15, 23, 42, 0.08)",
  border: "1px solid #E2E8F0",
  bgcolor: themeConfig.colors.white,
  textAlign: "center",
};

export const profileAvatar = {
  width: 90,
  height: 90,
  mx: "auto",
  mb: 2,
  bgcolor: themeConfig.colors.primary,
  color: themeConfig.colors.white,
  fontSize: "34px",
  fontWeight: FONT_WEIGHT.BOLD,
};

export const profileTitle = {
  fontSize: FONT_SIZE.SECTION_HEADING,
  fontWeight: FONT_WEIGHT.BOLD,
  fontFamily: FONT_FAMILY.HEADING,
  color: themeConfig.colors.textMain,
};

export const profileSubTitle = {
  color: themeConfig.colors.textSecondary,
  fontSize: FONT_SIZE.SMALL,
  fontFamily: FONT_FAMILY.BODY,
  mt: 0.5,
};

export const editableLabel = {
  width: { xs: "100%", sm: "200px" },
  flexShrink: 0,
  fontSize: FONT_SIZE.BODY,
  color: themeConfig.colors.textSecondary,
  fontWeight: FONT_WEIGHT.MEDIUM,
  fontFamily: FONT_FAMILY.SUB_HEADING,
  textTransform: "uppercase",
  letterSpacing: "0.5px",
};

export const smallText = {
  mt: 1,
  color: themeConfig.colors.textSecondary,
  fontSize: FONT_SIZE.SMALL,
  fontFamily: FONT_FAMILY.BODY,
};