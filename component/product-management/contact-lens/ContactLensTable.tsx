"use client";

import { ContactLens } from "@/assets/types";
import CommonTable from "@/component/common/table/CommonTable";
import CommonPagination from "@/component/common/table/Pagination";
import TableActions from "@/component/common/table/TableActions";

import {
  FONT_FAMILY,
  FONT_SIZE,
  FONT_WEIGHT,
} from "@/assets/constants";

import {
  Box,
  Chip,
  Typography,
} from "@mui/material";

import { useRouter } from "next/navigation";
import { formatDate } from "@/assets/utils";
import { useState } from "react";

interface Props {
  contactLenses: ContactLens[];
  setContactLensData: React.Dispatch<
    React.SetStateAction<ContactLens[]>
  >;
}

export default function ContactLensTable({
  contactLenses,
}: Props) {
  const router = useRouter();

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const paginatedContactLenses = contactLenses.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const columns = [
    {
      key: "productName",
      label: "Product Name",
    },
    {
      key: "brand",
      label: "Brand",
    },
    {
      key: "powerType",
      label: "Power Type",
    },
    {
      key: "modality",
      label: "Modality",
    },
    {
      key: "productType",
      label: "Product Type",
      align: "center" as const,
    },
    {
      key: "mrp",
      label: "MRP",
      align: "center" as const,
    },
    {
      key: "sellingPriceAll",
      label: "Selling Price",
      align: "center" as const,
    },
   
    {
      key: "created",
      label: "Created",
      align: "center" as const,
    },
    {
      key: "actions",
      label: "Actions",
      align: "center" as const,
    },
  ];

  const handleChangePage = (
    event: React.MouseEvent<HTMLButtonElement> | null,
    newPage: number
  ) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const formatPrice = (value: number | "" | undefined) => {
    if (value === "" || value === undefined || value === null) return "-";
    return `₹${Number(value).toLocaleString()}`;
  };

  return (
    <Box>
      <CommonTable
        columns={columns}
        rows={paginatedContactLenses}
        renderCell={(lens, key) => {
          switch (key) {
            case "productName":
              return (
                <Box>
                  <Typography
                    sx={{
                      fontWeight: FONT_WEIGHT.BOLD,
                      color: "#2563EB",
                      fontSize: "15px",
                      fontFamily: FONT_FAMILY.TABLE_BODY,
                    }}
                  >
                    {lens.productName}
                  </Typography>

                  <Typography
                    sx={{
                      color: "#64748B",
                      fontWeight: FONT_WEIGHT.MEDIUM,
                      fontSize: "12px",
                      fontFamily: FONT_FAMILY.TABLE_BODY,
                      mt: 0.5,
                    }}
                  >
                    BC: {lens.baseCurve || "-"} | DIA:{" "}
                    {lens.diameter || "-"}
                  </Typography>
                </Box>
              );

            case "brand":
              return (
                <Typography
                  sx={{
                    color: "#0F172A",
                    fontWeight: FONT_WEIGHT.SEMI_BOLD,
                    fontSize: FONT_SIZE.TABLE_BODY,
                    fontFamily: FONT_FAMILY.TABLE_BODY,
                  }}
                >
                  {lens.brand}
                </Typography>
              );

            case "powerType":
              return (
                <Chip
                  label={lens.powerType || "-"}
                  sx={{
                    background: "#EFF6FF",
                    color: "#2563EB",
                    fontWeight: FONT_WEIGHT.SEMI_BOLD,
                    borderRadius: "8px",
                    fontFamily: FONT_FAMILY.BODY,
                  }}
                />
              );

            case "modality":
              return (
                <Typography
                  sx={{
                    color: "#475569",
                    fontWeight: FONT_WEIGHT.MEDIUM,
                    fontSize: FONT_SIZE.TABLE_BODY,
                    fontFamily: FONT_FAMILY.TABLE_BODY,
                  }}
                >
                  {lens.modality || "-"}
                </Typography>
              );

            case "productType":
              return (
                <Chip
                  label={lens.productType || "-"}
                  sx={{
                    background: "#F0FDF4",
                    color: "#16A34A",
                    fontWeight: FONT_WEIGHT.SEMI_BOLD,
                    borderRadius: "8px",
                    fontFamily: FONT_FAMILY.BODY,
                  }}
                />
              );

            case "mrp":
              return (
                <Typography
                  sx={{
                    fontWeight: FONT_WEIGHT.BOLD,
                    color: "#0F172A",
                    fontSize: FONT_SIZE.TABLE_BODY,
                    fontFamily: FONT_FAMILY.TABLE_BODY,
                  }}
                >
                  {formatPrice(lens.mrp)}
                </Typography>
              );

            case "sellingPriceAll":
              return (
                <Typography
                  sx={{
                    fontWeight: FONT_WEIGHT.BOLD,
                    color: "#16A34A",
                    fontSize: FONT_SIZE.TABLE_BODY,
                    fontFamily: FONT_FAMILY.TABLE_BODY,
                  }}
                >
                  {formatPrice(lens.sellingPriceAll)}
                </Typography>
              );

           

            case "created":
              return (
                <Typography
                  sx={{
                    color: "#64748B",
                    fontWeight: FONT_WEIGHT.MEDIUM,
                    fontSize: FONT_SIZE.TABLE_BODY,
                    fontFamily: FONT_FAMILY.TABLE_BODY,
                  }}
                >
                  {formatDate(lens.createdOn)}
                </Typography>
              );

            case "actions":
              return (
                <TableActions
                  onView={() =>
                    router.push(`/products/contact-lens/view/${lens.id}`)
                  }
                  onEdit={() =>
                    router.push(`/products/contact-lens/edit/${lens.id}`)
                  }
                />
              );

            default:
              return null;
          }
        }}
      />

      <CommonPagination
        count={contactLenses.length}
        page={page}
        rowsPerPage={rowsPerPage}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Box>
  );
}