"use client";

import { useState } from "react";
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
import Grid from "@mui/material/Grid";
import { FormikProvider, useFormik, useFormikContext } from "formik";

import AssignmentIndOutlinedIcon from "@mui/icons-material/AssignmentIndOutlined";
import BadgeOutlinedIcon from "@mui/icons-material/BadgeOutlined";
import CloseIcon from "@mui/icons-material/Close";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import MailOutlineOutlinedIcon from "@mui/icons-material/MailOutlineOutlined";
import PaymentsOutlinedIcon from "@mui/icons-material/PaymentsOutlined";
import PeopleOutlineOutlinedIcon from "@mui/icons-material/PeopleOutlineOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import SaveOutlinedIcon from "@mui/icons-material/SaveOutlined";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import StoreOutlinedIcon from "@mui/icons-material/StoreOutlined";
import TrendingUpOutlinedIcon from "@mui/icons-material/TrendingUpOutlined";
import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";

import {
  FONT_FAMILY,
  FONT_SIZE,
  FONT_WEIGHT,
  themeConfig,
} from "@/assets/constants";

import {
  IconLine,
  InfoLine,
  SideCard,
  getFadeInStyle,
} from "@/component/common/ViewPage";

import BackButton from "../common/BackButton";
import { profileSchema } from "../common/FormSection/validations";
import { branchCard, branchName, branchValue, EditableInfoLine, EditableTextField, headerSubTitle, heroAvatar, heroCard, ModernCard, outlineBtn, pageTitle, primaryBtn, profileAvatar, profileCard, profileSubTitle, profileTitle, progressStyle, smallText, statCard, statIcon, statLabel, statusChip, statValue } from "./profiletheme";

const { colors, borderRadius } = themeConfig;

export default function ProfilePage() {
  const [isEdit, setIsEdit] = useState(false);

  const formik = useFormik({
    initialValues: {
      companyName: "Optic ERP",
      ownerName: "Amit Kumar",
      email: "admin@opticerp.com",
      phone: "+91 98765 43210",
      address: "Jaipur, Rajasthan, India",
      storeCode: "OPT-ERP-001",
      businessType: "Optical Retail ERP",
      gstNo: "08ABCDE1234F1Z5",
      licenseNo: "OPT-LIC-2026-001",
      established: "2021",
      plan: "Premium ERP Plan",
      status: "Active",
      totalStores: "04",
      totalUsers: "18",
      totalProducts: "1240",
      monthlySales: "₹8.5L",
      inventoryValue: "₹42.8L",
      storageUsed: 38,
    },
    validationSchema: profileSchema,
    onSubmit: () => {
      setIsEdit(false);
    },
  });

  const profile = formik.values;

  const stats = [
    {
      label: "Total Stores",
      value: profile.totalStores,
      icon: <StoreOutlinedIcon />,
    },
    {
      label: "Total Users",
      value: profile.totalUsers,
      icon: <PeopleOutlineOutlinedIcon />,
    },
    {
      label: "Products",
      value: profile.totalProducts,
      icon: <Inventory2OutlinedIcon />,
    },
    {
      label: "Monthly Sales",
      value: profile.monthlySales,
      icon: <TrendingUpOutlinedIcon />,
    },
  ];

  return (
    <FormikProvider value={formik}>
      <Box
        component="form"
        onSubmit={formik.handleSubmit}
        sx={{
          minHeight: "100vh",
          bgcolor: "#F8FAFC",
          pb: 5,
        }}
      >
        <BackButton href="/dashboard" />

        <Container maxWidth="xl">
          <Card sx={heroCard}>
            <Box>
              <Stack direction="row" spacing={2} sx={{alignItems:"center"}}>
                <Avatar sx={heroAvatar}>
                  <StoreOutlinedIcon />
                </Avatar>

                <Box>
                  <Stack direction="row" spacing={1.2} sx={{alignItems:"center"}}>
                    <Typography sx={pageTitle}>
                      {profile.companyName}
                    </Typography>

                    <Chip
                      icon={<VerifiedOutlinedIcon />}
                      label={profile.status}
                      size="small"
                      sx={statusChip}
                    />
                  </Stack>

                  <Typography sx={headerSubTitle}>
                    {profile.businessType} • Store Code: {profile.storeCode}
                  </Typography>
                </Box>
              </Stack>
            </Box>

            {!isEdit ? (
              <Button
                startIcon={<EditOutlinedIcon />}
                onClick={() => setIsEdit(true)}
                sx={primaryBtn}
              >
                Edit Profile
              </Button>
            ) : (
              <Stack direction="row" spacing={1}>
                <Button type="submit" startIcon={<SaveOutlinedIcon />} sx={primaryBtn}>
                  Save
                </Button>

                <Button
                  type="button"
                  startIcon={<CloseIcon />}
                  onClick={() => {
                    formik.resetForm();
                    setIsEdit(false);
                  }}
                  sx={outlineBtn}
                >
                  Cancel
                </Button>
              </Stack>
            )}
          </Card>

          <Grid container spacing={3} sx={{ mt: 3 }}>
            {stats.map((item) => (
              <Grid key={item.label} size={{ xs: 12, sm: 6, md: 3 }}>
                <Card sx={statCard}>
                  <Box sx={statIcon}>{item.icon}</Box>
                  <Box>
                    <Typography sx={statValue}>{item.value}</Typography>
                    <Typography sx={statLabel}>{item.label}</Typography>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>

          <Grid container spacing={3} sx={{ mt: 3 }}>
            <Grid size={{ xs: 12, lg: 8 }}>
              <Stack spacing={3}>
                <ModernCard title="Personal Details">
                  <EditableInfoLine isEdit={isEdit} name="ownerName" label="Owner Name" />
                  <EditableInfoLine isEdit={isEdit} name="email" label="Primary Email" />
                  <EditableInfoLine isEdit={isEdit} name="phone" label="Contact Number" />
                  <EditableInfoLine isEdit={isEdit} name="address" label="Address" />
                </ModernCard>

                <ModernCard title="Business Information">
                  <EditableInfoLine isEdit={isEdit} name="companyName" label="Company Name" />
                  <EditableInfoLine isEdit={isEdit} name="storeCode" label="Store Code" />
                  <EditableInfoLine isEdit={isEdit} name="businessType" label="Business Type" />
                  <EditableInfoLine isEdit={isEdit} name="gstNo" label="GST Number" />
                  <EditableInfoLine isEdit={isEdit} name="licenseNo" label="License Number" />
                  <EditableInfoLine isEdit={isEdit} name="established" label="Established Year" />
                </ModernCard>

                <ModernCard title="Branch Performance">
                  <Grid container spacing={2}>
                    {[
                      ["Main Showroom", "₹3.4L", 82],
                      ["Warehouse Hub", "₹2.1L", 64],
                      ["Retail Outlet 1", "₹1.8L", 71],
                      ["Retail Outlet 2", "₹1.2L", 55],
                    ].map(([name, value, percent]) => (
                      <Grid key={name as string} size={{ xs: 12, md: 6 }}>
                        <Card sx={branchCard}>
                          <Stack direction="row" sx={{justifyContent:"space-between"}}>
                            <Typography sx={branchName}>{name}</Typography>
                            <Typography sx={branchValue}>{value}</Typography>
                          </Stack>

                          <LinearProgress
                            variant="determinate"
                            value={percent as number}
                            sx={progressStyle}
                          />

                          <Typography sx={smallText}>
                            {percent}% target achieved
                          </Typography>
                        </Card>
                      </Grid>
                    ))}
                  </Grid>
                </ModernCard>
              </Stack>
            </Grid>

            <Grid size={{ xs: 12, lg: 4 }}>
              <Stack spacing={3} sx={{ position: { lg: "sticky" }, top: 24 }}>
                <Card sx={profileCard}>
                  <Avatar sx={profileAvatar}>
                    {profile.companyName.charAt(0)}
                  </Avatar>

                  {isEdit ? (
                    <EditableTextField name="companyName" />
                  ) : (
                    <Typography sx={profileTitle}>
                      {profile.companyName}
                    </Typography>
                  )}

                  <Typography sx={profileSubTitle}>
                    {profile.plan}
                  </Typography>

                  <Divider sx={{ my: 2 }} />

                  <Typography sx={smallText}>
                    Established {profile.established}
                  </Typography>
                </Card>

                <ModernCard title="Contact Profile">
                  <IconLine icon={<MailOutlineOutlinedIcon sx={{ color: colors.primary }} />} text={profile.email} />
                  <IconLine icon={<PhoneOutlinedIcon sx={{ color: colors.primary }} />} text={profile.phone} />
                  <IconLine icon={<BadgeOutlinedIcon sx={{ color: colors.primary }} />} text={`Store Code: ${profile.storeCode}`} />
                  <IconLine icon={<LocationOnOutlinedIcon sx={{ color: colors.primary }} />} text={profile.address} />
                </ModernCard>

                <ModernCard title="Operational Metrics">
                  <IconLine icon={<Inventory2OutlinedIcon sx={{ color: colors.primary }} />} text={`Inventory Value: ${profile.inventoryValue}`} />
                  <IconLine icon={<VisibilityOutlinedIcon sx={{ color: colors.primary }} />} text="Frame Stock: 860 Units" />
                  <IconLine icon={<PaymentsOutlinedIcon sx={{ color: colors.primary }} />} text="Pending Payments: ₹1.2L" />
                  <IconLine icon={<ShoppingCartOutlinedIcon sx={{ color: colors.primary }} />} text="Purchase Orders: 36 Orders" />
                  <IconLine icon={<ReceiptLongOutlinedIcon sx={{ color: colors.primary }} />} text="Invoices Generated: 128 Invoices" />
                  <IconLine icon={<AssignmentIndOutlinedIcon sx={{ color: colors.primary }} />} text="Recent Activity: Profile reviewed" />
                </ModernCard>
              </Stack>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </FormikProvider>
  );
}

