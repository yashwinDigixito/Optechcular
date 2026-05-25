"use client";

import {
  FONT_FAMILY,
  FONT_SIZE,
  themeConfig,
} from "@/assets/constants";

import { Box, TablePagination } from "@mui/material";

interface Props {
  count: number;
  page: number;
  rowsPerPage: number;
  onPageChange: (
    event: React.MouseEvent<HTMLButtonElement> | null,
    newPage: number
  ) => void;
  onRowsPerPageChange: (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
}

export default function CommonPagination({
  count,
  page,
  rowsPerPage,
  onPageChange,
  onRowsPerPageChange,
}: Props) {
  const { colors } = themeConfig;

  return (
    <Box
      sx={{
        mt: 2,
        display: "flex",
        justifyContent: "flex-end",
        borderTop: `1px solid ${colors.border}`,
      }}
    >
      <TablePagination
        component="div"
        count={count}
        page={page}
        rowsPerPage={rowsPerPage}
        onPageChange={onPageChange}
        onRowsPerPageChange={onRowsPerPageChange}
        rowsPerPageOptions={[5, 10, 25, 50]}
        sx={{
          fontFamily: FONT_FAMILY.BODY,

          "& .MuiTablePagination-selectLabel": {
            fontFamily: FONT_FAMILY.BODY,
            fontSize: FONT_SIZE.BODY,
            color: colors.textSecondary,
          },

          "& .MuiTablePagination-displayedRows": {
            fontFamily: FONT_FAMILY.BODY,
            fontSize: FONT_SIZE.BODY,
            color: colors.textSecondary,
          },

          "& .MuiTablePagination-select": {
            fontFamily: FONT_FAMILY.BODY,
            fontSize: FONT_SIZE.BODY,
          },

          "& .MuiIconButton-root": {
            borderRadius: "10px",
          },
        }}
      />
    </Box>
  );
}