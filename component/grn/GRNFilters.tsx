"use client";

import SearchIcon from "@mui/icons-material/Search";
import {
  Autocomplete,
  Badge,
  Box,
  InputAdornment,
  Tab,
  Tabs,
  TextField,
  Typography,
} from "@mui/material";

interface Props {
  search: string;
  setSearch: (value: string) => void;

  status: string;
  setStatus: (value: string) => void;

  dateRange: string;
  setDateRange: (value: string) => void;

  fromDate: string;
  setFromDate: (value: string) => void;

  grnCount?: {
    all: number;
    completed: number;
    pending: number;
    cancelled: number;
  };
}

export default function GRNFilters({
  search,
  setSearch,
  status,
  setStatus,
  dateRange,
  setDateRange,
  fromDate,
  setFromDate,
  grnCount,
}: Props) {
  const tabs = [
    {
      label: "All",
      value: "",
      count: grnCount?.all || 0,
    },
    {
      label: "Completed",
      value: "Completed",
      count: grnCount?.completed || 0,
    },
    {
      label: "Pending",
      value: "Pending",
      count: grnCount?.pending || 0,
    },
    {
      label: "Cancelled",
      value: "Cancelled",
      count: grnCount?.cancelled || 0,
    },
  ];

  const getActiveColor = (value: string) => {
    switch (value) {
      case "Completed":
        return "#16A34A";
      case "Pending":
        return "#F59E0B";
      case "Cancelled":
        return "#DC2626";
      default:
        return "#0F172A";
    }
  };

  return (
    <Box>
      <Box
        sx={{
          px: 3,
          pt: 2,
          borderBottom: "1px solid #E2E8F0",
        }}
      >
        <Tabs
          value={status}
          onChange={(_, value) => setStatus(value)}
          sx={{
            minHeight: "54px",

            "& .MuiTabs-indicator": {
              height: "3px",
              borderRadius: "999px",
              background: getActiveColor(status),
            },
          }}
        >
          {tabs.map((tab) => (
            <Tab
              key={tab.label}
              value={tab.value}
              disableRipple
              label={
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                  }}
                >
                  <Typography
                    sx={{
                      textTransform: "none",
                      fontWeight: 600,
                      color:
                        status === tab.value
                          ? getActiveColor(tab.value)
                          : "#64748B",
                      fontSize: "15px",
                    }}
                  >
                    {tab.label}
                  </Typography>

                  <Badge
                    badgeContent={tab.count}
                    sx={{
                      "& .MuiBadge-badge": {
                        position: "static",
                        transform: "none",
                        background:
                          status === tab.value
                            ? getActiveColor(tab.value)
                            : "#F1F5F9",
                        color:
                          status === tab.value ? "#FFFFFF" : "#475569",
                        borderRadius: "8px",
                        minWidth: "24px",
                        height: "24px",
                        fontWeight: 700,
                        fontSize: "12px",
                      },
                    }}
                  />
                </Box>
              }
              sx={{
                minHeight: "54px",
                px: 0,
                mr: 5,
              }}
            />
          ))}
        </Tabs>
      </Box>

      <Box
        sx={{
          p: 3,
          display: "flex",
          gap: 2,
          flexWrap: "wrap",
          borderBottom: "1px solid #E2E8F0",
        }}
      >
        <Autocomplete
          options={[
            "Today",
            "Last 7 Days",
            "Last 30 Days",
            "This Month",
            "This Year",
          ]}
          value={dateRange || null}
          onChange={(_, value) => setDateRange(value || "")}
          sx={{
            minWidth: "220px",

            "& .MuiOutlinedInput-root": {
              borderRadius: "16px",
              background: "#FFFFFF",
              height: "56px",
            },
          }}
          renderInput={(params) => (
            <TextField {...params} label="Date Range" />
          )}
        />

        <TextField
          type="date"
          value={fromDate}
          onChange={(e) => setFromDate(e.target.value)}
          sx={{
            minWidth: "220px",

            "& .MuiOutlinedInput-root": {
              borderRadius: "16px",
              background: "#FFFFFF",
              height: "56px",
            },

            "& input": {
              color: "#64748B",
            },

            "& input::-webkit-calendar-picker-indicator": {
              opacity: 1,
              cursor: "pointer",
              filter:
                "invert(64%) sepia(11%) saturate(401%) hue-rotate(176deg) brightness(91%) contrast(88%)",
            },
          }}
        />

        <TextField
          placeholder="Search by GRN ID, vendor, or document no..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{
            flex: 1,
            minWidth: "320px",

            "& .MuiOutlinedInput-root": {
              borderRadius: "16px",
              background: "#FFFFFF",
              height: "56px",
            },
          }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: "#94A3B8" }} />
                </InputAdornment>
              ),
            },
          }}
        />
      </Box>
    </Box>
  );
}