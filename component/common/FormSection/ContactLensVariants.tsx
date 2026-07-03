"use client";

import { ContactLens } from "@/assets/types";
import AddIcon from "@mui/icons-material/Add";
import AutoFixHighIcon from "@mui/icons-material/AutoFixHigh";
import CloseIcon from "@mui/icons-material/Close";

import {
  Box,
  Button,
  Grid,
  IconButton,
  InputAdornment,
  MenuItem,
  TextField,
  Typography,
} from "@mui/material";

import { FieldArray, FormikProps, getIn } from "formik";

type Props = {
  formik: FormikProps<ContactLens>;
};

type ContactLensDetail = ContactLens["contactLensDetails"][number];

const fieldSx = {

  marginBottom: "18px",

  "& .MuiOutlinedInput-root": {
    height: 42,
    borderRadius: "8px",
    backgroundColor: "#fff",
    fontSize: "13px",

    "& input": {
      fontWeight: 600,
      color: "#111827",
    },
  },

  "& .MuiSelect-select": {
    fontWeight: 600,
    color: "#111827",
  },

  "& .MuiOutlinedInput-root.Mui-error fieldset": {
    borderWidth: "1.5px",
    borderColor: "#DC2626",
  },

  "& .MuiFormHelperText-root": {
  
    position: "absolute",
    bottom: "-18px",
    marginLeft: 0,
    
 
    whiteSpace: "nowrap", 
    
    fontSize: "11px",
    pt:2,
    pl:1,
    fontWeight: 600,
    color: "#DC2626",
  },
};
export default function ContactLensVariants({ formik }: Props) {
  const generateEANBarcode = () => {
    let result = "890";

    for (let i = 0; i < 9; i++) {
      result += Math.floor(Math.random() * 10);
    }

    let sum = 0;

    for (let i = 0; i < result.length; i++) {
      sum += parseInt(result[i]) * (i % 2 === 0 ? 1 : 3);
    }

    const checkDigit = (10 - (sum % 10)) % 10;

    return result + checkDigit;
  };

  const sphericalPowers: string[] = [];

  for (let p = 8.0; p >= -12.0; p -= 0.25) {
    sphericalPowers.push(
      p > 0 ? `+${p.toFixed(2)}` : p === 0 ? "Plano (0.00)" : p.toFixed(2)
    );
  }

  const cylindricalPowers: string[] = ["0.00"];

  for (let c = -0.25; c >= -4.0; c -= 0.25) {
    cylindricalPowers.push(c.toFixed(2));
  }

  const axisValues: string[] = ["N/A"];

  for (let a = 10; a <= 180; a += 10) {
    axisValues.push(`${a}°`);
  }

  const addPowers = [
    "N/A",
    "+0.75",
    "+1.00",
    "+1.25",
    "+1.50",
    "+1.75",
    "+2.00",
    "+2.25",
    "+2.50",
    "+2.75",
    "+3.00",
  ];

  const clColors = [
    "Clear",
    "Aqua Blue",
    "Emerald Green",
    "Royal Hazel",
    "Classic Grey",
    "Honey Brown",
    "Sapphire Blue",
    "Amethyst Violet",
  ];

  const getFieldError = (index: number, field: string) => {
    const touched = getIn(
      formik.touched,
      `contactLensDetails.${index}.${field}`
    );

    const error = getIn(
      formik.errors,
      `contactLensDetails.${index}.${field}`
    );

    return {
      error: Boolean(touched && error),
      helperText: touched && error ? error : "",
    };
  };

  const textField = (
    index: number,
    item: ContactLensDetail,
    field: keyof ContactLensDetail,
    placeholder: string
  ) => {
    const fieldError = getFieldError(index, field as string);

    return (
      <TextField
        fullWidth
        name={`contactLensDetails.${index}.${field}`}
        value={item[field] || ""}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        placeholder={placeholder}
        error={fieldError.error}
        helperText={fieldError.helperText}
        sx={fieldSx}
      />
    );
  };

  const selectField = (
    index: number,
    item: ContactLensDetail,
    field: keyof ContactLensDetail,
    options: string[],
    defaultValue: string
  ) => {
    const fieldError = getFieldError(index, field as string);

    return (
      <TextField
        select
        fullWidth
        name={`contactLensDetails.${index}.${field}`}
        value={item[field] || defaultValue}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={fieldError.error}
        helperText={fieldError.helperText}
        sx={fieldSx}
      >
        {options.map((option) => (
          <MenuItem key={option} value={option}>
            {option}
          </MenuItem>
        ))}
      </TextField>
    );
  };

  return (
    <FieldArray name="contactLensDetails">
      {({ push, remove }) => (
        <Box>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 2,
              flexWrap: "wrap",
              gap: 2,
            }}
          >
            <Typography sx={{ fontSize: 18, fontWeight: 700 }}>
              Contact Lens Details
            </Typography>

            <Button
              type="button"
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() =>
                push({
                  skuCode: "",
                  barcode: "",
                  sphericalPower: "Plano (0.00)",
                  cylindricalPower: "0.00",
                  axis: "N/A",
                  additional: "N/A",
                  colour: "Clear",
                })
              }
              sx={{
                height: 40,
                borderRadius: "8px",
                textTransform: "none",
                fontWeight: 700,
              }}
            >
              Add CL Details
            </Button>
          </Box>

          <Box
          
  sx={{
    border: "1px solid #E5E7EB",
    borderRadius: "10px",
    overflowX: "auto",
    overflowY: "hidden",

    "&::-webkit-scrollbar": {
      height: "6px",
    },

    "&::-webkit-scrollbar-track": {
      background: "#F1F5F9",
      borderRadius: "999px",
    },

    "&::-webkit-scrollbar-thumb": {
      background: "#CBD5E1",
      borderRadius: "999px",
    },

    "&::-webkit-scrollbar-thumb:hover": {
      background: "#94A3B8",
    },
  }}
>
    
            <Box sx={{ minWidth: "1250px" }}>
              <Grid
                container
                sx={{
                  background: "#EAF3FF",
                  p: 1.5,
                  fontWeight: 700,
                  fontSize: 12,
                  color: "#475569",
                  textTransform: "uppercase",
                }}
              >
                <Grid size={{ xs: 0.7 }} sx={{ textAlign: "center" }}>
                  S.NO
                </Grid>
                <Grid size={{ xs: 1.5 }} sx={{ textAlign: "center" }}>
                  SKU CODE
                </Grid>
                <Grid size={{ xs: 2 }} sx={{ textAlign: "center" }}>
                  BARCODE
                </Grid>
                <Grid size={{ xs: 1.8 }} sx={{ textAlign: "center" }}>
                  SPHERICAL POWER
                </Grid>
                <Grid size={{ xs: 1.8 }} sx={{ textAlign: "center" }}>
                  CYLINDRICAL POWER
                </Grid>
                <Grid size={{ xs: 1 }} sx={{ textAlign: "center" }}>
                  AXIS
                </Grid>
                <Grid size={{ xs: 1.2 }} sx={{ textAlign: "center" }}>
                  ADDITIONAL
                </Grid>
                <Grid size={{ xs: 1.3 }} sx={{ textAlign: "center" }}>
                  COLOUR
                </Grid>
                <Grid size={{ xs: 0.7 }} sx={{ textAlign: "center" }}>
                  ACTION
                </Grid>
              </Grid>

              {(formik.values.contactLensDetails || []).length === 0 && (
                <Box
                  sx={{
                    textAlign: "center",
                    py: 3,
                    color: "#64748B",
                    fontSize: 13,
                    borderTop: "1px solid #E5E7EB",
                  }}
                >
                  No contact lens details available
                </Box>
              )}

              {(formik.values.contactLensDetails || []).map(
                (item: ContactLensDetail, index) => (
                  <Grid
                    container
                    spacing={1}
                    key={index}
                    sx={{
                      p: 1.5,
                      alignItems: "flex-start",
                      borderTop: "1px solid #E5E7EB",
                    }}
                  >
                    <Grid size={{ xs: 0.7 }}>
                      <Typography sx={{ pt: 1.2, pl: 3, fontWeight: 600 }}>
                        {index + 1}
                      </Typography>
                    </Grid>

                    <Grid size={{ xs: 1.5 }}>
                      {textField(index, item, "skuCode", "SKU Code")}
                    </Grid>

                    <Grid size={{ xs: 2 }}>
                      <TextField
                        fullWidth
                        name={`contactLensDetails.${index}.barcode`}
                        value={item.barcode || ""}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        placeholder="Barcode"
                        error={getFieldError(index, "barcode").error}
                        helperText={getFieldError(index, "barcode").helperText}
                        sx={fieldSx}
                        slotProps={{
                          input: {
                            endAdornment: (
                              <InputAdornment position="end">
                                <IconButton
                                  size="small"
                                  onClick={() =>
                                    formik.setFieldValue(
                                      `contactLensDetails.${index}.barcode`,
                                      generateEANBarcode()
                                    )
                                  }
                                >
                                  <AutoFixHighIcon sx={{ fontSize: 18 }} />
                                </IconButton>
                              </InputAdornment>
                            ),
                          },
                        }}
                      />
                    </Grid>

                    <Grid size={{ xs: 1.8 }}>
                      {selectField(
                        index,
                        item,
                        "sphericalPower",
                        sphericalPowers,
                        "Plano (0.00)"
                      )}
                    </Grid>

                    <Grid size={{ xs: 1.8 }}>
                      {selectField(
                        index,
                        item,
                        "cylindricalPower",
                        cylindricalPowers,
                        "0.00"
                      )}
                    </Grid>

                    <Grid size={{ xs: 1 }}>
                      {selectField(index, item, "axis", axisValues, "N/A")}
                    </Grid>

                    <Grid size={{ xs: 1.2 }}>
                      {selectField(index, item, "additional", addPowers, "N/A")}
                    </Grid>

                    <Grid size={{ xs: 1.3 }}>
                      {selectField(index, item, "colour", clColors, "Clear")}
                    </Grid>

                    <Grid size={{ xs: 0.7 }}>
                      <IconButton
                        onClick={() => remove(index)}
                        disabled={formik.values.contactLensDetails.length === 1}
                        sx={{
                          mt: 0.5,
                          color: "#DC2626",
                        }}
                      >
                        <CloseIcon />
                      </IconButton>
                    </Grid>
                  </Grid>
                )
              )}
            </Box>
          </Box>
        </Box>
      )}
    </FieldArray>
  );
}