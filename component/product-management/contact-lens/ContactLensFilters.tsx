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

  brand: string;
  setBrand: (value: string) => void;

  date: string;
  setDate: (value: string) => void;

  status: string;
  setStatus: (value: string) => void;

  contactLensCount?: {
    all: number;
    active: number;
    inactive: number;
    outOfStock: number;
  };
}

export default function ContactLensFilters({
  search,
  setSearch,
  brand,
  setBrand,
  date,
  setDate,
  status,
  setStatus,
  contactLensCount,
}: Props) {
  const tabs = [
    {
      label: "All",
      value: "",
      count: contactLensCount?.all || 0,
    },
    {
      label: "Spherical",
      value: "Spherical",
      count: contactLensCount?.active || 0,
    },
    {
      label: "Astigmatism",
      value: "Astigmatism",
      count: contactLensCount?.inactive || 0,
    },
    {
      label: "Progressive",
      value: "Progressive",
      count: contactLensCount?.outOfStock || 0,
    },
  ];

  const getColor = (value: string) => {
    if (value === "Spherical") return "#16A34A";
    if (value === "Astigmatism") return "#DC2626";
    if (value === "Progressive") return "#EA580C";
    return "#0F172A";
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
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            minHeight: "54px",
            "& .MuiTabs-indicator": {
              height: "3px",
              borderRadius: "999px",
              background: getColor(status),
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
                      color: status === tab.value ? getColor(tab.value) : "#64748B",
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
                          status === tab.value ? getColor(tab.value) : "#F1F5F9",
                        color: status === tab.value ? "#FFFFFF" : "#475569",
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
        <TextField
          placeholder="Search by Product name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{
            flex: 1,
            minWidth: "260px",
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

        <Autocomplete
          options={[
            "Bausch & Lomb",
            "Acuvue",
            "Johnson & Johnson",
            "Alcon",
            "Biofinity",
          ]}
          value={brand || null}
          onChange={(_, value) => setBrand(value || "")}
          sx={{
            minWidth: "240px",
            "& .MuiOutlinedInput-root": {
              borderRadius: "16px",
              background: "#FFFFFF",
              height: "56px",
            },
          }}
          renderInput={(params) => (
            <TextField {...params} label="Sort by Brand" />
          )}
        />

        <TextField
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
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
              opacity: 0.5,
              cursor: "pointer",
            },
          }}
        />
      </Box>
    </Box>
  );
}