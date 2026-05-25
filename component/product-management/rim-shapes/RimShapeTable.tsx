"use client";

import { RimShape } from "@/assets/types";
import CommonTable from "@/component/common/table/CommonTable";
import CommonPagination from "@/component/common/table/Pagination";
import StatusSelect from "@/component/common/table/StatusSelect";
import TableActions from "@/component/common/table/TableActions";

import {
  FONT_FAMILY,
  FONT_SIZE,
  FONT_WEIGHT,
} from "@/assets/constants";

import {
  Box,
  Typography,
} from "@mui/material";

import { useRouter } from "next/navigation";
import { formatDate } from "@/assets/utils";
import { useState } from "react";

interface Props {
  rimShapes: RimShape[];
  setRimShapeData: React.Dispatch<
    React.SetStateAction<RimShape[]>
  >;
}

export default function RimShapeTable({
  rimShapes,
  setRimShapeData,
}: Props) {
  const router = useRouter();

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const paginatedRimShapes = rimShapes.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const columns = [
    {
      key: "shape",
      label: "Shape Name",
      
    },
    {
      key: "code",
      label: "Shape Code",
    },
    {
      key: "category",
      label: "Category",
    },
    {
      key: "applicableFor",
      label: "Applicable For",
    },
    {
      key: "products",
      label: "Products",
      align: "center" as const,
    },
    {
      key: "status",
      label: "Status",
      align: "center" as const,
    },
    {
      key: "createdOn",
      label: "Created On",
      align: "center" as const,
    },
    {
      key: "actions",
      label: "Actions",
      align: "center" as const,
    },
  ];

  const handleStatusChange = (
    id: string,
    value: string
  ) => {
    setRimShapeData((prev) =>
      prev.map((shape) =>
        shape.id === id
          ? {
              ...shape,
              status: value as
                | "Active"
                | "Inactive",
            }
          : shape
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
        rows={paginatedRimShapes}
        renderCell={(shape, key) => {
          switch (key) {
            case "shape":
              return (
                <Box>
                  <Typography
                    sx={{
                      fontWeight: FONT_WEIGHT.BOLD,
                      color: "#2563EB",
                      fontSize: "13px",
                      fontFamily: FONT_FAMILY.TABLE_BODY,
                    }}
                  >
                    {shape.shapeName}
                  </Typography>

                  
                </Box>
              );

            case "code":
              return (
                <Typography
                  sx={{
                    fontWeight: FONT_WEIGHT.SEMI_BOLD,
                    color: "#475569",
                    fontSize: FONT_SIZE.TABLE_BODY,
                    fontFamily: FONT_FAMILY.TABLE_BODY,
                  }}
                >
                  {shape.rimShapeCode}
                </Typography>
              );

            case "category":
              return (
                <Typography
                  sx={{
                    color: "#475569",
                    fontWeight: FONT_WEIGHT.MEDIUM,
                    fontSize: FONT_SIZE.TABLE_BODY,
                    fontFamily: FONT_FAMILY.TABLE_BODY,
                  }}
                >
                  {shape.shapeCategory}
                </Typography>
              );

            case "applicableFor":
              return (
                <Typography
                  sx={{
                    color: "#475569",
                    fontWeight: FONT_WEIGHT.MEDIUM,
                    fontSize: FONT_SIZE.TABLE_BODY,
                    fontFamily: FONT_FAMILY.TABLE_BODY,
                  }}
                >
                  {shape.applicableFor}
                </Typography>
              );

            case "products":
              return (
                <Typography
                  sx={{
                    fontWeight: FONT_WEIGHT.BOLD,
                    color: "#0F172A",
                    fontSize: FONT_SIZE.TABLE_BODY,
                    fontFamily: FONT_FAMILY.TABLE_BODY,
                  }}
                >
                  {shape.totalProducts}
                </Typography>
              );

            case "status":
              return (
                <StatusSelect
                  value={shape.status}
                  options={[
                    "Active",
                    "Inactive",
                  ]}
                  onChange={(value) =>
                    handleStatusChange(shape.id, value)
                  }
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
                  {formatDate(shape.createdOn)}
                </Typography>
              );

            case "actions":
              return (
                <TableActions
                  onView={() =>
                    router.push(`/products/rim-shapes/view/${shape.id}`)
                  }
                  onEdit={() =>
                    router.push(`/products/rim-shapes/edit/${shape.id}`)
                  }
                />
              );

            default:
              return null;
          }
        }}
      />

      <CommonPagination
        count={rimShapes.length}
        page={page}
        rowsPerPage={rowsPerPage}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Box>
  );
}