export const fieldSx = {
  marginBottom: "12px", 

  "& .MuiOutlinedInput-root": {
    borderRadius: "8px",
    backgroundColor: "#fff",
    fontSize: "15px",

    "& input": {
      fontWeight: 400,
      color: "#111827",

      "&:-webkit-autofill": {
        WebkitBoxShadow: "0 0 0 1000px white inset !important",
        WebkitTextFillColor: "#111827 !important",
        transition: "background-color 5000s ease-in-out 0s",
      },
    },

    "& textarea": {
      fontWeight: 400,
      color: "#111827",
    },
  },

  "& .MuiOutlinedInput-root:not(.MuiInputBase-multiline)": {
    height: 42,
  },

  "& .MuiInputLabel-root": {
    fontSize: "14px",
    fontWeight: 600,
  },

  "& .MuiInputLabel-root:not(.MuiInputLabel-shrink)": {
    transform: "translate(14px, 11px) scale(1)", 
  },

  "& .MuiInputLabel-root.MuiInputLabel-shrink": {
    transform: "translate(14px, -9px) scale(0.90)", 
  },

  "& .MuiOutlinedInput-root fieldset legend": {
    fontSize: "0.90em", 
  },

  "& .MuiInputLabel-root.Mui-error": {
    color: "#DC2626",
    fontWeight: 700,
  },

  "& .MuiOutlinedInput-root.Mui-error fieldset": {
    borderWidth: "1.5px",
    borderColor: "#DC2626",
  },

  "& .MuiSelect-select": {
    fontWeight: 400,
    color: "#111827",
  },

  "& .MuiFormHelperText-root": {
    position: "absolute",
    bottom: "-24px", 
    marginLeft: 0,
    fontSize: "13px",
    left: "14px",
    fontWeight: 500,
    color: "#DC2626",
  },
};