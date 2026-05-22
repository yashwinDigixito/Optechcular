"use client";

import {
  FONT_FAMILY,
  FONT_SIZE,
  FONT_WEIGHT,
  themeConfig,
} from "@/assets/constants";

import { User } from "@/assets/types";

import {
  Box,
  Button,
  Card,
  Grid,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";

import { FormikProvider, useFormik } from "formik";
import { useRouter } from "next/navigation";
import { useState } from "react";
import * as yup from "yup";

import FormSection from "@/component/common/FormSection";
import BackButton, { primaryButtonSx }from "@/component/common/BackButton";

interface Props {
  user: User;
}

const validationSchema = yup.object({
  id: yup.string().required("ID is required"),
  userId: yup.string().required("User ID is required"),
  fullName: yup.string().required("Full name is required"),
  username: yup.string().required("Username is required"),
  email: yup.string().email("Enter valid email").required("Email is required"),
  phone: yup.string().required("Phone is required"),
  role: yup.string().required("Role is required"),
  department: yup.string().required("Department is required"),
  status: yup.string().required("Status is required"),
  password: yup.string().required("Password is required"),
  accessLevel: yup.string().required("Access level is required"),
});

export default function EditUserForm({ user }: Props) {
  const router = useRouter();
  const [step, setStep] = useState(1);

  const { colors, borderRadius } = themeConfig;

  const formik = useFormik({
    initialValues: {
      id: user.id || "",
      userId: user.userId || "",
      fullName: user.fullName || "",
      username: user.username || "",
      email: user.email || "",
      phone: user.phone || "",
      role: user.role || "Sales",
      department: user.department || "",
      status: user.status || "Active",
      password: user.password || "",
      profileImage: user.profileImage || "",
      permissions: Array.isArray(user.permissions)
        ? user.permissions.join(", ")
        : "",
      accessLevel: user.accessLevel || "",
      address: user.address || "",
      city: user.city || "",
      state: user.state || "",
      country: user.country || "",
      totalOrdersManaged: user.totalOrdersManaged || 0,
      assignedCustomers: user.assignedCustomers || 0,
      lastLogin: user.lastLogin || "",
      lastActivity: user.lastActivity || "",
      loginStatus: user.loginStatus || "Offline",
      twoFactorEnabled: user.twoFactorEnabled || false,
      notes: user.notes || "",
      createdOn: user.createdOn || "",
      updatedDate: new Date().toISOString().split("T")[0],
      createdBy: user.createdBy || "Admin",
    },
    enableReinitialize: true,
    validationSchema,
    onSubmit: (values) => {
      const payload = {
        ...values,
        permissions: values.permissions
          ? values.permissions.split(",").map((item) => item.trim())
          : [],
      };

      console.log("Updated User:", payload);
      router.push("/users");
    },
  });

  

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
          type === "date" || type === "datetime-local"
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
      <BackButton href="/users" />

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
          Edit User
        </Typography>

        <Typography
          sx={{
            color: colors.textSecondary,
            mb: 4,
            fontSize: FONT_SIZE.BODY,
            fontFamily: FONT_FAMILY.BODY,
          }}
        >
          Step {step} of 6 - Update user profile, role access, address, work
          statistics, activity, and security details.
        </Typography>

        <FormikProvider value={formik}>
          <form onSubmit={formik.handleSubmit}>
            <Grid container spacing={1}>
              {step === 1 && (
                <FormSection
                  title="1. Basic Information"
                  description="Update user ID, name, username, email, and phone details."
                >
                  {textField("ID *", "id")}
                  {textField("User ID *", "userId")}
                  {textField("Full Name *", "fullName")}
                  {textField("Username *", "username")}
                  {textField("Email *", "email", "email")}
                  {textField("Phone *", "phone")}
                </FormSection>
              )}

              {step === 2 && (
                <FormSection
                  title="2. Role & Access"
                  description="Update user role, department, status, password, permissions, and access level."
                >
                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      select
                      fullWidth
                      label="Role *"
                      name="role"
                      value={formik.values.role}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={formik.touched.role && Boolean(formik.errors.role)}
                      helperText={formik.touched.role && formik.errors.role}
                    >
                      <MenuItem value="Administrator">Administrator</MenuItem>
                      <MenuItem value="Manager">Manager</MenuItem>
                      <MenuItem value="Sales">Sales</MenuItem>
                      <MenuItem value="Support">Support</MenuItem>
                    </TextField>
                  </Grid>

                  {textField("Department *", "department")}

                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      select
                      fullWidth
                      label="Status *"
                      name="status"
                      value={formik.values.status}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={
                        formik.touched.status && Boolean(formik.errors.status)
                      }
                      helperText={formik.touched.status && formik.errors.status}
                    >
                      <MenuItem value="Active">Active</MenuItem>
                      <MenuItem value="Inactive">Inactive</MenuItem>
                      <MenuItem value="Suspended">Suspended</MenuItem>
                    </TextField>
                  </Grid>

                  {textField("Password *", "password", "password")}
                  {textField("Profile Image URL", "profileImage")}
                  {textField("Permissions", "permissions")}
                  {textField("Access Level *", "accessLevel")}
                </FormSection>
              )}

              {step === 3 && (
                <FormSection
                  title="3. Address Information"
                  description="Update user address, city, state, and country details."
                >
                  {textField("Address", "address")}
                  {textField("City", "city")}
                  {textField("State", "state")}
                  {textField("Country", "country")}
                </FormSection>
              )}

              {step === 4 && (
                <FormSection
                  title="4. Work Statistics"
                  description="Update total orders managed and assigned customer count."
                >
                  {textField("Total Orders Managed", "totalOrdersManaged", "number")}
                  {textField("Assigned Customers", "assignedCustomers", "number")}
                </FormSection>
              )}

              {step === 5 && (
                <FormSection
                  title="5. Activity & Security"
                  description="Update login activity, login status, two factor status, and system details."
                >
                  {textField("Last Login", "lastLogin", "datetime-local")}
                  {textField("Last Activity", "lastActivity", "datetime-local")}

                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      select
                      fullWidth
                      label="Login Status"
                      name="loginStatus"
                      value={formik.values.loginStatus}
                      onChange={formik.handleChange}
                    >
                      <MenuItem value="Online">Online</MenuItem>
                      <MenuItem value="Offline">Offline</MenuItem>
                      <MenuItem value="Away">Away</MenuItem>
                    </TextField>
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      select
                      fullWidth
                      label="Two Factor Enabled"
                      name="twoFactorEnabled"
                      value={String(formik.values.twoFactorEnabled)}
                      onChange={(event) =>
                        formik.setFieldValue(
                          "twoFactorEnabled",
                          event.target.value === "true"
                        )
                      }
                    >
                      <MenuItem value="true">Yes</MenuItem>
                      <MenuItem value="false">No</MenuItem>
                    </TextField>
                  </Grid>

                  {textField("Created On", "createdOn", "date")}
                  {textField("Updated Date", "updatedDate", "date")}
                  {textField("Created By", "createdBy")}
                </FormSection>
              )}

              {step === 6 && (
                <FormSection
                  title="6. Additional Information"
                  description="Update internal notes for this user."
                >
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
                        onClick={() => router.push("/users")}
                        sx={primaryButtonSx}
                      >
                        Cancel
                      </Button>

                      <Button
                        type="submit"
                        variant="contained"
                        sx={primaryButtonSx}
                      >
                        Update User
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