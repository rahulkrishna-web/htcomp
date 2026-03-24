# HTComp Roadmap (Phases 13-16)

This plan outlines the next 4 phases of the HTComp project, focusing on completing the documentation migration for all 61 components and implementing four high-quality page patterns to showcase the library's capabilities.

## Proposed Phases

### Phase 13: Layout & Data Display Migration
**Goal**: Migrate components related to layout structure and static data display.
- **Components**:
    - `Aspect Ratio`: Locking dimensions for media/containers.
    - `Button Group`: Visually contiguous button sets.
    - `Command`: `Cmd+K` interface structure.
    - `Empty`: Placeholder states for empty data.
    - `Kbd`: Keyboard shortcut styling.
    - `Scroll Area`: Custom scrollbar styling.
    - `Resizable`: Draggable pane layouts.
- **New Pattern**: **E-commerce Product Page**
    - Features: Image gallery (Carousel), Product info (Breadcrumb, Badge, Typography), Options selection (Toggle Group, Radio Group), Reviews/FAQ (Accordion).

---

### Phase 14: Navigation & Overlays Migration
**Goal**: Migrate complex navigation components and overlay systems.
- **Components**:
    - `Navigation Menu`: Complex dropdown/mega-menu navigation.
    - `Menubar`: Desktop-style application menu bars.
    - `Context Menu`: Custom right-click floating menus.
    - `Pagination`: Navigating large datasets.
    - `Popover`: Anchored floating content.
    - `Hover Card`: Preview content on hover.
    - `Sheet`: Side-sliding panels (Overlay).
    - `Drawer`: Bottom-sliding mobile-first panels.
- **New Pattern**: **Docs/Wiki Interface**
    - Features: Sticky Sidebar, Table of Contents (Scroll Area), Breadcrumbs, Search (Command), and structured content layout.

---

### Phase 15: Forms & Advanced Input Migration
**Goal**: Migrate remaining form-related components and complex selectors.
- **Components**:
    - `Input Group`: Addons and visual grouping for inputs.
    - `Input OTP`: Grouped verification code inputs.
    - `Native Select`: Styled native `<select>` wrapper.
    - `Field`: Generic form field labels/errors/description wrappers.
    - `Combobox`: Searchable dropdowns.
    - `Calendar`: Month grid generation.
    - `Date Picker`: Calendar-based input.
    - `Toggle Group`: Stateful selection buttons.
- **New Pattern**: **Booking & Scheduling App**
    - Features: Date range selection (Calendar/Date Picker), Service selection (Combobox), Time slot selection (Toggle Group), and confirmation forms.

---

### Phase 16: Data Viz & Feedback Migration
**Goal**: Migrate advanced data display and feedback systems.
- **Components**:
    - `Chart`: CSS-based or SVG charting primitives.
    - `Data Table`: Advanced table structures (sorting/filtering UI).
    - `Sonner`: Stacked toast notifications.
    - `Toast`: Standard floating feedback.
    - `Spinner`: Loading indicators.
    - `Direction`: RTL (Right-to-Left) support markers and demos.
    - `Item`: Versatile list/menu item primitives.
- **New Pattern**: **Analytics Dashboard**
    - Features: Key metrics (Cards), Trend charts (Chart), Recent activity (Data Table), and live alerts (Sonner/Toast).

## Verification Plan

### Manual Verification
- **Component Validation**: Each migrated component must be verified in the browser via the new `docs/components/[name]/index.html` structure.
- **Pattern Validation**: Each new page pattern must be tested for responsiveness across mobile, tablet, and desktop breakpoints.
- **Interaction Testing**: Verify that core JS (`core.js`) successfully handles interactions for the newly migrated components (toggles, dismissals, etc.).
