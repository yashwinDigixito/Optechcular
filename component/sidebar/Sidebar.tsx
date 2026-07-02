"use client";

import {
  FONT_FAMILY,
  FONT_SIZE,
  FONT_WEIGHT,
  themeConfig,
} from "@/assets/constants";

import Link from "next/link";
import React, { useRef, useState } from "react";

import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
} from "@mui/material";

import {
  MenuBook as BookOpen,
  CreditCard,
  ExpandLess,
  ExpandMore,
  Description as FileText,
  Layers,
  AdminPanelSettings as ShieldCheck,
  ShoppingCart,
  AdsClick as Target,
  AccountCircle as UserCircle,
  People as Users,
  Storefront,
  NoteAddOutlined,
} from "@mui/icons-material";

import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import { usePathname } from "next/navigation";

const sidebarMenus = [
  { title: "Dashboard", icon: <DashboardOutlinedIcon />, path: "/dashboard" },
  { title: "Customer Management", icon: <UserCircle />, path: "/customers" },
  {
    title: "Product Management",
    icon: <Layers />,
    children: [
      { title: "Brand Management", path: "/products/brands" },
      { title: "Brand Group Management", path: "/products/brand-groups" },
      { title: "Category Management", path: "/products/categories" },
      { title: "Frame Management", path: "/products/frames" },
      { title: "Contact Lens Management", path: "/products/contact-lens" },
      { title: "Material Management", path: "/products/materials" },
      { title: "Rim Shape Management", path: "/products/rim-shapes" },
    ],
  },
  {
    title: "Inventory Management",
    icon: <Inventory2OutlinedIcon />,
    path: "/inventory",
  },
  { title: "Goods Receipt Note (GRN)", icon: <NoteAddOutlined />, path: "/grn" },
  { title: "Order Management", icon: <ShoppingCart />, path: "/orders" },
  { title: "Invoice Management", icon: <FileText />, path: "/invoices" },
  { title: "Expense Tracking", icon: <CreditCard />, path: "/expenses" },
  {
    title: "Ledger Management",
    icon: <BookOpen />,
    children: [
      { title: "Ledger Group", path: "/ledger-groups" },
      { title: "Ledger Master", path: "/ledgers" },
    ],
  },
  { title: "Sales Person Target", icon: <Target />, path: "/sales-target" },
  { title: "Role Management", icon: <ShieldCheck />, path: "/roles" },
  { title: "User Management", icon: <Users />, path: "/users" },
  { title: "Store Management", icon: <Storefront />, path: "/stores" },
];

type Props = {
  collapsed: boolean;
  setCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function SidebarMenu({ collapsed }: Props) {
  const pathname = usePathname();
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({});
  const [popupTop, setPopupTop] = useState(0);
  const closeTimer = useRef<NodeJS.Timeout | null>(null);

  const { colors, borderRadius } = themeConfig;

  const handleToggle = (title: string) => {
    setOpenMenus((prev) => {
      const isOpen = prev[title];
      return isOpen ? {} : { [title]: true };
    });
  };

  const handleCollapsedMouseEnter = (
    title: string,
    event?: React.MouseEvent<HTMLDivElement>
  ) => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
    }

    if (event) {
      const rect = event.currentTarget.getBoundingClientRect();
      setPopupTop(rect.top);
    }

    setOpenMenus({ [title]: true });
  };

  const handleCollapsedMouseLeave = () => {
    closeTimer.current = setTimeout(() => {
      setOpenMenus({});
    }, 250);
  };

  const isChildActive = (menu: Record<string, unknown>) =>
    Boolean((menu.children as Record<string, unknown>[])?.some((child: Record<string, unknown>) => pathname === child.path));

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: collapsed ? 110 : 300,
        flexShrink: 0,

        "& .MuiDrawer-paper": {
          width: collapsed ? 110 : 300,
          transition: "0.2s",
          height: "100vh",
          overflowY: "auto",
          overflowX: "visible",
          borderRight: `1px solid ${colors.border}`,
          background: colors.white,
          p: 1,
          boxSizing: "border-box",

          "&::-webkit-scrollbar": {
            display: "none",
          },

          msOverflowStyle: "none",
          scrollbarWidth: "none",
        },
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: collapsed ? "center" : "flex-start",
          flexDirection: "column",
          mb: collapsed ? 4 : 2,
          mt: 1,
        }}
      >
        {collapsed ? (
          <Link href="/dashboard" style={{ textDecoration: "none" }}>
            <Box
              sx={{
                width: 56,
                height: 56,
                borderRadius: "50%",
                background: colors.bgLight,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "1.4rem",
                fontWeight: FONT_WEIGHT.BOLD,
                fontFamily: FONT_FAMILY.HEADING,
                color: colors.primary,
                border: `1px solid ${colors.border}`,
              }}
            >
              O
            </Box>
          </Link>
        ) : (
          <>
            <Link href="/dashboard" style={{ textDecoration: "none" }}>
              <Typography
                sx={{
                  fontSize: "24px",
                  fontWeight: 800,
                  fontFamily: FONT_FAMILY.HEADING,
                  color: colors.primary,
                  px: 2,
                  cursor: "pointer",
                  letterSpacing: "0.5px",
                }}
              >
                OPTECHCULAR
              </Typography>
            </Link>

            <Typography
              sx={{
                fontWeight: FONT_WEIGHT.BOLD,
                fontFamily: FONT_FAMILY.BODY,
                fontSize: FONT_SIZE.SMALL,
                color: colors.textSecondary,
                px: 2,
                mt: 0.5,
                display: "block",
                letterSpacing: "1px",
              }}
            >
              MANAGEMENT SYSTEM
            </Typography>
          </>
        )}
      </Box>

      <List component="nav">
        {sidebarMenus.map((menu) => {
          const hasChildren = Boolean(menu.children);
          const isOpen = Boolean(openMenus[menu.title]);
          const active = pathname === menu.path || isChildActive(menu);

          return (
            <Box
              key={menu.title}
              onMouseEnter={(event) => {
                if (collapsed && hasChildren) {
                  handleCollapsedMouseEnter(menu.title, event);
                }
              }}
              onMouseLeave={() => {
                if (collapsed && hasChildren) {
                  handleCollapsedMouseLeave();
                }
              }}
              sx={{ position: "relative" }}
            >
              <ListItemButton
                component={hasChildren ? "div" : Link}
                href={!hasChildren ? menu.path : undefined}
                onClick={() => {
                  if (!collapsed && hasChildren) {
                    handleToggle(menu.title);
                  }
                }}
                sx={{
                  borderRadius: borderRadius.medium,
                  mb: 0.8,
                  minHeight: 52,
                  justifyContent: collapsed ? "center" : "flex-start",
                  px: collapsed ? 0 : 1.5,
                  background: active ? colors.primaryLight : "transparent",
                  border: active
                    ? `1px solid ${colors.primaryLight}`
                    : "1px solid transparent",
                  transition: "0.2s",

                  "&:hover": {
                    background: colors.bgLight,
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: collapsed ? 0 : 42,
                    color:
                      active || isOpen ? colors.primary : colors.textSecondary,
                    justifyContent: "center",
                  }}
                >
                  {menu.icon}
                </ListItemIcon>

                {!collapsed && (
                  <ListItemText
                    primary={
                      <Typography
                        sx={{
                          fontSize: FONT_SIZE.BODY,
                          fontFamily: FONT_FAMILY.BODY,
                          fontWeight: active
                            ? FONT_WEIGHT.BOLD
                            : FONT_WEIGHT.SEMI_BOLD,
                          color: active ? colors.primary : colors.textSecondary,
                        }}
                      >
                        {menu.title}
                      </Typography>
                    }
                  />
                )}

                {!collapsed &&
                  hasChildren &&
                  (isOpen ? (
                    <ExpandLess sx={{ color: colors.textSecondary }} />
                  ) : (
                    <ExpandMore sx={{ color: colors.textSecondary }} />
                  ))}
              </ListItemButton>

              {hasChildren && !collapsed && isOpen && (
                <List component="div" disablePadding>
                  {menu.children?.map((child) => {
                    const childActive = pathname === child.path;

                    return (
                      <ListItemButton
                        key={child.title}
                        component={Link}
                        href={child.path}
                        sx={{
                          pl: 7,
                          borderRadius: borderRadius.small,
                          minHeight: 42,
                          background: childActive
                            ? colors.primaryLight
                            : "transparent",

                          "&:hover": {
                            background: colors.bgLight,
                          },
                        }}
                      >
                        <ListItemText
                          primary={child.title}
                          slotProps={{
                            primary: {
                              sx: {
                                fontSize: "13px",
                                fontWeight: childActive
                                  ? FONT_WEIGHT.BOLD
                                  : FONT_WEIGHT.SEMI_BOLD,
                                fontFamily: FONT_FAMILY.BODY,
                                color: childActive
                                  ? colors.primary
                                  : colors.textMuted,
                              },
                            },
                          }}
                        />
                      </ListItemButton>
                    );
                  })}
                </List>
              )}

              {hasChildren && collapsed && isOpen && (
                <Box
                  onMouseEnter={() => handleCollapsedMouseEnter(menu.title)}
                  onMouseLeave={handleCollapsedMouseLeave}
                  sx={{
                    position: "fixed",
                    left: collapsed ? 110 : 300,
                    top: popupTop,
                    minWidth: 260,
                    background: colors.white,
                    border: `1px solid ${colors.border}`,
                    borderRadius: borderRadius.large,
                    boxShadow: "0 10px 30px rgba(15,23,42,0.12)",
                    zIndex: 99999,
                    p: 1,
                  }}
                >
                  <Typography
                    sx={{
                      px: 1.5,
                      py: 1,
                      fontSize: "13px",
                      fontWeight: FONT_WEIGHT.BOLD,
                      fontFamily: FONT_FAMILY.HEADING,
                      color: colors.textMain,
                      borderBottom: `1px solid ${colors.border}`,
                      mb: 0.5,
                    }}
                  >
                    {menu.title}
                  </Typography>

                  {menu.children?.map((child) => {
                    const childActive = pathname === child.path;

                    return (
                      <ListItemButton
                        key={child.title}
                        component={Link}
                        href={child.path}
                        sx={{
                          borderRadius: borderRadius.medium,
                          minHeight: 40,
                          px: 1.5,
                          background: childActive
                            ? colors.primaryLight
                            : "transparent",

                          "&:hover": {
                            background: colors.bgLight,
                          },
                        }}
                      >
                        <ListItemText
                          primary={child.title}
                          slotProps={{
                            primary: {
                              sx: {
                                fontSize: "13px",
                                fontWeight: childActive
                                  ? FONT_WEIGHT.BOLD
                                  : FONT_WEIGHT.SEMI_BOLD,
                                fontFamily: FONT_FAMILY.BODY,
                                color: childActive
                                  ? colors.primary
                                  : colors.textMuted,
                              },
                            },
                          }}
                        />
                      </ListItemButton>
                    );
                  })}
                </Box>
              )}
            </Box>
          );
        })}
      </List>
    </Drawer>
  );
}