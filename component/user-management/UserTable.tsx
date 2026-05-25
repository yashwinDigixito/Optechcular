"use client";

import {
  FONT_FAMILY,
  FONT_SIZE,
  FONT_WEIGHT,
  themeConfig,
} from "@/assets/constants";

import {
  User,
} from "@/assets/types";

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
  users: User[];
  setUserData: React.Dispatch<
    React.SetStateAction<User[]>
  >;
}

export default function UserTable({
  users,
  setUserData,
}: Props) {
  const router = useRouter();

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const paginatedUsers = users.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const columns = [
    {
      key: "fullName",
      label: "Full Name",
    },
    {
      key: "email",
      label: "Email",
    },
    {
      key: "phone",
      label: "Phone Number",
    },
    {
      key: "role",
      label: "Role",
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
    setUserData((prev) =>
      prev.map((user) =>
        user.id === id
          ? {
              ...user,
              status: value as
                | "Active"
                | "Inactive"
                | "Suspended",
            }
          : user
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
        rows={paginatedUsers}
        renderCell={(user, key) => {
          switch (key) {
            case "fullName":
              return (
                <Typography
                  sx={{
                    fontWeight: FONT_WEIGHT.BOLD,
                    color: themeConfig.colors.primary,
                    fontSize: "15px",
                    fontFamily: FONT_FAMILY.TABLE_BODY,
                  }}
                >
                  {user.fullName}
                </Typography>
              );

            case "email":
              return (
                <Typography
                  sx={{
                    color: "#475569",
                    fontSize: FONT_SIZE.TABLE_BODY,
                    fontFamily: FONT_FAMILY.TABLE_BODY,
                  }}
                >
                  {user.email}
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
                  {user.phone}
                </Typography>
              );

            case "role":
              return (
                <Typography
                  sx={{
                    fontWeight: FONT_WEIGHT.SEMI_BOLD,
                    color: "#0F172A",
                    fontSize: FONT_SIZE.TABLE_BODY,
                    fontFamily: FONT_FAMILY.TABLE_BODY,
                  }}
                >
                  {user.role}
                </Typography>
              );

            case "status":
              return (
                <StatusSelect
                  value={user.status}
                  options={[
                    "Active",
                    "Inactive",
                    "Suspended",
                  ]}
                  onChange={(value) =>
                    handleStatusChange(user.id, value)
                  }
                />
              );

            case "actions":
              return (
                <TableActions
                  onView={() =>
                    router.push(`/users/view/${user.id}`)
                  }
                  onEdit={() =>
                    router.push(`/users/edit/${user.id}`)
                  }
                />
              );

            default:
              return null;
          }
        }}
      />

      <CommonPagination
        count={users.length}
        page={page}
        rowsPerPage={rowsPerPage}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Box>
  );
}