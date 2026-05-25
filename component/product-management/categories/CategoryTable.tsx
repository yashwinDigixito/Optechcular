"use client";

import { Category } from "@/assets/types";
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

interface CategoryTableProps {
  categories: Category[];
  setCategoryData: React.Dispatch<React.SetStateAction<Category[]>>;
}

export default function CategoryTable({
  categories,
  setCategoryData,
}: CategoryTableProps) {
  const router = useRouter();

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const paginatedCategories = categories.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const columns = [
    { key: "category", label: "Category" },
    { key: "categoryType", label: "Category Type" },
    { key: "parentCategory", label: "Parent Category" },
    { key: "status", label: "Status", align: "center" as const },
    { key: "createdOn", label: "Created On", align: "center" as const },
    { key: "actions", label: "Actions", align: "center" as const },
  ];

  const handleStatusChange = (id: string, value: string) => {
    setCategoryData((prev) =>
      prev.map((category) =>
        category.id === id
          ? {
              ...category,
              status: value as "Active" | "Inactive",
            }
          : category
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
        rows={paginatedCategories}
        renderCell={(category, key) => {
          switch (key) {
            case "category":
              return (
                <Typography
                  sx={{
                    fontWeight: FONT_WEIGHT.BOLD,
                    color: "#2563EB",
                    fontSize: "15px",
                    fontFamily: FONT_FAMILY.TABLE_BODY,
                  }}
                >
                  {category.categoryName}
                </Typography>
              );

            case "categoryType":
              return (
                <Typography
                  sx={{
                    color: "#475569",
                    fontWeight: FONT_WEIGHT.SEMI_BOLD,
                    fontSize: FONT_SIZE.TABLE_BODY,
                    fontFamily: FONT_FAMILY.TABLE_BODY,
                  }}
                >
                  {category.categoryType}
                </Typography>
              );

            case "parentCategory":
              return (
                <Typography
                  sx={{
                    color: "#475569",
                    fontSize: FONT_SIZE.TABLE_BODY,
                    fontFamily: FONT_FAMILY.TABLE_BODY,
                  }}
                >
                  {category.parentCategory || "-"}
                </Typography>
              );

            case "status":
              return (
                <StatusSelect
                  value={category.status}
                  options={["Active", "Inactive"]}
                  onChange={(value) => handleStatusChange(category.id, value)}
                />
              );

            case "createdOn":
              return (
                <Typography
                  sx={{
                    color: "#64748B",
                    fontWeight: FONT_WEIGHT.MEDIUM,
                    fontSize: FONT_SIZE.TABLE_BODY,
                    fontFamily: FONT_FAMILY.TABLE_BODY,
                  }}
                >
                  {formatDate(category.createdOn)}
                </Typography>
              );

            case "actions":
              return (
                <TableActions
                  onView={() =>
                    router.push(`/products/categories/view/${category.id}`)
                  }
                  onEdit={() =>
                    router.push(`/products/categories/edit/${category.id}`)
                  }
                />
              );

            default:
              return null;
          }
        }}
      />

      <CommonPagination
        count={categories.length}
        page={page}
        rowsPerPage={rowsPerPage}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Box>
  );
}