"use client";

import {
  FONT_FAMILY,
  FONT_SIZE,
  FONT_WEIGHT,
} from "@/assets/constants";

import {
  grnData as initialData,
} from "@/assets/genericdata";

import {
  GRN,
} from "@/assets/types";

import AddIcon from "@mui/icons-material/Add";

import {
  Box,
  Button,
  Typography,
} from "@mui/material";

import { useRouter } from "next/navigation";

import {
  useState,
} from "react";
import GRNTable from "./GRNtable";
import GRNFilters from "./GRNFilters";




export default function GRNManagementPage() {

  const router =
    useRouter();

  const [
    search,
    setSearch,
  ] = useState("");

  const [
    status,
    setStatus,
  ] = useState("");

  const [
    dateRange,
    setDateRange,
  ] = useState("");

  const [
    fromDate,
    setFromDate,
  ] = useState("");

  const [
    grnData,
    setGrnData,
  ] = useState<
    GRN[]
  >(initialData);

  const grnCount = {

    all:
      grnData.length,

    completed:
      grnData.filter(
        (grn) =>
          grn.status ===
          "Completed"
      ).length,

    pending:
      grnData.filter(
        (grn) =>
          grn.status ===
          "Pending"
      ).length,

    cancelled:
      grnData.filter(
        (grn) =>
          grn.status ===
          "Cancelled"
      ).length,
  };

  const filteredGRN =
    grnData.filter(
      (grn) => {

        const matchesSearch =
          !search ||

          grn.vendorName
            .toLowerCase()
            .includes(
              search.toLowerCase()
            ) ||

          grn.grnId
            .toLowerCase()
            .includes(
              search.toLowerCase()
            );

        const matchesStatus =
          status
            ? grn.status ===
              status
            : true;

        const grnDate =
          new Date(
            grn.documentDate
          );

        const matchesDate =
          fromDate
            ? grnDate.toDateString() ===
              new Date(
                fromDate
              ).toDateString()
            : true;

        return (
          matchesSearch &&
          matchesStatus &&
          matchesDate
        );
      }
    );

  return (
    <Box
      sx={{
        p: 3,

        minHeight:
          "100vh",

        background:
          "#F8FAFC",
      }}
    >
      <Box
        sx={{
          maxWidth:
            "100%",

          mx: "auto",
        }}
      >
        <Box
          sx={{
            display:
              "flex",

            justifyContent:
              "space-between",

            alignItems:
              "center",

            mb: 3,

            px: 1,

            flexWrap:
              "wrap",

            gap: 2,
          }}
        >
          <Typography
            sx={{
              fontFamily:
                FONT_FAMILY.HEADING,

              fontSize:
                FONT_SIZE.PAGE_HEADING,

              fontWeight:
                FONT_WEIGHT.BOLD,

              color:
                "#0F172A",

              lineHeight:
                1.2,
            }}
          >
            GRN Management
          </Typography>

          <Button
            variant="contained"

            startIcon={
              <AddIcon />
            }

            onClick={() =>
              router.push(
                "/grn/add"
              )
            }

            sx={{
              borderRadius:
                "14px",

              px: 3,

              height:
                "50px",

              textTransform:
                "none",

              fontFamily:
                FONT_FAMILY.BUTTON,

              fontWeight:
                FONT_WEIGHT.BOLD,

              boxShadow:
                "none",
            }}
          >
            Add Product
          </Button>
        </Box>

        <Box
          sx={{
            background:
              "#FFFFFF",

            border:
              "1px solid #E2E8F0",

            borderRadius:
              "24px",

            overflow:
              "hidden",
          }}
        >
          <GRNFilters
            search={
              search
            }
            setSearch={
              setSearch
            }
            status={
              status
            }
            setStatus={
              setStatus
            }
            dateRange={
              dateRange
            }
            setDateRange={
              setDateRange
            }
            fromDate={
              fromDate
            }
            setFromDate={
              setFromDate
            }
            grnCount={
              grnCount
            }
          />

          <Box
            sx={{
              p: 3,
            }}
          >
            {(
              search ||
              status ||
              fromDate ||
              dateRange
            ) && (
              <Typography
                sx={{
                  mb: 2,

                  color:
                    "#475569",

                  fontWeight:
                    500,

                  fontFamily:
                    FONT_FAMILY.BODY,
                }}
              >
                {
                  filteredGRN.length
                }{" "}
                results found
              </Typography>
            )}

            <GRNTable
              grnData={
                filteredGRN
              }
              setGrnData={
                setGrnData
              }
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}