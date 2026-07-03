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
      <Divider sx={{ my: 2.5, opacity: 0.6 }} />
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
        borderBottom: "1px solid rgba(226, 232, 240, 0.6)",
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
      sx={{
        "& .MuiOutlinedInput-root": {
          borderRadius: "10px",
          backgroundColor: "#F8FAFC",
          transition: "all 0.2s",
          "&:hover": { backgroundColor: "#F1F5F9" },
          "&.Mui-focused": { backgroundColor: "#FFF", boxShadow: "0 0 0 3px rgba(37, 99, 235, 0.1)" }
        }
      }}
    />
  );
}


export const heroCard = {
  p: { xs: 3, md: 4 },
  mt: 2,
  borderRadius: "28px",
  boxShadow: "0 20px 40px rgba(37, 99, 235, 0.15)",
  background: "linear-gradient(135deg, #1E3A8A 0%, #2563EB 50%, #3B82F6 100%)",
  color: "#ffffff",
  position: "relative",
  overflow: "hidden",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  flexWrap: "wrap",
  gap: 3,
  "&::before": {
    content: '""',
    position: "absolute",
    top: "-50%",
    left: "-50%",
    width: "200%",
    height: "200%",
    background: "radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 60%)",
    opacity: 0.8,
    pointerEvents: "none",
  },
  "& > *": {
    position: "relative",
    zIndex: 2,
  }
};

export const heroAvatar = {
  width: 72,
  height: 72,
  bgcolor: "rgba(255, 255, 255, 0.15)",
  color: "#ffffff",
  backdropFilter: "blur(10px)",
  border: "2px solid rgba(255, 255, 255, 0.3)",
  boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
  "& svg": { fontSize: "36px" }
};

export const pageTitle = {
  fontSize: { xs: "24px", md: "32px" },
  fontWeight: 800,
  fontFamily: FONT_FAMILY.HEADING,
  color: "#ffffff",
  letterSpacing: "-0.5px",
};

export const headerSubTitle = {
  mt: 0.5,
  color: "rgba(255, 255, 255, 0.85)",
  fontSize: "15px",
  fontFamily: FONT_FAMILY.BODY,
  fontWeight: 500,
};

export const statusChip = {
  bgcolor: "rgba(255, 255, 255, 0.2)",
  color: "#ffffff",
  fontWeight: 700,
  fontFamily: FONT_FAMILY.BODY,
  backdropFilter: "blur(8px)",
  borderRadius: "999px",
  border: "1px solid rgba(255, 255, 255, 0.3)",
};

export const primaryBtn = {
  bgcolor: "#ffffff",
  color: "#2563EB",
  textTransform: "none",
  borderRadius: "14px",
  fontWeight: 800,
  fontFamily: FONT_FAMILY.BUTTON,
  px: 3.5,
  py: 1.2,
  boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  "&:hover": {
    bgcolor: "#F8FAFC",
    transform: "translateY(-3px)",
    boxShadow: "0 12px 25px rgba(0,0,0,0.2)",
  },
};

export const outlineBtn = {
  textTransform: "none",
  borderRadius: "14px",
  fontWeight: 800,
  fontFamily: FONT_FAMILY.BUTTON,
  color: "#ffffff",
  border: `2px solid rgba(255, 255, 255, 0.5)`,
  px: 3.5,
  py: 1.2,
  transition: "all 0.3s",
  "&:hover": {
    background: "rgba(255,255,255,0.1)",
    borderColor: "#ffffff"
  }
};


export const statCard = {
  p: 3,
  borderRadius: "24px",
  boxShadow: "0 10px 40px rgba(15, 23, 42, 0.04)",
  border: "1px solid rgba(226, 232, 240, 0.8)",
  bgcolor: "rgba(255, 255, 255, 0.9)",
  backdropFilter: "blur(20px)",
  display: "flex",
  alignItems: "center",
  gap: 2.5,
  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
  "&:hover": {
    transform: "translateY(-5px)",
    boxShadow: "0 20px 40px rgba(37, 99, 235, 0.08)",
    borderColor: "rgba(37, 99, 235, 0.2)",
  },
};

export const statIcon = {
  width: 60,
  height: 60,
  borderRadius: "18px",
  background: "linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%)",
  color: "#2563EB",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  boxShadow: "inset 0 2px 4px rgba(255,255,255,0.5)",
  "& svg": {
    fontSize: "28px",
  }
};

export const statValue = {
  fontSize: "26px",
  fontWeight: 800,
  fontFamily: FONT_FAMILY.HEADING,
  color: themeConfig.colors.textMain,
  lineHeight: 1.2,
};

export const statLabel = {
  color: themeConfig.colors.textSecondary,
  fontSize: "13px",
  fontWeight: 600,
  fontFamily: FONT_FAMILY.BODY,
  textTransform: "uppercase",
  letterSpacing: "0.5px",
  mt: 0.5
};

export const modernCard = {
  p: { xs: 3, md: 4 },
  borderRadius: "28px",
  boxShadow: "0 12px 40px rgba(15, 23, 42, 0.03)",
  border: "1px solid rgba(226, 232, 240, 0.6)",
  bgcolor: "#ffffff",
  position: "relative",
  overflow: "hidden",
  transition: "box-shadow 0.3s ease",
  "&:hover": {
    boxShadow: "0 16px 50px rgba(15, 23, 42, 0.06)",
  }
};

export const cardTitle = {
  fontSize: "20px",
  fontWeight: 800,
  fontFamily: FONT_FAMILY.HEADING,
  color: themeConfig.colors.textMain,
};

export const branchCard = {
  p: 3,
  borderRadius: "20px",
  boxShadow: "none",
  background: "linear-gradient(145deg, #F8FAFC 0%, #F1F5F9 100%)",
  border: "1px solid #E2E8F0",
  transition: "all 0.3s ease",
  "&:hover": {
    transform: "scale(1.02)",
    background: "linear-gradient(145deg, #ffffff 0%, #F8FAFC 100%)",
    boxShadow: "0 12px 24px rgba(15, 23, 42, 0.04)",
  }
};

export const branchName = {
  fontWeight: 700,
  fontSize: "15px",
  fontFamily: FONT_FAMILY.BODY,
  color: themeConfig.colors.textMain,
};

export const branchValue = {
  fontWeight: 800,
  fontSize: "16px",
  fontFamily: FONT_FAMILY.BODY,
  color: "#16A34A",
};

export const progressStyle = {
  mt: 2,
  height: 8,
  borderRadius: 10,
  bgcolor: "rgba(226, 232, 240, 0.8)",
  "& .MuiLinearProgress-bar": {
    background: "linear-gradient(90deg, #3B82F6 0%, #2563EB 100%)",
    borderRadius: 10,
  },
};

export const profileCard = {
  p: 4,
  borderRadius: "28px",
  boxShadow: "0 20px 45px rgba(15, 23, 42, 0.06)",
  border: "1px solid #E2E8F0",
  bgcolor: "#ffffff",
  textAlign: "center",
  position: "relative",
  overflow: "hidden"
};

export const profileAvatar = {
  width: 100,
  height: 100,
  mx: "auto",
  mb: 2.5,
  background: "linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)",
  color: "#ffffff",
  fontSize: "40px",
  fontWeight: 800,
  boxShadow: "0 10px 25px rgba(37, 99, 235, 0.3)",
};

export const profileTitle = {
  fontSize: "22px",
  fontWeight: 800,
  fontFamily: FONT_FAMILY.HEADING,
  color: themeConfig.colors.textMain,
};

export const profileSubTitle = {
  color: "#2563EB",
  fontSize: "14px",
  fontWeight: 700,
  fontFamily: FONT_FAMILY.BODY,
  mt: 1,
  backgroundColor: "#EFF6FF",
  display: "inline-block",
  px: 2,
  py: 0.5,
  borderRadius: "999px"
};

export const editableLabel = {
  width: { xs: "100%", sm: "200px" },
  flexShrink: 0,
  fontSize: "13px",
  color: themeConfig.colors.textSecondary,
  fontWeight: 700,
  fontFamily: FONT_FAMILY.SUB_HEADING,
  textTransform: "uppercase",
  letterSpacing: "0.5px",
};

export const smallText = {
  mt: 1.5,
  color: themeConfig.colors.textSecondary,
  fontSize: "13px",
  fontWeight: 600,
  fontFamily: FONT_FAMILY.BODY,
};