"use client";

import { FONT_FAMILY, FONT_SIZE, FONT_WEIGHT } from "@/assets/constants";
import { BrandGroup } from "@/assets/types";
import { formatDate } from "@/assets/utils";
import CommonTable from "@/component/common/table/CommonTable";
import CommonPagination from "@/component/common/table/Pagination";
import StatusSelect from "@/component/common/table/StatusSelect";
import TableActions from "@/component/common/table/TableActions";
import { Box, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface Props {
  groups: BrandGroup[];
  setGroupData: React.Dispatch<React.SetStateAction<BrandGroup[]>>;
}

export default function BrandGroupTable({ groups, setGroupData }: Props) {
  const router = useRouter();

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const paginatedGroups = groups.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const columns = [
    { key: "groupName", label: "Group Name" },
    { key: "groupType", label: "Group Type" },
    { key: "parentCategory", label: "Parent Category" },
    { key: "status", label: "Status", align: "center" as const },
    { key: "createdOn", label: "Created On", align: "center" as const },
    { key: "actions", label: "Actions", align: "center" as const },
  ];

  const handleStatusChange = (id: string, value: string) => {
    setGroupData((prev) =>
      prev.map((group) =>
        group.id === id
          ? {
              ...group,
              status: value as "Active" | "Inactive",
            }
          : group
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
        rows={paginatedGroups}
        renderCell={(group, key) => {
          switch (key) {
            case "groupName":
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
                    {group.groupName}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: FONT_SIZE.SMALL,
                      color: "#64748B",
                      fontFamily: FONT_FAMILY.TABLE_BODY,
                    }}
                  >
                    {group.groupId}
                  </Typography>
                </Box>
              );

            case "groupType":
              return (
                <Typography
                  sx={{
                    color: "#475569",
                    fontWeight: FONT_WEIGHT.SEMI_BOLD,
                    fontSize: FONT_SIZE.TABLE_BODY,
                    fontFamily: FONT_FAMILY.TABLE_BODY,
                  }}
                >
                  {group.groupType}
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
                  {group.parentCategory || "-"}
                </Typography>
              );

            case "status":
              return (
                <StatusSelect
                  value={group.status}
                  options={["Active", "Inactive"]}
                  onChange={(value) => handleStatusChange(group.id, value)}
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
                  {formatDate(group.createdOn)}
                </Typography>
              );

            case "actions":
              return (
                <TableActions
                  onView={() =>
                    router.push(`/products/brand-groups/view/${group.id}`)
                  }
                  onEdit={() =>
                    router.push(`/products/brand-groups/edit/${group.id}`)
                  }
                />
              );

            default:
              return null;
          }
        }}
      />

      <CommonPagination
        count={groups.length}
        page={page}
        rowsPerPage={rowsPerPage}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Box>
  );
}