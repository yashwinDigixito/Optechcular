"use client";

import {
  FONT_FAMILY,
  FONT_SIZE,
  FONT_WEIGHT,
} from "@/assets/constants";

import { GRN } from "@/assets/types";

import { formatDate } from "@/assets/utils";

import CommonTable from "@/component/common/table/CommonTable";
import CommonPagination from "@/component/common/table/Pagination";
import StatusSelect from "@/component/common/table/StatusSelect";
import TableActions from "@/component/common/table/TableActions";

import {
  Box,
  Typography,
} from "@mui/material";

import { useRouter } from "next/navigation";
import { useState } from "react";

interface Props {
  grnData: GRN[];

  setGrnData:
    React.Dispatch<
      React.SetStateAction<GRN[]>
    >;
}

export default function GRNTable({
  grnData,
  setGrnData,
}: Props) {

  const router = useRouter();

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const paginatedGrnData = grnData.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const columns = [
    {
      key: "grnId",
      label: "GRN ID",
    },

    {
      key: "vendorName",
      label: "Vendor",
    },

    {
      key: "documentNo",
      label: "Document No",
      
    },

    {
      key: "productType",
      label: "Product Type",
      
    },

    {
      key: "items",
      label: "Items",
      align: "center" as const,
    },

    {
      key: "amount",
      label: "Total Amount",
      align: "center" as const,
    },

    {
      key: "documentDate",
      label: "Date",
      align: "center" as const,
    },

    {
      key: "status",
      label: "Status",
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

    setGrnData(
      (prev) =>
        prev.map(
          (grn) =>
            grn.id === id
              ? {
                  ...grn,
                  status:
                    value as
                      | "Draft"
                      | "Pending"
                      | "Completed"
                      | "Cancelled",
                }
              : grn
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

  const formatAmount = (value: number | string) => {
  const numberValue = Number(value || 0);

  return new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 2,
  }).format(numberValue);
};

  return (
    <Box>
      <CommonTable
        columns={columns}
        rows={paginatedGrnData}
        renderCell={(grn, key) => {

          switch (key) {

            case "grnId":
              return (
                <Typography
                  sx={{
                    color: "#2563EB",
                    fontWeight: FONT_WEIGHT.BOLD,
                    fontSize: "15px",
                    fontFamily: FONT_FAMILY.TABLE_BODY,
                  }}
                >
                  {grn.grnId}
                </Typography>
              );

            case "vendorName":
              return (
                <Typography
                  sx={{
                    color: "#475569",
                    fontSize: FONT_SIZE.TABLE_BODY,
                    fontFamily: FONT_FAMILY.TABLE_BODY,
                  }}
                >
                  {grn.vendorName}
                </Typography>
              );

            case "documentNo":
              return (
                <Typography
                  sx={{
                    color: "#0F172A",
                    fontWeight: FONT_WEIGHT.MEDIUM,
                    fontSize: FONT_SIZE.TABLE_BODY,
                    fontFamily: FONT_FAMILY.TABLE_BODY,
                  }}
                >
                  {grn.documentNo}
                </Typography>
              );

            case "productType":
              return (
                <Typography
                  sx={{
                    color: "#475569",
                    fontSize: FONT_SIZE.TABLE_BODY,
                    fontFamily: FONT_FAMILY.TABLE_BODY,
                  }}
                >
                  {grn.productType}
                </Typography>
              );

            case "items":
              return (
                <Typography
                  sx={{
                    fontWeight: FONT_WEIGHT.BOLD,
                    color: "#0F172A",
                    fontSize: FONT_SIZE.TABLE_BODY,
                    fontFamily: FONT_FAMILY.TABLE_BODY,
                  }}
                >
                  {grn.grnItems.length}
                </Typography>
              );

            case "amount":

              const total =
                grn.grnItems.reduce(
                  (
                    sum,
                    item
                  ) =>
                    sum +
                    item.totalAmount,
                  0
                );

              return (
                <Typography
                  sx={{
                    fontWeight: FONT_WEIGHT.BOLD,
                    fontSize: FONT_SIZE.TABLE_BODY,
                    fontFamily: FONT_FAMILY.TABLE_BODY,
                    color: "#0F172A",
                  }}
                >
                  ₹ {formatAmount(total)}
                </Typography>
              );

            case "documentDate":
              return (
                <Typography
                  sx={{
                    color: "#64748B",
                    fontWeight: FONT_WEIGHT.MEDIUM,
                    fontSize: FONT_SIZE.TABLE_BODY,
                    fontFamily: FONT_FAMILY.TABLE_BODY,
                  }}
                >
                  {formatDate(grn.documentDate)}
                </Typography>
              );

            case "status":
              return (
                <StatusSelect
                  value={grn.status}
                  options={[
                    "Draft",
                    "Pending",
                    "Completed",
                    "Cancelled",
                  ]}
                  onChange={(value) =>
                    handleStatusChange(
                      grn.id,
                      value
                    )
                  }
                />
              );

            case "actions":
              return (
                <TableActions
                  onView={() =>
                    router.push(
                      `/grn/view/${grn.id}`
                    )
                  }
                  onEdit={() =>
                    router.push(
                      `/grn/edit/${grn.id}`
                    )
                  }
                />
              );

            default:
              return null;
          }
        }}
      />

      <CommonPagination
        count={grnData.length}
        page={page}
        rowsPerPage={rowsPerPage}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Box>
  );
}