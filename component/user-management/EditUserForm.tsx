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
import { toast } from "react-toastify";

import FormSection from "@/component/common/FormSection";
import BackButton, {
  primaryButtonSx,
  secondaryButtonSx,
} from "@/component/common/BackButton";
import { userSchema } from "../common/FormSection/validations";
import { fieldSx } from "@/component/common/FormSection/FormStyles";

interface Props {
  user: User;
}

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
    validationSchema: userSchema,
    onSubmit: (values) => {
      const payload = {
        ...values,
        permissions: values.permissions
          ? values.permissions.split(",").map((item) => item.trim())
          : [],
      };

      console.log("Updated User:", payload);
      toast.success("Updated successfully!");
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
        value={(formik.values as unknown as Record<string, string | number | boolean>)[name]}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        sx={fieldSx}
        slotProps={
          type === "date" || type === "datetime-local"
            ? {
                inputLabel: {
                  shrink: true,
                },
              }
            : undefined
        }
        error={Boolean(
          (formik.touched as unknown as Record<string, boolean>)[name] && (formik.errors as unknown as Record<string, string>)[name]
        )}
        helperText={
          (formik.touched as unknown as Record<string, boolean>)[name] ? (formik.errors as unknown as Record<string, string>)[name] : ""
        }
      />
    </Grid>
  );

  const selectField = (
    label: string,
    name: string,
    options: string[],
    md: number = 6
  ) => (
    <Grid size={{ xs: 12, md }} key={name}>
      <TextField
        select
        fullWidth
        label={label}
        name={name}
        value={String((formik.values as unknown as Record<string, string | number | boolean>)[name])}
        onChange={(event) => {
          if (name === "twoFactorEnabled") {
            formik.setFieldValue(name, event.target.value === "true");
          } else {
            formik.handleChange(event);
          }
        }}
        onBlur={formik.handleBlur}
        sx={fieldSx}
        error={Boolean(
          (formik.touched as unknown as Record<string, boolean>)[name] && (formik.errors as unknown as Record<string, string>)[name]
        )}
        helperText={
          (formik.touched as unknown as Record<string, boolean>)[name] ? (formik.errors as unknown as Record<string, string>)[name] : ""
        }
      >
        {options.map((option) => (
          <MenuItem key={option} value={option}>
            {option}
          </MenuItem>
        ))}
      </TextField>
    </Grid>
  );

  const multilineField = (label: string, name: string) => (
    <Grid size={{ xs: 12 }}>
      <TextField
        fullWidth
        multiline
        minRows={3}
        label={label}
        name={name}
        value={(formik.values as unknown as Record<string, string | number | boolean>)[name]}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        sx={fieldSx}
        error={Boolean(
          (formik.touched as unknown as Record<string, boolean>)[name] && (formik.errors as unknown as Record<string, string>)[name]
        )}
        helperText={
          (formik.touched as unknown as Record<string, boolean>)[name] ? (formik.errors as unknown as Record<string, string>)[name] : ""
        }
      />
    </Grid>
  );

  const handleNext = async () => {
    const errors = await formik.validateForm();

    if (step === 1) {
      formik.setTouched(
        {
          id: true,
          userId: true,
          fullName: true,
          username: true,
          email: true,
          phone: true,
        },
        true
      );

      const hasError =
        (errors as unknown as Record<string, string>).id ||
        (errors as unknown as Record<string, string>).userId ||
        (errors as unknown as Record<string, string>).fullName ||
        (errors as unknown as Record<string, string>).username ||
        (errors as unknown as Record<string, string>).email ||
        (errors as unknown as Record<string, string>).phone;

      if (!hasError) setStep(2);
      return;
    }

    if (step === 2) {
      formik.setTouched(
        {
          role: true,
          department: true,
          status: true,
          password: true,
          profileImage: true,
          permissions: true,
          accessLevel: true,
        },
        true
      );

      const hasError =
        (errors as unknown as Record<string, string>).role ||
        (errors as unknown as Record<string, string>).department ||
        (errors as unknown as Record<string, string>).status ||
        (errors as unknown as Record<string, string>).password ||
        (errors as unknown as Record<string, string>).profileImage ||
        (errors as unknown as Record<string, string>).permissions ||
        (errors as unknown as Record<string, string>).accessLevel;

      if (!hasError) setStep(3);
      return;
    }

    if (step === 3) {
      formik.setTouched(
        {
          address: true,
          city: true,
          state: true,
          country: true,
        },
        true
      );

      const hasError =
        (errors as unknown as Record<string, string>).address ||
        (errors as unknown as Record<string, string>).city ||
        (errors as unknown as Record<string, string>).state ||
        (errors as unknown as Record<string, string>).country;

      if (!hasError) setStep(4);
      return;
    }

    if (step === 4) {
      formik.setTouched(
        {
          totalOrdersManaged: true,
          assignedCustomers: true,
        },
        true
      );

      const hasError =
        (errors as unknown as Record<string, string>).totalOrdersManaged ||
        (errors as unknown as Record<string, string>).assignedCustomers;

      if (!hasError) setStep(5);
      return;
    }

    if (step === 5) {
      formik.setTouched(
        {
          lastLogin: true,
          lastActivity: true,
          loginStatus: true,
          twoFactorEnabled: true,
          createdOn: true,
          updatedDate: true,
          createdBy: true,
        },
        true
      );

      const hasError =
        (errors as unknown as Record<string, string>).lastLogin ||
        (errors as unknown as Record<string, string>).lastActivity ||
        (errors as unknown as Record<string, string>).loginStatus ||
        (errors as unknown as Record<string, string>).twoFactorEnabled ||
        (errors as unknown as Record<string, string>).createdOn ||
        (errors as unknown as Record<string, string>).updatedDate ||
        (errors as unknown as Record<string, string>).createdBy;

      if (!hasError) setStep(6);
    }
  };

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
                  {selectField("Role *", "role", [
                    "Administrator",
                    "Manager",
                    "Sales",
                    "Support",
                  ])}

                  {textField("Department *", "department")}

                  {selectField("Status *", "status", [
                    "Active",
                    "Inactive",
                    "Suspended",
                  ])}

                  {textField("Password *", "password", "password")}
                  {textField("Profile Image URL *", "profileImage")}
                  {textField("Permissions *", "permissions")}
                  {textField("Access Level *", "accessLevel")}
                </FormSection>
              )}

              {step === 3 && (
                <FormSection
                  title="3. Address Information"
                  description="Update user address, city, state, and country details."
                >
                  {textField("Address *", "address")}
                  {textField("City *", "city")}
                  {textField("State *", "state")}
                  {textField("Country *", "country")}
                </FormSection>
              )}

              {step === 4 && (
                <FormSection
                  title="4. Work Statistics"
                  description="Update total orders managed and assigned customer count."
                >
                  {textField(
                    "Total Orders Managed *",
                    "totalOrdersManaged",
                    "number"
                  )}

                  {textField(
                    "Assigned Customers *",
                    "assignedCustomers",
                    "number"
                  )}
                </FormSection>
              )}

              {step === 5 && (
                <FormSection
                  title="5. Activity & Security"
                  description="Update login activity, login status, two factor status, and system details."
                >
                  {textField("Last Login *", "lastLogin", "datetime-local")}

                  {textField(
                    "Last Activity *",
                    "lastActivity",
                    "datetime-local"
                  )}

                  {selectField("Login Status *", "loginStatus", [
                    "Online",
                    "Offline",
                    "Away",
                  ])}

                  {selectField("Two Factor Enabled *", "twoFactorEnabled", [
                    "true",
                    "false",
                  ])}

                  {textField("Created On *", "createdOn", "date")}
                  {textField("Updated Date *", "updatedDate", "date")}
                  {textField("Created By *", "createdBy")}
                </FormSection>
              )}

              {step === 6 && (
                <FormSection
                  title="6. Additional Information"
                  description="Update internal notes for this user."
                >
                  {multilineField("Notes *", "notes")}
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
                        onClick={() => router.push("/users")}
                        sx={secondaryButtonSx}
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