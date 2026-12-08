# End-to-End (E2E) Testing & Future Scenario Plan

Playwright is configured as the E2E testing framework for **JAMVA – Restaurant OS**.

## Configuration (`frontend/playwright.config.js`)

- **Browser Projects**:
  - `chromium-desktop` (`Desktop Chrome`)
  - `chromium-tablet` (`iPad Mini` on Chromium)
  - `chromium-mobile` (`Pixel 5`)
  - `firefox-desktop` (`Desktop Firefox`)
  - `webkit-desktop` (`Desktop Safari`)
- **Failure Diagnostics**: Screenshots (`only-on-failure`), traces (`retain-on-failure`), videos (`retain-on-failure`), and HTML report at `frontend/playwright-report/`.
- **Folder Structure (`frontend/e2e/`)**:
  - `fixtures/`, `helpers/`, `pages/`, `smoke/`
  - Domain folders ready for upcoming features: `auth/`, `dashboard/`, `restaurant-onboarding/`, `pos/`, `orders/`, `inventory/`, `menu/`, `reports/`, `settings/`

## Current Active E2E Coverage

- `frontend/e2e/smoke/app-foundation.spec.js`:
  - Renders foundation landing page without runtime errors
  - Verifies unknown-route redirect behavior
  - Verifies `GET /api/health` responds `200` with valid status payload

## Future E2E Scenarios (Planned — Features Not Yet Implemented)

| Domain                              | Scenario                                                                                 | Status      |
| ----------------------------------- | ---------------------------------------------------------------------------------------- | ----------- |
| Authentication & Sessions           | Login, logout, invalid credentials, session expiry, role/permission guards               | `[Planned]` |
| Restaurant Onboarding & Invitations | Create restaurant, invite owner/staff, accept invite, complete profile                   | `[Planned]` |
| Multi-Tenant Isolation              | Verify restaurant A cannot read/modify restaurant B orders, menus, inventory, or reports | `[Planned]` |
| POS Order Creation                  | Open POS, select items/modifiers, apply discounts, compute tax/totals, submit order      | `[Planned]` |
| KOT & Kitchen Status                | Receive KOT, update prep statuses (`pending` → `preparing` → `ready`), sync with POS     | `[Planned]` |
| Inventory & Stock Movements         | Add stock, adjust stock, verify ledger movements, block/warn on insufficient stock       | `[Planned]` |
| Menu Management                     | Create/edit categories, items, pricing, and availability toggles                         | `[Planned]` |
| Reports & Analytics                 | Generate daily/period reports, apply filters, verify calculated totals against DB        | `[Planned]` |
| User Permissions                    | Enforce RBAC restrictions across cashier, kitchen, manager, and owner roles              | `[Planned]` |
| Localization (EN / GU)              | Switch between English and Gujarati UI translations and verify formatting                | `[Planned]` |
| Responsive UI Behavior              | Validate critical flows across Desktop, Tablet, and Mobile viewports                     | `[Planned]` |
