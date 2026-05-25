"use client";

import {
  FONT_FAMILY,
  FONT_SIZE,
  FONT_WEIGHT,
} from "@/assets/constants";

import { LedgerGroup } from "@/assets/types";
import { formatDate } from "@/assets/utils";
import CommonTable from "@/component/common/table/CommonTable";
import CommonPagination from "@/component/common/table/Pagination";
import StatusSelect from "@/component/common/table/StatusSelect";
import TableActions from "@/component/common/table/TableActions";

import { Box, Typography } from "@mui/material";
import { useRouter } from "next/navigation";
import { useState } from "react";

interface Props {
  ledgerGroups: LedgerGroup[];
  setLedgerGroupData: React.Dispatch<React.SetStateAction<LedgerGroup[]>>;
}

export default function LedgerGroupTable({
  ledgerGroups,
  setLedgerGroupData,
}: Props) {
  const router = useRouter();

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const paginatedLedgerGroups = ledgerGroups.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const columns = [
    { key: "groupName", label: "Group Name" },
    { key: "createdAt", label: "Created At", align: "center" as const },
    { key: "notes", label: "Notes" },
    { key: "status", label: "Status", align: "center" as const },
    { key: "actions", label: "Actions", align: "center" as const },
  ];

  const handleStatusChange = (id: string, value: string) => {
    setLedgerGroupData((prev) =>
      prev.map((ledger) =>
        ledger.id === id
          ? {
              ...ledger,
              status: value as "Active" | "Inactive",
            }
          : ledger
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
        rows={paginatedLedgerGroups}
        renderCell={(ledger, key) => {
          switch (key) {
            case "groupName":
              return (
                <Typography
                  sx={{
                    color: "#2563EB",
                    fontWeight: FONT_WEIGHT.BOLD,
                    fontSize: "15px",
                    fontFamily: FONT_FAMILY.TABLE_BODY,
                  }}
                >
                  {ledger.groupName}
                </Typography>
              );

            case "createdAt":
              return (
                <Typography
                  sx={{
                    color: "#64748B",
                    fontWeight: FONT_WEIGHT.MEDIUM,
                    fontSize: FONT_SIZE.TABLE_BODY,
                    fontFamily: FONT_FAMILY.TABLE_BODY,
                  }}
                >
                  {formatDate(ledger.createdAt)}
                </Typography>
              );

            case "notes":
              return (
                <Typography
                  sx={{
                    color: "#475569",
                    fontSize: FONT_SIZE.TABLE_BODY,
                    fontFamily: FONT_FAMILY.TABLE_BODY,
                    maxWidth: "250px",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {ledger.notes}
                </Typography>
              );

            case "status":
              return (
                <StatusSelect
                  value={ledger.status}
                  options={["Active", "Inactive"]}
                  onChange={(value) => handleStatusChange(ledger.id, value)}
                />
              );

            case "actions":
              return (
                <TableActions
                  onView={() =>
                    router.push(`/ledger-groups/view/${ledger.id}`)
                  }
                  onEdit={() =>
                    router.push(`/ledger-groups/edit/${ledger.id}`)
                  }
                />
              );

            default:
              return null;
          }
        }}
      />

      <CommonPagination
        count={ledgerGroups.length}
        page={page}
        rowsPerPage={rowsPerPage}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Box>
  );
}