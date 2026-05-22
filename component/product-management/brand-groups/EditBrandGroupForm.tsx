"use client";

import {
  FONT_FAMILY,
  FONT_SIZE,
  FONT_WEIGHT,
  themeConfig,
} from "@/assets/constants";

import {
  brandGroups,
} from "@/assets/genericdata";

import BackButton, { primaryButtonSx }from "@/component/common/BackButton";

import FormSection from "@/component/common/FormSection";

import {
  Box,
  Button,
  Card,
  Grid,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";

import {
  FormikProvider,
  useFormik,
} from "formik";

import {
  useRouter,
} from "next/navigation";

import * as React from "react";

import * as yup from "yup";

const groupTypes = [
  "Premium Brand Group",
  "Value Brand Group",
  "Luxury Brand Group",
];

const parentCategories = [
  "Frame",
  "Contact Lens",
  "Optical Lens",
  "Accessories",
];

const priorityLevels = [
  "High",
  "Medium",
  "Low",
];

const validationSchema =
  yup.object({
    groupName:
      yup
        .string()
        .required(
          "Group name is required"
        ),

    groupType:
      yup
        .string()
        .required(
          "Group type is required"
        ),

    parentCategory:
      yup
        .string()
        .required(
          "Parent category is required"
        ),

    priorityLevel:
      yup
        .string()
        .required(
          "Priority level is required"
        ),

    managerName:
      yup
        .string()
        .required(
          "Manager name is required"
        ),

    managerEmail:
      yup
        .string()
        .email(
          "Enter valid email"
        )
        .required(
          "Manager email is required"
        ),

    managerPhone:
      yup
        .string()
        .required(
          "Manager phone is required"
        ),

    status:
      yup
        .string()
        .required(
          "Status is required"
        ),
  });

export default function EditBrandGroupPage({
  params,
}: {
  params: Promise<{
    id: string;
  }>;
}) {

  const router =
    useRouter();

  const {
    colors,
    borderRadius,
  } = themeConfig;

  const [step, setStep] =
    React.useState(1);

  const { id } =
    React.use(params);

  const group =
    React.useMemo(
      () => {
        return brandGroups.find(
          (item) =>
            item.id === id
        );
      },
      [id]
    );

  const formik =
    useFormik({
      initialValues: {
        groupId:
          group?.groupId ||
          "",

        groupName:
          group?.groupName ||
          "",

        groupType:
          group?.groupType ||
          "",

        status:
          group?.status ||
          "Active",

        description:
          group?.description ||
          "",

        parentCategory:
          group?.parentCategory ||
          "",

        priorityLevel:
          group?.priorityLevel ||
          "Medium",

        displayOrder:
          group?.displayOrder ||
          1,

        totalBrands:
          group?.totalBrands ||
          0,

        activeBrands:
          group?.activeBrands ||
          0,

        totalProducts:
          group?.totalProducts ||
          0,

        revenueContribution:
          group?.revenueContribution ||
          0,

        managerName:
          group?.managerName ||
          "",

        managerEmail:
          group?.managerEmail ||
          "",

        managerPhone:
          group?.managerPhone ||
          "",

        notes:
          group?.notes ||
          "",

        createdOn:
          group?.createdOn ||
          "",

        updatedDate:
          new Date()
            .toISOString()
            .split("T")[0],

        createdBy:
          group?.createdBy ||
          "",
      },

      enableReinitialize:
        true,

      validationSchema,

      onSubmit: (
        values
      ) => {

        console.log(
          "Updated Brand Group:",
          values
        );

        router.push(
          "/products/brand-groups"
        );
      },
    });

  

  return (
    <Box
      sx={{
        px: 3,

        background:
          colors.bgLight,

        minHeight:
          "100vh",
      }}
    >
      <BackButton href="/products/brand-groups" />

      <Card
        sx={{
          p: 4,

          borderRadius:
            borderRadius.large,

          border: `1px solid ${colors.border}`,

          boxShadow:
            "none",

          background:
            colors.white,
        }}
      >
        <Typography
          sx={{
            fontSize:
              FONT_SIZE.PAGE_HEADING,

            fontWeight:
              FONT_WEIGHT.BOLD,

            fontFamily:
              FONT_FAMILY.HEADING,

            color:
              colors.textMain,

            mb: 1,
          }}
        >
          Edit Brand Group
        </Typography>

        <Typography
          sx={{
            color:
              colors.textSecondary,

            mb: 4,

            fontSize:
              FONT_SIZE.BODY,

            fontFamily:
              FONT_FAMILY.BODY,
          }}
        >
          Step {step} of 4 -
          Update brand
          group
          classifications,
          manager
          details, and
          performance
          statistics.
        </Typography>

        <FormikProvider
          value={formik}
        >
          <form
            onSubmit={
              formik.handleSubmit
            }
          >
            <Grid
              container
              spacing={1}
            >
              {step === 1 && (
                <FormSection
                  title="1. Brand Group Information"
                  description="Update group identity and classification settings."
                >
                  <Grid
                    size={{
                      xs: 12,
                      md: 6,
                    }}
                  >
                    <TextField
                      fullWidth
                      label="Group ID"
                      name="groupId"
                      value={
                        formik
                          .values
                          .groupId
                      }
                      onChange={
                        formik.handleChange
                      }
                    />
                  </Grid>

                  <Grid
                    size={{
                      xs: 12,
                      md: 6,
                    }}
                  >
                    <TextField
                      fullWidth
                      label="Group Name *"
                      name="groupName"
                      value={
                        formik
                          .values
                          .groupName
                      }
                      onChange={
                        formik.handleChange
                      }
                      onBlur={
                        formik.handleBlur
                      }
                      error={
                        formik
                          .touched
                          .groupName &&
                        Boolean(
                          formik
                            .errors
                            .groupName
                        )
                      }
                      helperText={
                        formik
                          .touched
                          .groupName &&
                        formik
                          .errors
                          .groupName
                      }
                    />
                  </Grid>

                  <Grid
                    size={{
                      xs: 12,
                      md: 6,
                    }}
                  >
                    <TextField
                      select
                      fullWidth
                      label="Group Type *"
                      name="groupType"
                      value={
                        formik
                          .values
                          .groupType
                      }
                      onChange={
                        formik.handleChange
                      }
                    >
                      {groupTypes.map(
                        (
                          type
                        ) => (
                          <MenuItem
                            key={
                              type
                            }
                            value={
                              type
                            }
                          >
                            {
                              type
                            }
                          </MenuItem>
                        )
                      )}
                    </TextField>
                  </Grid>

                  <Grid
                    size={{
                      xs: 12,
                      md: 6,
                    }}
                  >
                    <TextField
                      select
                      fullWidth
                      label="Parent Category *"
                      name="parentCategory"
                      value={
                        formik
                          .values
                          .parentCategory
                      }
                      onChange={
                        formik.handleChange
                      }
                    >
                      {parentCategories.map(
                        (
                          cat
                        ) => (
                          <MenuItem
                            key={
                              cat
                            }
                            value={
                              cat
                            }
                          >
                            {
                              cat
                            }
                          </MenuItem>
                        )
                      )}
                    </TextField>
                  </Grid>

                  <Grid
                    size={{
                      xs: 12,
                      md: 6,
                    }}
                  >
                    <TextField
                      select
                      fullWidth
                      label="Priority Level *"
                      name="priorityLevel"
                      value={
                        formik
                          .values
                          .priorityLevel
                      }
                      onChange={
                        formik.handleChange
                      }
                    >
                      {priorityLevels.map(
                        (
                          level
                        ) => (
                          <MenuItem
                            key={
                              level
                            }
                            value={
                              level
                            }
                          >
                            {
                              level
                            }
                          </MenuItem>
                        )
                      )}
                    </TextField>
                  </Grid>

                  <Grid
                    size={{
                      xs: 12,
                      md: 6,
                    }}
                  >
                    <TextField
                      select
                      fullWidth
                      label="Status *"
                      name="status"
                      value={
                        formik
                          .values
                          .status
                      }
                      onChange={
                        formik.handleChange
                      }
                    >
                      <MenuItem value="Active">
                        Active
                      </MenuItem>

                      <MenuItem value="Inactive">
                        Inactive
                      </MenuItem>
                    </TextField>
                  </Grid>

                  <Grid
                    size={{
                      xs: 12,
                    }}
                  >
                    <TextField
                      fullWidth
                      multiline
                      minRows={3}
                      label="Description"
                      name="description"
                      value={
                        formik
                          .values
                          .description
                      }
                      onChange={
                        formik.handleChange
                      }
                    />
                  </Grid>
                </FormSection>
              )}

              {step === 2 && (
                <FormSection
                  title="2. Performance Statistics"
                  description="Update business performance and metrics."
                >
                  {[
                    [
                      "Total Brands",
                      "totalBrands",
                    ],

                    [
                      "Active Brands",
                      "activeBrands",
                    ],

                    [
                      "Total Products",
                      "totalProducts",
                    ],

                    [
                      "Revenue Contribution",
                      "revenueContribution",
                    ],

                    [
                      "Display Order",
                      "displayOrder",
                    ],
                  ].map(
                    ([
                      label,
                      name,
                    ]) => (
                      <Grid
                        size={{
                          xs: 12,
                          md: 6,
                        }}
                        key={
                          name
                        }
                      >
                        <TextField
                          fullWidth
                          type="number"
                          label={
                            label
                          }
                          name={
                            name
                          }
                          value={
                            (
                              formik.values as any
                            )[
                              name
                            ]
                          }
                          onChange={
                            formik.handleChange
                          }
                        />
                      </Grid>
                    )
                  )}
                </FormSection>
              )}

              {step === 3 && (
                <FormSection
                  title="3. Manager Information"
                  description="Update manager and communication details."
                >
                  {[
                    [
                      "Manager Name *",
                      "managerName",
                    ],

                    [
                      "Manager Email *",
                      "managerEmail",
                    ],

                    [
                      "Manager Phone *",
                      "managerPhone",
                    ],
                  ].map(
                    ([
                      label,
                      name,
                    ]) => (
                      <Grid
                        size={{
                          xs: 12,
                          md: 6,
                        }}
                        key={
                          name
                        }
                      >
                        <TextField
                          fullWidth
                          label={
                            label
                          }
                          name={
                            name
                          }
                          value={
                            (
                              formik.values as any
                            )[
                              name
                            ]
                          }
                          onChange={
                            formik.handleChange
                          }
                        />
                      </Grid>
                    )
                  )}
                </FormSection>
              )}

              {step === 4 && (
                <FormSection
                  title="4. Additional Information"
                  description="Update notes and operational information."
                >
                  <Grid
                    size={{
                      xs: 12,
                    }}
                  >
                    <TextField
                      fullWidth
                      multiline
                      minRows={3}
                      label="Notes"
                      name="notes"
                      value={
                        formik
                          .values
                          .notes
                      }
                      onChange={
                        formik.handleChange
                      }
                    />
                  </Grid>
                </FormSection>
              )}

              {formik.submitCount >
                0 &&
                !formik.isValid && (
                  <Grid
                    size={{
                      xs: 12,
                    }}
                    sx={{
                      mb: 2,
                    }}
                  >
                    <Box
                      sx={{
                        p: 2,

                        borderRadius:
                          borderRadius.medium,

                        bgcolor:
                          colors.errorBg,

                        border: `1px solid ${colors.errorLight}`,
                      }}
                    >
                      <Typography
                        sx={{
                          color:
                            colors.error,

                          fontWeight:
                            FONT_WEIGHT.BOLD,

                          fontSize:
                            FONT_SIZE.BODY,

                          fontFamily:
                            FONT_FAMILY.BODY,
                        }}
                      >
                        Please
                        review
                        the
                        highlighted
                        red
                        sections
                        above.
                      </Typography>
                    </Box>
                  </Grid>
                )}

              <Grid
                size={{
                  xs: 12,
                }}
              >
                <Box
                  sx={{
                    display:
                      "flex",

                    justifyContent:
                      "space-between",

                    gap: 2,
                  }}
                >
                  <Button
                    variant="outlined"
                    disabled={
                      step === 1
                    }
                    onClick={() =>
                      setStep(
                        (
                          prev
                        ) =>
                          prev -
                          1
                      )
                    }
                    sx={
                      primaryButtonSx
                    }
                  >
                    Back
                  </Button>

                  {step < 4 ? (
                    <Button
                      variant="contained"
                      onClick={() =>
                        setStep(
                          (
                            prev
                          ) =>
                            prev +
                            1
                        )
                      }
                      sx={
                        primaryButtonSx
                      }
                    >
                      Save & Next
                    </Button>
                  ) : (
                    <Box
                      sx={{
                        display:
                          "flex",

                        gap: 2,
                      }}
                    >
                      <Button
                        variant="outlined"
                        onClick={() =>
                          router.push(
                            "/products/brand-groups"
                          )
                        }
                        sx={
                          primaryButtonSx
                        }
                      >
                        Cancel
                      </Button>

                      <Button
                        type="submit"
                        variant="contained"
                        sx={
                          primaryButtonSx
                        }
                      >
                        Update Group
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