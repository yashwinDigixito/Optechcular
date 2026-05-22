"use client";

import { Box } from "@mui/material";

import { useParams } from "next/navigation";

import EditGRNForm from "@/component/grn/EditGRNForm";

import { grnData } from "@/assets/genericdata";

export default function EditGRNPage() {

  const params = useParams();

  const grn = grnData.find(
    (item) =>
      item.id === params.id
  );

  if (!grn) {
    return (
      <Box sx={{ p: 3 }}>
        GRN not found
      </Box>
    );
  }

  return (
    <EditGRNForm
      grn={grn}
    />
  );
}