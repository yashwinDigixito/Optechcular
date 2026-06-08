"use client";

import { Frame } from "@/assets/types";
import CommonTable from "@/component/common/table/CommonTable";
import CommonPagination from "@/component/common/table/Pagination";
import TableActions from "@/component/common/table/TableActions";

import {
  FONT_FAMILY,
  FONT_SIZE,
  FONT_WEIGHT,
} from "@/assets/constants";

import { Box, Chip, Typography } from "@mui/material";

import { useRouter } from "next/navigation";
import { formatDate } from "@/assets/utils";
import { useState } from "react";

interface Props {
  frames: Frame[];
  setFrameData: React.Dispatch<React.SetStateAction<Frame[]>>;
}

export default function FrameTable({ frames }: Props) {
  const router = useRouter();

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const paginatedFrames = frames.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const columns = [
    {
      key: "frame",
      label: "Frame",
    },
    {
      key: "brand",
      label: "Brand",
    },
    {
      key: "category",
      label: "Category",
    },
    {
      key: "gender",
      label: "Gender",
    },
    {
      key: "rimType",
      label: "Rim Type",
      align: "center" as const,
    },
    {
      key: "tax",
      label: "Tax",
      align: "center" as const,
    },
    {
      key: "price",
      label: "Price",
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

  const firstVariationPrice = (frame: Frame) => {
    const price = frame.variations?.[0]?.sellingPrice || frame.variations?.[0]?.price;

    if (price === "" || price === undefined || price === null) return "-";

    return `₹${Number(price).toLocaleString()}`;
  };

  return (
    <Box>
      <CommonTable
        columns={columns}
        rows={paginatedFrames}
        renderCell={(frame, key) => {
          switch (key) {
            case "frame":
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
                    {frame.modelNumber}
                  </Typography>

                  <Typography
                    sx={{
                      fontSize: FONT_SIZE.SMALL,
                      color: "#64748B",
                      fontFamily: FONT_FAMILY.TABLE_BODY,
                    }}
                  >
                    {frame.frameId || "-"}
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
                  {frame.brand}
                </Typography>
              );

            case "category":
              return (
                <Chip
                  label={frame.category}
                  sx={{
                    background: "#EFF6FF",
                    color: "#2563EB",
                    fontWeight: FONT_WEIGHT.SEMI_BOLD,
                    borderRadius: "8px",
                    fontFamily: FONT_FAMILY.BODY,
                  }}
                />
              );

            case "gender":
              return (
                <Typography
                  sx={{
                    color: "#475569",
                    fontWeight: FONT_WEIGHT.MEDIUM,
                    fontSize: FONT_SIZE.TABLE_BODY,
                    fontFamily: FONT_FAMILY.TABLE_BODY,
                  }}
                >
                  {frame.gender || "-"}
                </Typography>
              );

            case "rimType":
              return (
                <Chip
                  label={frame.rimType || "-"}
                  sx={{
                    background: "#F0FDF4",
                    color: "#16A34A",
                    fontWeight: FONT_WEIGHT.SEMI_BOLD,
                    borderRadius: "8px",
                    fontFamily: FONT_FAMILY.BODY,
                  }}
                />
              );

            case "tax":
              return (
                <Typography
                  sx={{
                    fontWeight: FONT_WEIGHT.BOLD,
                    fontSize: FONT_SIZE.TABLE_BODY,
                    fontFamily: FONT_FAMILY.TABLE_BODY,
                    color: "#0F172A",
                  }}
                >
                  {frame.tax !== "" && frame.tax !== undefined
                    ? `${frame.tax}%`
                    : "-"}
                </Typography>
              );

            case "price":
              return (
                <Typography
                  sx={{
                    fontWeight: FONT_WEIGHT.BOLD,
                    color: "#16A34A",
                    fontSize: FONT_SIZE.TABLE_BODY,
                    fontFamily: FONT_FAMILY.TABLE_BODY,
                  }}
                >
                  {firstVariationPrice(frame)}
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
                  {formatDate(frame.createdOn)}
                </Typography>
              );

            case "actions":
              return (
                <TableActions
                  onView={() => router.push(`/products/frames/view/${frame.id}`)}
                  onEdit={() => router.push(`/products/frames/edit/${frame.id}`)}
                />
              );

            default:
              return null;
          }
        }}
      />

      <CommonPagination
        count={frames.length}
        page={page}
        rowsPerPage={rowsPerPage}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Box>
  );
}