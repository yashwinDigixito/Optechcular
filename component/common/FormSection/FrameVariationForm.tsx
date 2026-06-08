"use client";

import { FrameFormValues, FrameVariation } from "@/assets/types";
import AddIcon from "@mui/icons-material/Add";
import AutoFixHighIcon from "@mui/icons-material/AutoFixHigh";
import CloseIcon from "@mui/icons-material/Close";
import {
  Box,
  Button,
  Grid,
  IconButton,
  InputAdornment,
  TextField,
  Typography,
} from "@mui/material";
import { FieldArray, FormikProps, getIn } from "formik";

type Props = {
  formik: FormikProps<FrameFormValues>;
};

const fieldSx = {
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

  "& .MuiOutlinedInput-root.Mui-error fieldset": {
    borderWidth: "1.5px",
    borderColor: "#DC2626",
  },

  "& .MuiFormHelperText-root": {
    marginLeft: 0,
    marginTop: "4px",
    fontSize: "11px",
    fontWeight: 600,
    color: "#DC2626",
  },
};

export default function FrameVariationForm({ formik }: Props) {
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

  const getError = (index: number, field: string) => {
    const touched = getIn(formik.touched, `variations.${index}.${field}`);
    const error = getIn(formik.errors, `variations.${index}.${field}`);

    return {
      error: Boolean(touched && error),
      helperText: touched && error ? error : "",
    };
  };

  const variationField = (
    index: number,
    item: FrameVariation,
    field: string,
    placeholder: string
  ) => (
    <TextField
      fullWidth
      name={`variations.${index}.${field}`}
      value={(item as any)[field] || ""}
      onChange={formik.handleChange}
      onBlur={formik.handleBlur}
      placeholder={placeholder}
      sx={fieldSx}
      error={getError(index, field).error}
      helperText={getError(index, field).helperText}
    />
  );

  return (
    <FieldArray name="variations">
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
              Variations
            </Typography>

            <Button
              type="button"
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() =>
                push({
                  colorCode: "",
                  size: "",
                  frameFrontColor: "",
                  sku: "",
                  barcode: "",
                  price: "",
                  buyingPrice: "",
                  sellingPrice: "",
                  actions: "",
                  dbl: "",
                  templeLength: "",
                  launchSeason: "",
                  lensColor: "",
                  templeColor: "",
                  branchPricing: [],
                  images: [],
                })
              }
              sx={{
                height: 40,
                borderRadius: "8px",
                textTransform: "none",
                fontWeight: 700,
              }}
            >
              Add Variation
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
            <Box sx={{ minWidth: "1200px" }}>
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
                <Grid size={{ xs: 0.6 }} sx={{ textAlign: "center" }}>
                  S.NO
                </Grid>
                <Grid size={{ xs: 1.3 }} sx={{ textAlign: "center" }}>
                  COLOUR CODE
                </Grid>
                <Grid size={{ xs: 1.1 }} sx={{ textAlign: "center" }}>
                  SIZE
                </Grid>
                <Grid size={{ xs: 1.8 }} sx={{ textAlign: "center" }}>
                  FRAME FRONT COLOUR
                </Grid>
                <Grid size={{ xs: 1.4 }} sx={{ textAlign: "center" }}>
                  SKU
                </Grid>
                <Grid size={{ xs: 1.8 }} sx={{ textAlign: "center" }}>
                  BARCODE
                </Grid>
                <Grid size={{ xs: 1 }} sx={{ textAlign: "center" }}>
                  SRP
                </Grid>
                <Grid size={{ xs: 1.2 }} sx={{ textAlign: "center" }}>
                  BUYING PRICES
                </Grid>
                <Grid size={{ xs: 1.2 }} sx={{ textAlign: "center" }}>
                  SELLING PRICES
                </Grid>
                <Grid size={{ xs: 0.6 }} sx={{ textAlign: "center" }}>
                  ACTIONS
                </Grid>
              </Grid>

              {(formik.values.variations || []).length === 0 && (
                <Box
                  sx={{
                    textAlign: "center",
                    py: 3,
                    color: "#64748B",
                    fontSize: 13,
                    borderTop: "1px solid #E5E7EB",
                  }}
                >
                  No data available
                </Box>
              )}

              {(formik.values.variations || []).map(
                (item: FrameVariation, index) => (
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
                    <Grid size={{ xs: 0.6 }}>
                      <Typography sx={{ pt: 1.2, pl: 3, fontWeight: 600 }}>
                        {index + 1}
                      </Typography>
                    </Grid>

                    <Grid size={{ xs: 1.3 }}>
                      {variationField(index, item, "colorCode", "Colour Code")}
                    </Grid>

                    <Grid size={{ xs: 1.1 }}>
                      {variationField(index, item, "size", "Size")}
                    </Grid>

                    <Grid size={{ xs: 1.8 }}>
                      {variationField(
                        index,
                        item,
                        "frameFrontColor",
                        "Frame Front Colour"
                      )}
                    </Grid>

                    <Grid size={{ xs: 1.4 }}>
                      {variationField(index, item, "sku", "SKU")}
                    </Grid>

                    <Grid size={{ xs: 1.8 }}>
                      <TextField
                        fullWidth
                        name={`variations.${index}.barcode`}
                        value={(item as any).barcode || ""}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        placeholder="Barcode"
                        sx={fieldSx}
                        error={getError(index, "barcode").error}
                        helperText={getError(index, "barcode").helperText}
                        slotProps={{
                          input: {
                            endAdornment: (
                              <InputAdornment position="end">
                                <IconButton
                                  size="small"
                                  onClick={() =>
                                    formik.setFieldValue(
                                      `variations.${index}.barcode`,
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

                    <Grid size={{ xs: 1 }}>
                      {variationField(index, item, "price", "SRP")}
                    </Grid>

                    <Grid size={{ xs: 1.2 }}>
                      {variationField(index, item, "buyingPrice", "Buying")}
                    </Grid>

                    <Grid size={{ xs: 1.2 }}>
                      {variationField(index, item, "sellingPrice", "Selling")}
                    </Grid>

                    <Grid size={{ xs: 0.6 }}>
                      <IconButton
                        onClick={() => remove(index)}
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