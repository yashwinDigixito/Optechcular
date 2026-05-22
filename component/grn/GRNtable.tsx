"use client";

import {
  FONT_FAMILY,
  FONT_SIZE,
  FONT_WEIGHT,
} from "@/assets/constants";

import {
  GRN,
} from "@/assets/types";

import {
  formatDate,
} from "@/assets/utils";

import CommonTable from "@/component/common/table/CommonTable";

import StatusSelect from "@/component/common/table/StatusSelect";

import TableActions from "@/component/common/table/TableActions";

import {
  Typography,
} from "@mui/material";

import { useRouter } from "next/navigation";

interface Props {

  grnData: GRN[];

  setGrnData:
    React.Dispatch<
      React.SetStateAction<
        GRN[]
      >
    >;
}

export default function GRNTable({
  grnData,
  setGrnData,
}: Props) {

  const router =
    useRouter();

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
      align:
        "center" as const,
    },

    {
      key: "productType",
      label: "Product Type",
      align:
        "center" as const,
    },

    {
      key: "items",
      label: "Items",
      align:
        "center" as const,
    },

    {
      key: "amount",
      label: "Total Amount",
      align:
        "center" as const,
    },

    {
      key: "documentDate",
      label: "Date",
      align:
        "center" as const,
    },

    {
      key: "status",
      label: "Status",
      align:
        "center" as const,
    },

    {
      key: "actions",
      label: "Actions",
      align:
        "center" as const,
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

  return (
    <CommonTable
      columns={
        columns
      }
      rows={
        grnData
      }
      renderCell={(
        grn,
        key
      ) => {

        switch (key) {

          case "grnId":
            return (
              <Typography
                sx={{
                  color:
                    "#2563EB",

                  fontWeight:
                    FONT_WEIGHT.BOLD,

                  fontSize:
                    "15px",

                  fontFamily:
                    FONT_FAMILY.TABLE_BODY,
                }}
              >
                {
                  grn.grnId
                }
              </Typography>
            );

          case "vendorName":
            return (
              <Typography
                sx={{
                  color:
                    "#475569",

                  fontSize:
                    FONT_SIZE.TABLE_BODY,

                  fontFamily:
                    FONT_FAMILY.TABLE_BODY,
                }}
              >
                {
                  grn.vendorName
                }
              </Typography>
            );

          case "documentNo":
            return (
              <Typography
                sx={{
                  color:
                    "#0F172A",

                  fontWeight:
                    FONT_WEIGHT.MEDIUM,

                  fontSize:
                    FONT_SIZE.TABLE_BODY,

                  fontFamily:
                    FONT_FAMILY.TABLE_BODY,
                }}
              >
                {
                  grn.documentNo
                }
              </Typography>
            );

          case "productType":
            return (
              <Typography
                sx={{
                  color:
                    "#475569",

                  fontSize:
                    FONT_SIZE.TABLE_BODY,

                  fontFamily:
                    FONT_FAMILY.TABLE_BODY,
                }}
              >
                {
                  grn.productType
                }
              </Typography>
            );

          case "items":
            return (
              <Typography
                sx={{
                  fontWeight:
                    FONT_WEIGHT.BOLD,

                  color:
                    "#0F172A",

                  fontSize:
                    FONT_SIZE.TABLE_BODY,

                  fontFamily:
                    FONT_FAMILY.TABLE_BODY,
                }}
              >
                {
                  grn.grnItems
                    .length
                }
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
                  fontWeight:
                    FONT_WEIGHT.BOLD,

                  fontSize:
                    FONT_SIZE.TABLE_BODY,

                  fontFamily:
                    FONT_FAMILY.TABLE_BODY,

                  color:
                    "#0F172A",
                }}
              >
                ₹{" "}
                {total.toLocaleString()}
              </Typography>
            );

          case "documentDate":
            return (
              <Typography
                sx={{
                  color:
                    "#64748B",

                  fontWeight:
                    FONT_WEIGHT.MEDIUM,

                  fontSize:
                    FONT_SIZE.TABLE_BODY,

                  fontFamily:
                    FONT_FAMILY.TABLE_BODY,
                }}
              >
                {formatDate(
                  grn.documentDate
                )}
              </Typography>
            );

          case "status":
            return (
              <StatusSelect
                value={
                  grn.status
                }
                options={[
                  "Draft",
                  "Pending",
                  "Completed",
                  "Cancelled",
                ]}
                onChange={(
                  value
                ) =>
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
  );
}