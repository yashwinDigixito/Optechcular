"use client";

import {
  FONT_FAMILY,
  FONT_SIZE,
  FONT_WEIGHT,
  themeConfig,
} from "@/assets/constants";

import {
  Box,
  Button,
  Card,
  Checkbox,
  Divider,
  FormControlLabel,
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
import { fieldSx } from "@/component/common/FormSection/FormStyles";
import { roleSchema } from "../common/FormSection/validations";

const permissionGroups = [
  {
    title: "User Management",
    permissions: ["Create User", "Edit User", "View User", "Deactivate User"],
  },
  {
    title: "Product Management",
    permissions: ["Frames", "Brands", "Categories", "Materials", "Contact Lens"],
  },
  {
    title: "Inventory",
    permissions: ["Stock Management", "Purchase Entry", "Barcode Access"],
  },
  {
    title: "Billing & Sales",
    permissions: ["Billing Access", "Reports", "Customer Management"],
  },
];

interface Props {
  role: {
    id: string;
    roleName: string;
    description: string;
    permissions: string[];
    status: string;
  };
}

export default function EditRoleForm({ role }: Props) {
  const router = useRouter();
  const [step, setStep] = useState(1);

  const { colors, borderRadius } = themeConfig;

  const formik = useFormik({
    initialValues: {
      roleName: role.roleName || "",
      description: role.description || "",
      status: role.status || "Active",
      permissions: role.permissions || [],
    },
    enableReinitialize: true,
    validationSchema: roleSchema,
    onSubmit: (values) => {
      console.log("Updated Role:", values);
      toast.success("Updated successfully!");
      router.push("/roles");
    },
  });

  const handlePermissionChange = (permission: string) => {
    const permissions = formik.values.permissions;

    if (permissions.includes(permission)) {
      formik.setFieldValue(
        "permissions",
        permissions.filter((item) => item !== permission)
      );
    } else {
      formik.setFieldValue("permissions", [...permissions, permission]);
    }

    formik.setFieldTouched("permissions", true, false);
  };

  const handleNext = async () => {
    const errors = await formik.validateForm();

    formik.setTouched(
      {
        roleName: true,
        status: true,
        description: true,
      },
      true
    );

    const hasError =
      (errors as Record<string, string>).roleName ||
      (errors as Record<string, string>).status ||
      (errors as Record<string, string>).description;

    if (!hasError) {
      setStep(2);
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
      <BackButton href="/roles" />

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
          Edit Role
        </Typography>

        <Typography
          sx={{
            color: colors.textSecondary,
            mb: 4,
            fontSize: FONT_SIZE.BODY,
            fontFamily: FONT_FAMILY.BODY,
          }}
        >
          Step {step} of 2 - Update role details, status, description, and
          permission access.
        </Typography>

        <FormikProvider value={formik}>
          <form onSubmit={formik.handleSubmit}>
            <Grid container spacing={1}>
              {step === 1 && (
                <FormSection
                  title="1. Role Information"
                  description="Update role name, current status, and description."
                >
                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      fullWidth
                      label="Role Name *"
                      name="roleName"
                      value={formik.values.roleName}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      sx={fieldSx}
                      error={Boolean(
                        formik.touched.roleName && formik.errors.roleName
                      )}
                      helperText={
                        formik.touched.roleName ? formik.errors.roleName : ""
                      }
                    />
                  </Grid>

                  <Grid size={{ xs: 12, md: 6 }}>
                    <TextField
                      select
                      fullWidth
                      label="Status *"
                      name="status"
                      value={formik.values.status}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      sx={fieldSx}
                      error={Boolean(
                        formik.touched.status && formik.errors.status
                      )}
                      helperText={
                        formik.touched.status ? formik.errors.status : ""
                      }
                    >
                      <MenuItem value="Active">Active</MenuItem>
                      <MenuItem value="Inactive">Inactive</MenuItem>
                    </TextField>
                  </Grid>

                  <Grid size={{ xs: 12 }}>
                    <TextField
                      fullWidth
                      multiline
                      minRows={3}
                      label="Description *"
                      name="description"
                      value={formik.values.description}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      sx={fieldSx}
                      error={Boolean(
                        formik.touched.description && formik.errors.description
                      )}
                      helperText={
                        formik.touched.description
                          ? formik.errors.description
                          : ""
                      }
                    />
                  </Grid>
                </FormSection>
              )}

              {step === 2 && (
                <FormSection
                  title="2. Permissions"
                  description="Select permission access for this role."
                >
                  <Grid size={{ xs: 12 }}>
                    <Box
                      sx={{
                        display: "grid",
                        gridTemplateColumns: {
                          xs: "1fr",
                          md: "1fr 1fr",
                        },
                        gap: 3,
                      }}
                    >
                      {permissionGroups.map((group) => (
                        <Box
                          key={group.title}
                          sx={{
                            border: `1px solid ${
                              formik.touched.permissions &&
                              formik.errors.permissions
                                ? colors.error
                                : colors.border
                            }`,
                            borderRadius: borderRadius.medium,
                            p: 3,
                            background: colors.bgLight,
                          }}
                        >
                          <Typography
                            sx={{
                              fontSize: "18px",
                              fontWeight: FONT_WEIGHT.BOLD,
                              fontFamily: FONT_FAMILY.HEADING,
                              color: colors.textMain,
                              mb: 2,
                            }}
                          >
                            {group.title}
                          </Typography>

                          <Divider sx={{ mb: 2 }} />

                          <Box
                            sx={{
                              display: "flex",
                              flexDirection: "column",
                              gap: 1,
                            }}
                          >
                            {group.permissions.map((permission) => (
                              <FormControlLabel
                                key={permission}
                                control={
                                  <Checkbox
                                    checked={formik.values.permissions.includes(
                                      permission
                                    )}
                                    onChange={() =>
                                      handlePermissionChange(permission)
                                    }
                                  />
                                }
                                label={permission}
                              />
                            ))}
                          </Box>
                        </Box>
                      ))}
                    </Box>

                    {formik.touched.permissions &&
                      formik.errors.permissions && (
                        <Typography
                          sx={{
                            color: colors.error,
                            mt: 2,
                            fontSize: "13px",
                            fontWeight: FONT_WEIGHT.SEMI_BOLD,
                            fontFamily: FONT_FAMILY.BODY,
                          }}
                        >
                          {formik.errors.permissions as string}
                        </Typography>
                      )}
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
                    sx={secondaryButtonSx}
                  >
                    Back
                  </Button>

                  {step < 2 ? (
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
                        onClick={() => router.push("/roles")}
                        sx={secondaryButtonSx}
                      >
                        Cancel
                      </Button>

                      <Button
                        type="submit"
                        variant="contained"
                        sx={primaryButtonSx}
                      >
                        Update Role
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