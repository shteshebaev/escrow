import type { ThemeConfig } from "antd";
import { colors } from "./colors";

// Ant Design theme override so library components match Uy-joy tokens.
export const antdTheme: ThemeConfig = {
  token: {
    colorPrimary: colors.brand.DEFAULT,
    colorText: colors.ink[900],
    colorTextSecondary: colors.ink[500],
    colorBorder: colors.surface.line,
    colorBgLayout: colors.surface.muted,
    colorSuccess: colors.success.DEFAULT,
    colorError: colors.danger.DEFAULT,
    fontFamily: "Geologica, system-ui, sans-serif",
    borderRadius: 12,
    controlHeight: 44,
  },
  components: {
    Button: {
      borderRadius: 9999,
      fontWeight: 700,
      controlHeight: 48,
      paddingInline: 28,
    },
    Input: { borderRadius: 12, controlHeight: 48 },
    Select: { borderRadius: 12, controlHeight: 48 },
  },
};
