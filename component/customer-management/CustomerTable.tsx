"use client";

import {
  FONT_FAMILY,
  FONT_SIZE,
  FONT_WEIGHT,
  themeConfig,
} from "@/assets/constants";

import { Customer } from "@/assets/types";
import CommonTable from "@/component/common/table/CommonTable";
import StatusSelect from "@/component/common/table/StatusSelect";
import TableActions from "@/component/common/table/TableActions";
import CommonPagination from "../common/table/Pagination";

import { Box, Chip, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface Props {
  customers: Customer[];
  setCustomerData: React.Dispatch<React.SetStateAction<Customer[]>>;
}

export default function CustomerTable({ customers, setCustomerData }: Props) {
  const router = useRouter();
  const { colors, borderRadius } = themeConfig;

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const paginatedCustomers = customers.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const columns = [
    { key: "customerName", label: "Customer Name" },
    { key: "customerType", label: "Customer Type" },
    { key: "phone", label: "Phone" },
    { key: "email", label: "Email" },
    { key: "location", label: "Location" },
    { key: "status", label: "Status", align: "center" as const },
    { key: "actions", label: "Actions", align: "center" as const },
  ];

  const handleStatusChange = (id: string, value: string) => {
    setCustomerData((prev) =>
      prev.map((customer) =>
        customer.id === id
          ? {
              ...customer,
              status: value,
            }
          : customer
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
        rows={paginatedCustomers}
        renderCell={(customer, key) => {
          switch (key) {
            case "customerName":
              return (
                <Typography
                  sx={{
                    fontWeight: FONT_WEIGHT.BOLD,
                    color: colors.primary,
                    fontSize: "15px",
                    fontFamily: FONT_FAMILY.TABLE_BODY,
                  }}
                >
                  {customer.customerName}
                </Typography>
              );

            case "customerType":
              return (
                <Chip
                  label={customer.customerType}
                  size="small"
                  sx={{
                    background:
                      customer.customerType === "Individual"
                        ? colors.primaryLight
                        : "#FDF4FF",
                    color:
                      customer.customerType === "Business"
                        ? colors.primary
                        : "#C026D3",
                    fontWeight: FONT_WEIGHT.BOLD,
                    borderRadius: borderRadius.small,
                    fontFamily: FONT_FAMILY.BODY,
                  }}
                />
              );

            case "phone":
              return (
                <Typography
                  sx={{
                    fontFamily: FONT_FAMILY.TABLE_BODY,
                    fontSize: FONT_SIZE.TABLE_BODY,
                    color: colors.textMain,
                  }}
                >
                  {customer.phone}
                </Typography>
              );

            case "email":
              return (
                <Typography
                  sx={{
                    color: colors.textMuted,
                    fontFamily: FONT_FAMILY.TABLE_BODY,
                    fontSize: FONT_SIZE.TABLE_BODY,
                  }}
                >
                  {customer.email}
                </Typography>
              );

            case "location":
              return (
                <Typography
                  sx={{
                    color: colors.textMuted,
                    fontFamily: FONT_FAMILY.TABLE_BODY,
                    fontSize: FONT_SIZE.TABLE_BODY,
                  }}
                >
                  {customer.city}, {customer.state}
                </Typography>
              );

            case "status":
              return (
                <StatusSelect
                  value={customer.status}
                  options={["Active", "Inactive"]}
                  onChange={(value) => handleStatusChange(customer.id, value)}
                />
              );

            case "actions":
              return (
                <TableActions
                  onView={() => router.push(`/customers/view/${customer.id}`)}
                  onEdit={() => router.push(`/customers/edit/${customer.id}`)}
                />
              );

            default:
              return null;
          }
        }}
      />

      <CommonPagination
        count={customers.length}
        page={page}
        rowsPerPage={rowsPerPage}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Box>
  );
}