"use client";

import { Brand } from "@/assets/types";
import CommonTable from "@/component/common/table/CommonTable";
import CommonPagination from "@/component/common/table/Pagination";
import StatusSelect from "@/component/common/table/StatusSelect";
import TableActions from "@/component/common/table/TableActions";

import {
  FONT_FAMILY,
  FONT_SIZE,
  FONT_WEIGHT,
} from "@/assets/constants";

import { Box, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import { formatDate } from "@/assets/utils";
import { useState } from "react";

interface BrandTableProps {
  brands: Brand[];
  setBrandData: React.Dispatch<React.SetStateAction<Brand[]>>;
}

export default function BrandTable({
  brands,
  setBrandData,
}: BrandTableProps) {
  const router = useRouter();

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const paginatedBrands = brands.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const columns = [
    { key: "brand", label: "Brand" },
    { key: "category", label: "Category" },
    { key: "brandGroup", label: "Brand Group" },
    { key: "phone", label: "Phone" },
    { key: "status", label: "Status", align: "center" as const },
    { key: "created", label: "Created", align: "center" as const },
    { key: "actions", label: "Actions", align: "center" as const },
  ];

  const handleStatusChange = (id: string, value: string) => {
    setBrandData((prev) =>
      prev.map((brand) =>
        brand.id === id
          ? {
              ...brand,
              status: value as "Active" | "Inactive",
            }
          : brand
      )
    );
  };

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

  return (
    <Box>
      <CommonTable
        columns={columns}
        rows={paginatedBrands}
        renderCell={(brand, key) => {
          switch (key) {
            case "brand":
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
                    {brand.brandName}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: FONT_SIZE.SMALL,
                      color: "#64748B",
                      fontFamily: FONT_FAMILY.TABLE_BODY,
                    }}
                  >
                    {brand.brandId}
                  </Typography>
                </Box>
              );

            case "category":
              return (
                <Typography
                  sx={{
                    color: "#475569",
                    fontWeight: FONT_WEIGHT.SEMI_BOLD,
                    fontSize: FONT_SIZE.TABLE_BODY,
                    fontFamily: FONT_FAMILY.TABLE_BODY,
                  }}
                >
                  {brand.category || "-"}
                </Typography>
              );

            case "brandGroup":
              return (
                <Typography
                  sx={{
                    color: "#0F172A",
                    fontWeight: FONT_WEIGHT.SEMI_BOLD,
                    fontSize: FONT_SIZE.TABLE_BODY,
                    fontFamily: FONT_FAMILY.TABLE_BODY,
                  }}
                >
                  {brand.brandGroup || "-"}
                </Typography>
              );

            case "phone":
              return (
                <Typography
                  sx={{
                    color: "#475569",
                    fontSize: FONT_SIZE.TABLE_BODY,
                    fontFamily: FONT_FAMILY.TABLE_BODY,
                  }}
                >
                  {brand.phone}
                </Typography>
              );

            case "status":
              return (
                <StatusSelect
                  value={brand.status}
                  options={["Active", "Inactive"]}
                  onChange={(value) => handleStatusChange(brand.id, value)}
                />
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
                  {formatDate(brand.createdDate)}
                </Typography>
              );

            case "actions":
              return (
                <TableActions
                  onView={() => router.push(`/products/brands/view/${brand.id}`)}
                  onEdit={() => router.push(`/products/brands/edit/${brand.id}`)}
                />
              );

            default:
              return null;
          }
        }}
      />

      <CommonPagination
        count={brands.length}
        page={page}
        rowsPerPage={rowsPerPage}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Box>
  );
}