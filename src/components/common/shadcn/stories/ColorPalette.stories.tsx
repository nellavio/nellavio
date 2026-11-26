import type { Meta } from "@storybook/nextjs-vite";

import { ColorPaletteDocs } from "./ColorPaletteDocs";

const ColorSwatch = ({ name, cssVar }: { name: string; cssVar: string }) => (
  <div className="flex items-center gap-3 mb-2">
    <div
      className="w-12 h-12 rounded-md border border-mainBorder"
      style={{ backgroundColor: `var(--color-${cssVar})` }}
    />
    <div>
      <div className="text-sm font-medium text-primaryText">{name}</div>
      <div className="text-xs text-secondaryText">--color-{cssVar}</div>
    </div>
  </div>
);

const ColorSection = ({
  title,
  colors,
}: {
  title: string;
  colors: { name: string; cssVar: string }[];
}) => (
  <div className="mb-8">
    <h2 className="text-lg font-semibold text-primaryText mb-4 border-b border-mainBorder pb-2">
      {title}
    </h2>
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {colors.map((color) => (
        <ColorSwatch key={color.cssVar} {...color} />
      ))}
    </div>
  </div>
);

const colorGroups = {
  texts: [
    { name: "Primary Text", cssVar: "primaryText" },
    { name: "Secondary Text", cssVar: "secondaryText" },
    { name: "Subtitle Text", cssVar: "subtitleText" },
    { name: "Secondary Text Hover", cssVar: "secondaryTextHover" },
    { name: "Colored Text", cssVar: "coloredText" },
    { name: "Colored Text Hover", cssVar: "coloredTextHover" },
    { name: "Nav Item Text", cssVar: "navItemText" },
    { name: "Nav Item Text Active", cssVar: "navItemTextActive" },
    { name: "Nav Section Title", cssVar: "navSectionTitle" },
    { name: "Table Cell Text", cssVar: "tableCellText" },
    { name: "Table Row Bg Hover", cssVar: "tableRowBgHover" },
    { name: "Table Header Bg", cssVar: "tableHeaderBg" },
    { name: "Table Header Bg Hover", cssVar: "tableHeaderBgHover" },
    { name: "Green Badge Text", cssVar: "greenBadgeText" },
    { name: "Red Badge Text", cssVar: "redBadgeText" },
    { name: "Orange Badge Text", cssVar: "orangeBadgeText" },
    { name: "Logo Basic Text", cssVar: "logoBasicText" },
    { name: "Tab Line Active Text", cssVar: "tabLineActiveText" },
    { name: "Tab Line Active Text Hover", cssVar: "tabLineActiveTextHover" },
    { name: "Tab Line Inactive Text", cssVar: "tabLineInactiveText" },
    {
      name: "Tab Line Inactive Text Hover",
      cssVar: "tabLineInactiveTextHover",
    },
    { name: "Settings Drawer Label Text", cssVar: "settingsDrawerLabelText" },
    {
      name: "Settings Drawer Section Title",
      cssVar: "settingsDrawerSectionTitle",
    },
    { name: "Placeholder Text", cssVar: "placeholderText" },
    { name: "Destructive Alert Text", cssVar: "destructiveAlertText" },
    { name: "Destructive Alert Icon", cssVar: "destructiveAlertIcon" },
    { name: "Success Alert Text", cssVar: "successAlertText" },
    { name: "Success Alert Icon", cssVar: "successAlertIcon" },
    {
      name: "Tab Default Inactive Text Hover",
      cssVar: "tabDefaultInactiveTextHover",
    },
    { name: "Calendar Event Text", cssVar: "calendarEventText" },
  ],
  icons: [
    { name: "Gray Icon", cssVar: "grayIcon" },
    { name: "Gray Icon Hover", cssVar: "grayIconHover" },
    { name: "Nav Item Icon Active", cssVar: "navItemIconActive" },
    { name: "Settings Icon", cssVar: "settingsIcon" },
    { name: "Calendar Icon Hover", cssVar: "calendarIconHover" },
    { name: "Settings Drawer Divider", cssVar: "settingsDrawerDivider" },
    { name: "Four Card Icon Green", cssVar: "fourCardIconGreen" },
    { name: "Four Card Icon Blue", cssVar: "fourCardIconBlue" },
    { name: "Kpi Icon Blue", cssVar: "kpiIconBlue" },
    { name: "Kpi Icon Green", cssVar: "kpiIconGreen" },
    { name: "Kpi Icon Purple", cssVar: "kpiIconPurple" },
    { name: "Kpi Icon Amber", cssVar: "kpiIconAmber" },
    { name: "Customer Tier Vip", cssVar: "customerTierVip" },
    { name: "Customer Tier Pro", cssVar: "customerTierPro" },
    { name: "Customer Tier New", cssVar: "customerTierNew" },
  ],
  backgrounds: [
    { name: "Primary Bg", cssVar: "primaryBg" },
    { name: "Secondary Bg", cssVar: "secondaryBg" },
    { name: "Tabs Bg", cssVar: "tabsBg" },
    { name: "Tab List Bg", cssVar: "tabListBg" },
    { name: "Tab Active Bg", cssVar: "tabActiveBg" },
    { name: "Revenue Tab Active Bg", cssVar: "revenueTabActiveBg" },
    { name: "Main Color", cssVar: "mainColor" },
    { name: "Progress Indicator", cssVar: "progressIndicator" },
    { name: "Navigation Bg", cssVar: "navigationBg" },
    { name: "Nav Item Bg", cssVar: "navItemBg" },
    { name: "Nav Item Bg Hover", cssVar: "navItemBgHover" },
    { name: "Nav Item Active Bg", cssVar: "navItemActiveBg" },
    { name: "Nav Item Active Bg Hover", cssVar: "navItemActiveBgHover" },
    { name: "Input Bg", cssVar: "inputBg" },
    { name: "Input Bg Hover", cssVar: "inputBgHover" },
    { name: "Toggle Switch Bg", cssVar: "toggleSwitchBg" },
    { name: "Pagination Active Bg", cssVar: "paginationActiveBg" },
    { name: "Button Active Bg", cssVar: "buttonActiveBg" },
    { name: "Outlined Button Bg", cssVar: "outlinedButtonBg" },
    { name: "Outlined Button Bg Hover", cssVar: "outlinedButtonBgHover" },
    { name: "Contained Button Bg", cssVar: "containedButtonBg" },
    { name: "Contained Button Bg Hover", cssVar: "containedButtonBgHover" },
    { name: "Dropdown Bg", cssVar: "dropdownBg" },
    { name: "Dropdown Bg Hover", cssVar: "dropdownBgHover" },
    { name: "Calendar Today Bg", cssVar: "calendarTodayBg" },
    { name: "Calendar List Day Header Bg", cssVar: "calendarListDayHeaderBg" },
    { name: "Calendar Bg", cssVar: "calendarBg" },
    { name: "Calendar Button Bg", cssVar: "calendarButtonBg" },
    { name: "Calendar Button Bg Hover", cssVar: "calendarButtonBgHover" },
    { name: "Calendar Highlight Bg", cssVar: "calendarHighlightBg" },
    { name: "Calendar Faint Bg", cssVar: "calendarFaintBg" },
    { name: "Calendar Muted Bg", cssVar: "calendarMutedBg" },
    { name: "Calendar Strong Bg", cssVar: "calendarStrongBg" },
    { name: "Calendar Day Bg Hover", cssVar: "calendarDayBgHover" },
    { name: "Calendar Day Disabled Bg", cssVar: "calendarDayDisabledBg" },
    { name: "Calendar Today Bg Hover", cssVar: "calendarTodayBgHover" },
    { name: "Calendar List No Events Bg", cssVar: "calendarListNoEventsBg" },
    { name: "Calendar All Day Divider Bg", cssVar: "calendarAllDayDividerBg" },
    { name: "Chart Primary Bg", cssVar: "chartPrimaryBg" },
    { name: "Chart Secondary Bg", cssVar: "chartSecondaryBg" },
    { name: "Loader Bg", cssVar: "loaderBg" },
    { name: "Loader Circle Bg", cssVar: "loaderCircleBg" },
    { name: "Select Bg", cssVar: "selectBg" },
    { name: "Select Bg Hover", cssVar: "selectBgHover" },
    { name: "User Button Bg", cssVar: "userButtonBg" },
    { name: "Login Modal Bg", cssVar: "loginModalBg" },
    { name: "Navbar Button Bg", cssVar: "navbarButtonBg" },
    { name: "Navbar Button Bg Hover", cssVar: "navbarButtonBgHover" },
    { name: "Navbar Icon Button Bg Hover", cssVar: "navbarIconButtonBgHover" },
    { name: "Gallery Bg", cssVar: "galleryBg" },
    { name: "Gallery Thumbnail Bg", cssVar: "galleryThumbnailBg" },
    { name: "Datepicker Header Bg", cssVar: "datepickerHeaderBg" },
    { name: "Tooltip Bg", cssVar: "tooltipBg" },
    { name: "Scrollbar Bg", cssVar: "scrollbarBg" },
    { name: "Scrollbar Placeholder Bg", cssVar: "scrollbarPlaceholderBg" },
    { name: "Active Product Bg", cssVar: "activeProductBg" },
    { name: "Calendar Main Color", cssVar: "calendarMainColor" },
    { name: "Scrollbar Thumb", cssVar: "scrollbarThumb" },
    { name: "Theme Toggle Bg", cssVar: "themeToggleBg" },
    { name: "Theme Toggle Bg Hover", cssVar: "themeToggleBgHover" },
    { name: "Dropzone Bg", cssVar: "dropzoneBg" },
    { name: "Dropzone Bg Hover", cssVar: "dropzoneBgHover" },
    { name: "Theme Toggle Active Bg", cssVar: "themeToggleActiveBg" },
    { name: "Floating Menu Button Bg", cssVar: "floatingMenuButtonBg" },
    {
      name: "Floating Menu Button Bg Hover",
      cssVar: "floatingMenuButtonBgHover",
    },
    { name: "Percentage Badge Green Bg", cssVar: "percentageBadgeGreenBg" },
    { name: "Percentage Badge Red Bg", cssVar: "percentageBadgeRedBg" },
    {
      name: "Percentage Badge Green Border",
      cssVar: "percentageBadgeGreenBorder",
    },
    { name: "Percentage Badge Red Border", cssVar: "percentageBadgeRedBorder" },
    { name: "Modal Bg", cssVar: "modalBg" },
    { name: "Logo Bg", cssVar: "logoBg" },
    { name: "Chip Bg", cssVar: "chipBg" },
    { name: "Chip Bg Hover", cssVar: "chipBgHover" },
    { name: "Muted Bg", cssVar: "mutedBg" },
    { name: "Error Bg", cssVar: "errorBg" },
    { name: "Skeleton Bg", cssVar: "skeletonBg" },
    { name: "Navbar Search Input Bg", cssVar: "navbarSearchInputBg" },
    {
      name: "Navbar Search Input Bg Hover",
      cssVar: "navbarSearchInputBgHover",
    },
    { name: "Profile Header Bg", cssVar: "profileHeaderBg" },
    { name: "Settings Drawer Header Bg", cssVar: "settingsDrawerHeaderBg" },
    { name: "Settings Button Bg Hover", cssVar: "settingsButtonBgHover" },
    { name: "Settings Layout Preview Bg", cssVar: "settingsLayoutPreviewBg" },
    { name: "Notification Badge Bg", cssVar: "notificationBadgeBg" },
    { name: "Notification Badge Bg Hover", cssVar: "notificationBadgeBgHover" },
    { name: "Notification Item Bg", cssVar: "notificationItemBg" },
    { name: "Notification Item Bg Hover", cssVar: "notificationItemBgHover" },
    { name: "Notification Header Bg", cssVar: "notificationHeaderBg" },
    { name: "Auth Page Bg", cssVar: "authPageBg" },
    { name: "Tab Active Bg Hover", cssVar: "tabActiveBgHover" },
    { name: "Secondary Button Bg", cssVar: "secondaryButtonBg" },
    { name: "Secondary Button Bg Hover", cssVar: "secondaryButtonBgHover" },
    { name: "Chart Primary Fill", cssVar: "chartPrimaryFill" },
    { name: "Chart Primary Grid", cssVar: "chartPrimaryGrid" },
    { name: "Chart Primary Disabled", cssVar: "chartPrimaryDisabled" },
    { name: "Chart Primary Inverted", cssVar: "chartPrimaryInverted" },
    { name: "Chart Secondary Fill", cssVar: "chartSecondaryFill" },
    { name: "Chart Secondary Grid", cssVar: "chartSecondaryGrid" },
    { name: "Chart Secondary Disabled", cssVar: "chartSecondaryDisabled" },
    { name: "Chart Secondary Inverted", cssVar: "chartSecondaryInverted" },
    { name: "Chart Secondary Accent", cssVar: "chartSecondaryAccent" },
    { name: "Chart Tertiary Fill", cssVar: "chartTertiaryFill" },
    { name: "Chart Quaternary Fill", cssVar: "chartQuaternaryFill" },
    { name: "Chart Quinary Fill", cssVar: "chartQuinaryFill" },
    { name: "Sales Note Bg", cssVar: "salesNoteBg" },
    { name: "Auth Error Tooltip Bg", cssVar: "authErrorTooltipBg" },
    { name: "Mobile Overlay Bg", cssVar: "mobileOverlayBg" },
    {
      name: "Theme Toggle Active Bg Hover Light",
      cssVar: "themeToggleActiveBgHoverLight",
    },
    { name: "Destructive Alert Bg", cssVar: "destructiveAlertBg" },
    { name: "Success Alert Bg", cssVar: "successAlertBg" },
    { name: "Four Card Icon Bg", cssVar: "fourCardIconBg" },
    { name: "Four Card Icon Bg Hover", cssVar: "fourCardIconBgHover" },
    { name: "Side Menu Button Bg", cssVar: "sideMenuButtonBg" },
    { name: "Side Menu Button Bg Hover", cssVar: "sideMenuButtonBgHover" },
    { name: "Date Range Button Bg", cssVar: "dateRangeButtonBg" },
  ],
  borders: [
    { name: "Main Border", cssVar: "mainBorder" },
    { name: "Main Border Hover", cssVar: "mainBorderHover" },
    { name: "Outlined Button Border", cssVar: "outlinedButtonBorder" },
    { name: "Input Border", cssVar: "inputBorder" },
    { name: "Input Border Hover", cssVar: "inputBorderHover" },
    { name: "Calendar Border", cssVar: "calendarBorder" },
    { name: "Calendar Button Border", cssVar: "calendarButtonBorder" },
    {
      name: "Calendar Button Border Hover",
      cssVar: "calendarButtonBorderHover",
    },
    { name: "Card Border", cssVar: "cardBorder" },
    { name: "Theme Toggle Active Border", cssVar: "themeToggleActiveBorder" },
    { name: "Theme Toggle Border Hover", cssVar: "themeToggleBorderHover" },
    {
      name: "Theme Toggle Active Bg Hover",
      cssVar: "themeToggleActiveBgHover",
    },
    { name: "Map Country Border", cssVar: "mapCountryBorder" },
    { name: "Focus Visible Border", cssVar: "focusVisibleBorder" },
    { name: "Checkbox Border", cssVar: "checkboxBorder" },
    { name: "Checkbox Border Disabled", cssVar: "checkboxBorderDisabled" },
    { name: "Navbar Search Input Border", cssVar: "navbarSearchInputBorder" },
    {
      name: "Navbar Search Input Border Hover",
      cssVar: "navbarSearchInputBorderHover",
    },
    { name: "Tab Line Active Border", cssVar: "tabLineActiveBorder" },
    { name: "Settings Button Border", cssVar: "settingsButtonBorder" },
    {
      name: "Outlined Button Border Hover",
      cssVar: "outlinedButtonBorderHover",
    },
    { name: "Input Border Focus", cssVar: "inputBorderFocus" },
    { name: "Submenu Tree Line", cssVar: "submenuTreeLine" },
    { name: "Chart Bar Grid Line", cssVar: "chartBarGridLine" },
    { name: "Chart Axis Line", cssVar: "chartAxisLine" },
    { name: "Chart Axis Text", cssVar: "chartAxisText" },
    { name: "Chart Vertical Line", cssVar: "chartVerticalLine" },
    { name: "Chart Cursor Bg", cssVar: "chartCursorBg" },
    { name: "Destructive Alert Border", cssVar: "destructiveAlertBorder" },
    { name: "Success Alert Border", cssVar: "successAlertBorder" },
  ],
};

const ColorPalette = ({ theme }: { theme: "light" | "dark" }) => (
  <div className={`${theme} p-6 bg-primaryBg rounded-lg min-h-screen`}>
    <h1 className="text-2xl font-bold text-primaryText mb-2">
      {theme === "light" ? "Light" : "Dark"} Mode Palette
    </h1>
    <p className="text-secondaryText mb-8">
      Color tokens used in {theme} theme
    </p>
    <ColorSection title="Texts" colors={colorGroups.texts} />
    <ColorSection title="Icons" colors={colorGroups.icons} />
    <ColorSection title="Backgrounds" colors={colorGroups.backgrounds} />
    <ColorSection title="Borders" colors={colorGroups.borders} />
  </div>
);

const meta: Meta = {
  title: "Theme/Color Palette",
  tags: ["autodocs"],
  parameters: {
    layout: "padded",
    docs: {
      page: ColorPaletteDocs,
    },
  },
};

export default meta;

export const LightMode = {
  render: () => <ColorPalette theme="light" />,
  parameters: {
    backgrounds: { default: "light" },
    forceTheme: "light",
  },
};

export const DarkMode = {
  render: () => <ColorPalette theme="dark" />,
  parameters: {
    backgrounds: { default: "dark" },
    forceTheme: "dark",
  },
};
