import type { IconName } from "@/components/icons";
import { workforceArticles } from "./workforce-docs";
import { workforceAudience, workforceGroup } from "./workforce-navigation";

export type DocSection = {
  id: string;
  title: string;
  paragraphs?: string[];
  steps?: string[];
  bullets?: string[];
  flow?: string[];
  table?: { columns: string[]; rows: string[][] };
  links?: { slug: string; label: string }[];
  callout?: { tone: "info" | "warning" | "success"; title: string; text: string };
};

export type Article = {
  slug: string;
  title: string;
  description: string;
  category: string;
  minutes: number;
  updated: string;
  featured?: boolean;
  keywords: string[];
  sections: DocSection[];
};

export type Category = {
  slug: string;
  title: string;
  description: string;
  icon: IconName;
  accent: string;
};

export const categories: Category[] = [
  { slug: "getting-started", title: "Getting started", description: "Set up your workspace, location details, users, and daily operating basics.", icon: "rocket", accent: "blue" },
  { slug: "bookings-calendar", title: "Bookings & calendar", description: "Create bookings, manage availability, take payments, and handle changes.", icon: "calendar", accent: "violet" },
  { slug: "catalog-inventory", title: "Catalog & inventory", description: "Build activities, passes, bundles, extras, promos, and stock items.", icon: "catalog", accent: "orange" },
  { slug: "customers-products", title: "Customers & products", description: "Customer profiles, gift cards, vouchers, memberships, and forms.", icon: "customers", accent: "green" },
  { slug: "payments-pos", title: "Payments & POS", description: "Configure terminals, process payments, issue refunds, and close the day.", icon: "card", accent: "cyan" },
  { slug: "workforce", title: "Staff & employee portal", description: "Set up your team, plan shifts, record attendance and manage requests. Guides for managers and employees.", icon: "team", accent: "pink" },
  { slug: "crm-communications", title: "CRM & communications", description: "Customers, segments, email campaigns, automation, notifications, and the shared conversations inbox.", icon: "megaphone", accent: "amber" },
  { slug: "admin-troubleshooting", title: "Admin & troubleshooting", description: "Roles, access, location switching, settings, and common issue resolution.", icon: "settings", accent: "slate" },
];

export const articles: Article[] = [
  {
    slug: "getting-started-with-movira",
    title: "Get started with Movira360",
    description: "A practical checklist for preparing your location workspace and completing your first day in Movira.",
    category: "getting-started",
    minutes: 7,
    updated: "2026-10-30",
    featured: true,
    keywords: ["setup", "onboarding", "first day", "park", "workspace"],
    sections: [
      { id: "before-you-begin", title: "Before you begin", paragraphs: ["Your Movira workspace is created for a specific location. The modules you can see depend on the location’s subscription and your assigned role."], bullets: ["Use the welcome email to set your permanent password.", "Confirm that the location shown in the account switcher is correct.", "Ask your administrator for access if a required section is not visible."], callout: { tone: "info", title: "Location-specific access", text: "Switching locations can change the available navigation because each location may have different modules and permissions." } },
      { id: "setup-checklist", title: "Prepare the location for customers", steps: ["Review the location name, address, timezone, country, currency, taxes and support contacts.", "Set operating hours and create the shared or exclusive areas used by your activities.", "Assign staff access and configure activities, ticket variations, schedules and capacity.", "Review the location branding and create the online checkout with its intended products.", "Configure payment routing and enable the customer email channels you actually want to send.", "Preview the customer journey, then publish the booking portal when it is ready."], callout: { tone: "info", title: "Approval is separate from sales setup", text: "Location onboarding and its approval message do not mean the owner has finished the ticket catalog, booking portal, staff or payment setup." } },
      { id: "first-transaction", title: "Verify the first customer journey", paragraphs: ["Use test or sandbox payment settings for a demo location. Confirm date, time, guest count, areas, add-ons, taxes and payment outcome before accepting real sales."], bullets: ["Customer emails depend on the location channel switches, event binding and sender configuration.", "A staff-created booking does not mean an automatic customer email should be sent; use the explicit confirmation action when appropriate.", "Check that confirmed capacity is reflected in the calendar and public availability."] },
    ],
  },
  {
    slug: "switch-between-parks",
    title: "Switch between locations",
    description: "Use the location selector safely and understand why menus and data change between locations.",
    category: "getting-started",
    minutes: 3,
    updated: "2026-08-07",
    keywords: ["park switcher", "location", "multiple parks", "access"],
    sections: [
      { id: "switch", title: "Select a location", steps: ["Open the account and location selector in the top-right corner.", "Search by location name, city, or state/province.", "Select the location you want to operate.", "Wait for the active location and page data to refresh before making changes."] },
      { id: "what-changes", title: "What changes after switching", bullets: ["Bookings, customers, products, schedules, terminals, reports, and settings are scoped to the selected location.", "Navigation only displays modules assigned to that location and allowed by your role.", "Theme and branding may also change for the selected location."] },
      { id: "missing", title: "A location is missing", paragraphs: ["If a location does not appear in search, your user account is not assigned to it, the location is archived, or access has expired. Contact a Movira administrator; do not try to work around location scope by editing a URL."], callout: { tone: "warning", title: "Check before saving", text: "Always verify the active location before creating customers, bookings, products, or staff schedules." } },
    ],
  },
  {
    slug: "configure-location-hours-and-zones",
    title: "Configure location details, hours, and zones",
    description: "Prepare the operational foundation used by availability, bookings, staffing, and reports.",
    category: "getting-started",
    minutes: 6,
    updated: "2026-10-30",
    keywords: ["location", "hours", "zones", "areas", "tax", "capacity"],
    sections: [
      { id: "location", title: "Review location settings", steps: ["Open the location edit page.", "Check the timezone, country, address, customer support contacts, currency and tax configuration.", "Review Branding and the Transactional mail and Marketing mail controls.", "Save, reopen the location and confirm the values persisted."] },
      { id: "hours", title: "Operating hours and manually entered session times", paragraphs: ["Session plans can use operating-hours opening and closing times, or explicitly entered times. Configure the relevant weekdays when an operating-hours checkbox is enabled."], bullets: ["When both operating-hours checkboxes are off, the plan uses its own start and end times.", "The session interval controls the gap between start times. Duration controls how long each visit lasts.", "A closed or unavailable date should be checked against the activity schedule, sales rules and the location timezone."] },
      { id: "zones", title: "Shared and exclusive areas", paragraphs: ["A shared area tracks the number of customers using capacity. An exclusive room tracks whether another booking overlaps the room’s reserved time."], bullets: ["Give each area a clear name and realistic capacity.", "Link each activity or package segment to its required areas.", "A package can use one room first and another room later. Preserve each segment’s own start and end time.", "An available start time can still be correct when bookings exist: availability depends on overlap and the capacity remaining."] },
    ],
  },
  {
    slug: "create-a-booking",
    title: "Create a booking",
    description: "Find availability, select products, attach a customer, and confirm payment in the command center.",
    category: "bookings-calendar",
    minutes: 6,
    updated: "2026-10-30",
    featured: true,
    keywords: ["new booking", "reservation", "availability", "customer", "payment"],
    sections: [
      { id: "start", title: "Start a new booking", steps: ["Select the correct location, then choose New Booking.", "Choose the visit date and product type.", "Select an available activity or session and the required quantity.", "Review capacity, time, and price before continuing."] },
      { id: "customer", title: "Add the customer", paragraphs: ["Search by name, email, or phone before creating a customer to avoid duplicates. If no match exists, create a profile with accurate contact details."], steps: ["Select the customer.", "Add participants, extras, vouchers, or membership benefits where applicable.", "Review taxes, discounts, and the outstanding balance."] },
      { id: "confirm", title: "Confirm and check communication", paragraphs: ["Review the booking status separately from payment status. A confirmed booking can be unpaid, part-paid or paid. Use the supported payment action or payment link when a balance is due."], bullets: ["Verify the booking number, activity date, session times, customers and assigned areas.", "Use Send confirmation when the customer should receive an administrative booking confirmation.", "Customer-facing automatic messages still require enabled location delivery controls and a valid event/template/sender configuration."] },
    ],
  },
  {
    slug: "manage-booking-changes",
    title: "Change, cancel, or review a booking",
    description: "Locate an existing booking and safely update customer, items, schedule, waiver, and payment details.",
    category: "bookings-calendar",
    minutes: 5,
    updated: "2026-10-30",
    keywords: ["edit booking", "cancel", "reschedule", "history", "waiver"],
    sections: [
      { id: "find", title: "Find the booking", steps: ["Open Bookings → All Bookings.", "Search by booking number, customer name, email, or phone.", "Open the booking and verify the customer and visit date before editing."] },
      { id: "tabs", title: "Use the booking workspace", bullets: ["Order overview: visit schedule, items, package choices, totals and customer details.", "Tickets: the issued ticket records for the booking.", "Guests & waivers: the booking’s participant and signed-agreement records.", "Staff: assigned hosts and staff roles.", "Payments: recorded transactions, balance and supported payment actions.", "The Activity timeline records booking changes and operational events."] },
      { id: "cancel", title: "Cancellation preserves booking history", paragraphs: ["Cancellation and refund are separate actions. Cancelling releases the applicable live capacity but must retain the original visit items, dates, times and area history."], bullets: ["Review the recorded cancellation event before assuming a future booking was cancelled because its visit date passed.", "Automatic unpaid cancellation applies only to bookings explicitly configured with a payment deadline and automatic cancellation.", "The unpaid cancellation policy excludes imported bookings and protects bookings with a captured payment.", "A payment due date alone does not enable automatic cancellation."], callout: { tone: "warning", title: "Avoid duplicate financial actions", text: "Review captured payments and any existing refund request before repeating a cancellation or refund." } },
    ],
  },
  {
    slug: "use-the-business-calendar",
    title: "Use the business calendar",
    description: "Review zone allocation, booking pressure, and availability across day, week, and month views.",
    category: "bookings-calendar",
    minutes: 4,
    updated: "2026-08-07",
    keywords: ["calendar", "zone allocation", "capacity", "day", "week", "month"],
    sections: [
      { id: "filters", title: "Set the calendar view", steps: ["Open Calendar.", "Choose a focus date and Day, Week, or Month view.", "Filter by zone type and adjust the operating time range.", "Use the empty-zone option only when planning unused capacity."] },
      { id: "read", title: "Read the live board", bullets: ["Allocated shows zones with booking blocks.", "Available shows zones that can still accept demand.", "Over capacity flags conflicts that need attention.", "Utilization compares allocated capacity with available capacity."] },
      { id: "no-data", title: "When no zones appear", paragraphs: ["Clear filters, verify that zones exist for the active location, confirm operating hours include the selected time, and check that activities are linked to the correct zone."], callout: { tone: "info", title: "Calendar scope", text: "The calendar only shows data for the currently selected location." } },
    ],
  },
  {
    slug: "configure-booking-availability-and-holds",
    title: "Configure availability, sales cut-off, and slot holds",
    description: "Keep Admin, POS, and the booking portal aligned on sellable sessions, capacity, and temporary holds.",
    category: "bookings-calendar",
    minutes: 8,
    updated: "2026-10-30",
    featured: true,
    keywords: ["slots", "availability", "sales cutoff", "sales cut-off", "temporary hold", "capacity", "checkout timer", "expired session"],
    sections: [
      { id: "one-source", title: "Use one schedule as the source of truth", paragraphs: ["Session start times, duration, capacity, sales cut-off, and availability should come from the same activity schedule for Admin, POS, and the public booking portal."], bullets: ["A 10-minute interval creates start times such as 10:00, 10:10, and 10:20.", "A 60-minute duration controls the end time; it does not replace the start interval.", "Capacity must be calculated against the selected session and every overlapping resource it uses."] },
      { id: "sales-cutoff", title: "Apply the sales cut-off", steps: ["Open Catalog → Activity Schedule and select the activity.", "Set the session interval, duration, capacity, and sales cut-off.", "Save and preview the same date in Admin, POS, and the booking portal.", "Confirm a session disappears or becomes unavailable when the cut-off time in the location timezone passes."], callout: { tone: "info", title: "Location time is authoritative", text: "Availability and cut-off checks use the active location timezone, not the browser or staff member’s device timezone." } },
      { id: "holds", title: "Basket retention and reservation holds are different", paragraphs: ["Adding a package saves it in the basket. The capacity hold is acquired when the customer continues from their details toward review/payment. The reservation timer then follows that held cart through editing and back navigation."], bullets: ["Capacity is checked again when a hold is acquired and before confirmation.", "A shared area consumes customer capacity; an exclusive room is blocked for its reserved interval.", "One package may consume different resources at different times. Do not add the same customers twice just because they visit two areas.", "The basket’s longer retention period is not the payment reservation timer."] },
      { id: "expired", title: "When reservation time ends", paragraphs: ["Checkout stops when the reservation expires. The customer sees a reservation-ended dialog and can choose a new time. Availability and prices are checked again."], bullets: ["Do not treat an expired hold as a confirmed booking.", "Do not restart the timer simply because the customer edits the basket or returns to an earlier screen.", "Times and sales cut-offs follow the location timezone."] },
      { id: "availability-label", title: "Understand the availability label", paragraphs: ["In the portal Options step, choose Availability only or Remaining spots. This changes the customer-visible label; it does not change capacity or make an occupied room bookable."], bullets: ["Shared capacity may show remaining customer places.", "An exclusive resource can show remaining rooms instead of customer places.", "For imported bookings, check mapped areas and exact visit intervals rather than assuming an old session ID is required."] },
    ],
  },
  {
    slug: "create-and-publish-an-activity",
    title: "Create and publish an activity",
    description: "Build a sellable experience with pricing, capacity, schedule, and booking rules.",
    category: "catalog-inventory",
    minutes: 8,
    updated: "2026-10-30",
    featured: true,
    keywords: ["activity", "experience", "session pass", "schedule", "pricing", "publish"],
    sections: [
      { id: "choose-type", title: "Choose the right product type", bullets: ["Activity: a standard scheduled experience.", "Session pass: time-based entry with session variations.", "Party bundle: a packaged event with included products.", "Voucher pack: prepaid redemptions.", "Membership: recurring or fixed-term access.", "Gift card: stored value for future purchases."] },
      { id: "build", title: "Build the activity", steps: ["Open Catalog → Activities and select Create.", "Add a clear customer-facing name, description, image, and category.", "Configure duration, capacity, eligible zones, price, taxes, and refund rules.", "Add required waivers, forms, extras, or inventory items.", "Save the activity, then create its sessions in Session Planner."] },
      { id: "publish", title: "Keep existing portal products up to date", paragraphs: ["Publish the booking portal to control which products and sections customers can see. Updates to an activity already included in that published portal are read from the current activity data; editing its details does not require republishing the portal just to refresh that product."], bullets: ["Publish again when changing the portal’s own product membership, section layout or checkout options.", "A customer with an open page receives refreshed catalog data when returning to the page or entering an activity; this is not a forced 30-second full-page refresh.", "Changes still need to satisfy sales, schedule, capacity and payment checks."] },
    ],
  },
  {
    slug: "manage-inventory-extras-and-promos",
    title: "Manage inventory, extras, and promos",
    description: "Keep stock accurate, attach optional extras, and create discounts without unintended overlap.",
    category: "catalog-inventory",
    minutes: 8,
    updated: "2026-11-21",
    keywords: ["inventory", "stock", "extras", "addons", "promo", "discount"],
    sections: [
      { id: "inventory", title: "Inventory Catalog and Stock Items", paragraphs: ["Inventory Catalog contains the products guests buy, their selling prices, tax and refund settings. Stock Items holds physical quantities, SKU, barcode, unit cost and low-stock thresholds. Link a catalog product to a Stock Item so bookings, Cashier and table orders share one stock balance."], steps: ["Select the correct location and open Catalog > Inventory Catalog. Check for an existing product before adding another.", "Select Stock Items to review existing stock records. Create each physical item once, with its name, SKU or barcode, unit, starting Stock Level, Low Stock Threshold and Unit Cost.", "Return to Inventory Catalog and select Add Catalog Product. Enter the customer-facing name and description, then continue to Price & Stock.", "Enter the selling price and select the existing Stock Item. The selector shows its SKU and stock quantity. Alternatively choose Create & link Stock Item to use the same stock editor without leaving the product form.", "If creation reports a duplicate name, SKU or barcode, close the dialog and select the existing Stock Item. Do not create separate stock records for each sales channel.", "Continue to Options, check tax and refund eligibility, and save the product.", "Open the saved product and confirm its stock link. Use Manage Stock Item or the catalog stock quantity to open the stock record."], bullets: ["No stock limit means a product has no physical stock limit. Select a Stock Item when stock should be tracked.", "Existing unlinked products retain their previous quantity settings until you deliberately link them.", "Creating a Stock Item alone does not create a sellable catalog product. Save the catalog product after creating and linking its stock.", "Recipes are outside the current setup flow. Existing recipe data is preserved.", "Review low-stock items and receive purchase orders or adjust counts before busy sessions."] },
      { id: "movement-history", title: "Follow a stock movement", paragraphs: ["Open Stock Items, select an item and choose History. Receipts, adjustments, counts and new booking, Cashier and table-order stock movements share this history. Before and After show available stock, which already excludes reserved quantities."], bullets: ["Source identifies the booking, table order or purchase order. Booking references open the booking; Cashier sales use their underlying booking reference.", "Paying an already-reserved order does not deduct stock again. Reducing reserved quantities or an eligible cancellation records a release only when stock is actually restored.", "Preparing table orders and completed bookings do not automatically put consumed goods back into stock.", "History provides Previous and Next pages, From/Through dates and source filters; the item overview shows five recent entries. Earlier sales movements cannot be reconstructed from current reservations and are not backfilled.", "Staff is shown when recorded. Automated movements currently appear as System. This history does not replace payment or refund records."] },
      { id: "sample-check", title: "Demo stock and payment checklist", paragraphs: ["Use a demo location and sandbox payments. The following numbers are expected results for a simple product linked one-to-one to a Stock Item; they are a checklist, not a record of a completed test."], table: { columns: ["Action", "Expected stock from 20 units"], rows: [["Save the linked product", "20"], ["Create a booking for 2 units", "18"], ["Pay that booking", "18 - no second deduction"], ["Sell 1 unit through Cashier", "17 after the sale, with no extra payment deduction"], ["Submit a table order for 3 units", "14"], ["Pay the table order", "14 - no second deduction"]] }, bullets: ["Refresh Stock Items after each step and confirm the same item ID is being checked.", "Record booking/order IDs, quantity, tax, total, payment status and remaining balance.", "Do not retry an uncertain payment until its existing transaction status is checked.", "To test restoration separately, submit a pending unpaid table order for one unit, then cancel it: stock should fall by one and return once. Preparing orders follow different restoration rules."] },
      { id: "row-actions", title: "View or edit an inventory row", paragraphs: ["Open the row’s three-dot actions menu. View, Edit and Delete labels appear beside their icons without hovering. Actions available to you depend on your permissions and the item."], bullets: ["Use View to review details before changing an item.", "Use Edit to update the intended record; confirm the location and item name before saving.", "Use stock receipts or adjustments for quantity corrections. Deleting an item is not a stock adjustment."] },
      { id: "stock-check", title: "Check booking, Cashier and table stock", paragraphs: ["Creating a booking with linked inventory reserves its physical stock. Later payment must not deduct the same units again. Booking quantity changes adjust the reservation difference. Table orders reserve stock when submitted."], steps: ["In a demo location, record a sample item’s starting stock.", "Create a booking for two units and confirm stock falls by two. Record its payment and confirm stock does not fall again.", "Sell the same item in Cashier, then submit it from a table QR menu. Check the remaining physical stock after each order.", "Review order and payment records before retrying a transaction."], links: [{ slug: "manage-table-qr-and-live-orders", label: "Table QR settings, guest details and cancellation rules" }] },
      { id: "extras", title: "Offer independently selectable extras", steps: ["Create the extra and its available variations and prices.", "Attach it to the intended activity or package and choose whether it appears on the add-ons page.", "Test selecting multiple variations, such as Cheese pizza and Pepperoni pizza together.", "Check each variation’s own quantity, basket line and total."], bullets: ["Optional extras can be skipped with Continue without extras.", "Continue becomes available after at least one extra is selected and its quantity is valid.", "Required add-ons cannot be skipped; keep at least one required selection."] },
      { id: "promos", title: "Create a safe promotion", paragraphs: ["Define the discount type, value, eligible products, customer conditions, usage limit, and active dates. Avoid overlapping automatic promotions unless stacking is intentional."], callout: { tone: "warning", title: "Test the total", text: "Before sharing a promo code, place a test order and verify discount, tax, and refund behavior." } },
    ],
  },
  {
    slug: "manage-table-qr-and-live-orders",
    title: "Set up table QR codes and manage live orders",
    description: "Configure table numbers and guest details, process table orders, and understand when cancellation restores stock.",
    category: "payments-pos",
    minutes: 7,
    updated: "2026-11-21",
    keywords: ["table QR", "guest details", "optional", "required", "hidden", "live orders", "cancel", "physical stock"],
    sections: [
      { id: "tables", title: "Create and print table QR codes", steps: ["Open Cashier at the correct location and choose Table QR in the sidebar, or Table QR & settings from Live Orders.", "Enter the highest table number in Create tables numbered 1 through, then choose Generate.", "Print the QR for each table and scan it to verify the location, table and menu before placing it on the table."], bullets: ["Entering 10 creates any missing tables numbered 1 through 10; it does not add 10 more tables.", "Lowering this number does not remove existing tables or change printed QR codes.", "Tables with order history cannot be deleted."] },
      { id: "guest-details", title: "Choose the guest details requirement", paragraphs: ["In Table QR & settings, choose Guest details requirement and save. This setting applies to the location’s table menu. Changing it requires permission to manage the location."], table: { columns: ["Option", "Guest checkout"], rows: [["Optional", "Name, email and phone can be left blank. Supplied contact details must be valid."], ["Require name and either email or phone", "The guest must provide a name and a valid email address or phone number. Both contact methods are not required."], ["Do not ask for guest details", "Contact fields are hidden and details are not collected."]] }, bullets: ["Staff can review supplied details in Live Orders.", "These details do not automatically create or link a customer profile or send email or SMS."] },
      { id: "guest-order", title: "Order from a table", steps: ["Scan the table QR, choose items and review quantities and totals.", "Enter guest details if requested and submit the order.", "Staff find the order under Live Orders → Active, verify the table and items, and choose Start preparing.", "Use Collect payment, verify the payment result, and choose Serve when the order is delivered."], callout: { tone: "info", title: "Table orders and activity bookings are separate", text: "A table QR submits a food or retail order. It does not book an activity session, issue admission tickets or complete waivers. Use the booking flow for activities." } },
      { id: "live-orders", title: "Use the live order dashboard", paragraphs: ["The Cashier sidebar remains available while viewing Live Orders. Use Active for open orders and History for delivered or cancelled orders. Search and filter by table or date to locate a record. The list refreshes automatically; Refresh also requests an update."] },
      { id: "cancel-stock", title: "Cancel an order and check stock", table: { columns: ["Order state", "Cancellation and stock"], rows: [["Pending and unpaid", "Cancel order restores its reserved physical stock once."], ["Preparing and unpaid", "Cancel order does not restore ingredients already treated as consumed."], ["Paid or payment in progress", "Cancellation is blocked until the payment is resolved through the supported payment workflow. Cancellation does not issue a refund."]] }, bullets: ["Read the confirmation before cancelling.", "Cancelled orders remain in History for review.", "Collecting payment or marking an order served must not deduct reserved stock a second time."], links: [{ slug: "manage-inventory-extras-and-promos", label: "Set up and check shared physical stock" }] },
    ],
  },
  {
    slug: "create-and-manage-promotions",
    title: "Create and manage promotions",
    description: "Build a promo, choose eligible products and channels, set usage limits, and understand its live status.",
    category: "catalog-inventory",
    minutes: 9,
    updated: "2026-09-28",
    featured: true,
    keywords: ["promo", "promotion", "discount code", "eligible activities", "sales channels", "expiry", "usage limit"],
    sections: [
      { id: "offer", title: "1. Set up the offer", steps: ["Open Catalog → Promos and choose Create New Promo.", "Enter a customer-facing name and a unique promo code.", "Choose percentage or fixed amount and enter the discount value.", "Select specific eligible activities, or leave the list empty to apply the promo to every eligible activity."], callout: { tone: "info", title: "Eligible activities are optional", text: "Leave the field empty only when the business truly intends the promo to work across every eligible activity." } },
      { id: "dates", title: "2. Add booking and redemption rules", bullets: ["Booking cut-off controls the last date the code can be entered.", "Redemption dates control when the booked activity may occur.", "Selected weekdays and times narrow redemption to specific sessions.", "The location timezone is used for every date and time comparison."] },
      { id: "channels", title: "3. Choose real sales channels", paragraphs: ["Only select channels enabled for the active location. Typical supported channels are Point of sale and Online checkout; unavailable kiosk or manager channels should not be offered."], bullets: ["When the channel rule is off, the promo can be used in every supported channel.", "When it is on, at least one available channel must be selected."] },
      { id: "limits", title: "4. Set usage limits", bullets: ["Per code limits the total uses of that promo code.", "Per customer limits repeat use by the same customer.", "Per booking rules limit how many discounted items can be included in one checkout.", "Allow multiple uses only when the offer is designed to stack inside the same booking."] },
      { id: "status", title: "Read promo status", paragraphs: ["The promo list should display a readable Active, Scheduled, Expired, or Inactive status together with its expiry date. A numeric status value is not customer- or staff-friendly."], callout: { tone: "success", title: "Example", text: "SUMMER20 gives 20% off selected Session Passes online, Monday–Friday from 10:00 to 17:00, until 31 August, with one use per customer." } },
    ],
  },
  {
    slug: "manage-customer-profiles",
    title: "Create and manage customer profiles",
    description: "Keep customer details accurate and understand memberships, vouchers, forms, and booking history.",
    category: "customers-products",
    minutes: 5,
    updated: "2026-08-07",
    featured: true,
    keywords: ["customer", "profile", "duplicate", "booking history", "contact"],
    sections: [
      { id: "create", title: "Create a customer", steps: ["Open Customers and select Add Customer.", "Search existing customers by email and phone first.", "Enter name and valid contact information.", "Add optional address, birthday, tags, or notes only when relevant.", "Save and confirm the customer appears in the active location."] },
      { id: "profile", title: "Understand the profile", bullets: ["Overview: contact details and account summary.", "Bookings: reservation history and upcoming visits.", "Memberships, gift cards, and vouchers: issued products and balances.", "Forms and waivers: completed customer documents.", "CRM activity: messages, tags, and engagement where enabled."] },
      { id: "missing", title: "A customer was created but is missing", paragraphs: ["Confirm the active location, clear search filters, and search the exact email address. Customer visibility is location-scoped; a profile created in one location may not appear in another unless it is linked there."], callout: { tone: "warning", title: "Avoid duplicates", text: "Do not create a second profile until you have searched by both email and phone." } },
    ],
  },
  {
    slug: "gift-cards-vouchers-and-memberships",
    title: "Gift cards, voucher packs, and memberships",
    description: "Issue, find, and use customer products while keeping balances and status clear.",
    category: "customers-products",
    minutes: 7,
    updated: "2026-10-30",
    keywords: ["gift card", "voucher", "membership", "balance", "redeem"],
    sections: [
      { id: "difference", title: "Choose the correct product", bullets: ["Gift card: stored monetary value used to pay for eligible purchases.", "Voucher pack: a prepaid number of redemptions for selected activities.", "Membership: recurring or fixed-term access and discounts linked to a member."] },
      { id: "issue", title: "Issue to a customer", steps: ["Create and publish the product in Catalog.", "Open the customer profile or complete an eligible sale.", "Select the correct product and verify price, currency, validity, and recipient.", "Complete payment and confirm the issued record appears under Customers."] },
      { id: "purchase-versus-issue", title: "Product versus issued record", paragraphs: ["A catalog product defines what can be sold. The Customers lists show records that have actually been issued after a completed purchase or a staff-issued transaction."], callout: { tone: "info", title: "Why a gift product can exist with zero cards", text: "Creating a Gift Card product does not create an issued card. Complete a sale or issue it to a customer before it appears in the issued Gift Cards list." } },
      { id: "troubleshoot", title: "When an issued product does not load", paragraphs: ["Confirm the active location and module access, then clear filters and retry. If the request is cancelled or times out, capture the page URL, customer email, approximate time, and browser network request before contacting support."], callout: { tone: "info", title: "Do not reissue immediately", text: "Check the customer profile and payment history first to avoid creating duplicate value." } },
      { id: "where-to-redeem", title: "Where customers redeem each benefit", bullets: ["Promo codes, vouchers and membership tokens are managed from the booking basket.", "Checkout can open the same basket controls to review or change a saved benefit.", "Gift cards are a payment method in checkout, not a second promo discount. Their balance and any required PIN or amount are checked there.", "Eligibility, balance and combination rules are checked by the server. Applying one benefit does not guarantee every other benefit can stack."] },
    ],
  },
  {
    slug: "create-and-configure-memberships",
    title: "Create and configure a membership",
    description: "Set up membership content, pricing plans, included benefits, sales rules, and checkout details from end to end.",
    category: "customers-products",
    minutes: 12,
    updated: "2026-09-28",
    featured: true,
    keywords: ["membership", "membership plan", "benefits", "recurring", "redemption", "purchase limits", "checkout rules", "minimum payments"],
    sections: [
      { id: "example", title: "Example used in this guide", paragraphs: ["Create a Family Fun Membership with a $69 monthly Family plan. Members receive 20% off selected Session Passes once per day, can cancel after three successful payments, and may add Grip Socks during checkout."], callout: { tone: "success", title: "Before you begin", text: "Create the products used by a benefit or extra before configuring the membership." } },
      { id: "content", title: "1. Add customer-facing content", steps: ["Open Customers → Memberships and select Create Membership.", "Enter the membership name and short description.", "Optionally enable a detailed description and image.", "Add consistent tags for internal search and management.", "Continue to Membership plans."], bullets: ["Name is required and appears across Admin, POS, and online checkout.", "The short description should explain the value in one sentence.", "The detailed description is best for eligibility, exclusions, and member expectations."] },
      { id: "plans", title: "2. Create a membership plan", paragraphs: ["A membership is the product; plans are the pricing choices inside it. You can offer Individual, Family, or Annual plans under one membership."], steps: ["Select Create Plan or edit the default Individual Membership plan.", "Enter a plan name, price, and payment frequency.", "For a custom frequency, enter the repeat interval and unit.", "Save the plan only after its benefits and restrictions are complete."], bullets: ["One-off payment creates a fixed purchase.", "Per day, week, month, or year creates recurring billing.", "Custom supports intervals such as every three months."] },
      { id: "benefits", title: "Configure included benefits", paragraphs: ["Each benefit needs both a value and at least one selected product. Use the product selector to search across Session Passes, Party Bundles, Extras, Inventory, and Voucher Packs."], steps: ["Choose percentage or fixed-amount discount.", "Enter the value, such as 20% or $10.", "Select the eligible products in the popup and apply them.", "Set the redemption quantity and period, such as 1 per day.", "Optionally add a concise POS benefit name.", "Use Add benefit for additional entitlements."], callout: { tone: "info", title: "Benefit example", text: "20% off the 60 Minute Session Pass, redeemable once per day, with the POS label “Family member session discount”." } },
      { id: "plan-rules", title: "Set plan purchase and validity rules", bullets: ["Purchase limits cap the minimum and maximum quantity in one checkout.", "Make ticket compulsory marks the plan as required in the associated purchase flow.", "Days valid from purchase or redemption apply to one-off plans; recurring billing controls recurring-plan validity.", "Purchase date range controls when this particular plan may be bought.", "Redemption date range, weekdays, and times control when its benefits may be used.", "Reporting category changes where plan revenue is grouped.", "Hide from online sales makes the plan available only to staff channels."] },
      { id: "sales", title: "3. Configure sales and cancellation", steps: ["Choose whether eligible membership transactions may be refunded.", "Select an online sales period or leave it as Anytime.", "Choose Cancel anytime, End of billing cycle, After minimum payments, or Staff approval required.", "When using minimum payments, enter at least one successful payment.", "Continue to Checkout."], callout: { tone: "warning", title: "Sales period is different from plan purchase dates", text: "The membership sales period controls the whole product. A plan purchase range can narrow one plan further; both rules must allow the purchase." } },
      { id: "checkout", title: "4. Finish checkout rules", steps: ["Enable Extras and select items customers may add while buying the membership.", "Enable Instructions for information sent in the confirmation email.", "Enable Terms and conditions for membership-specific rules shown after location terms.", "Review each completed step and create the membership."], callout: { tone: "success", title: "Complete example", text: "Family Fun Membership → Family Monthly → $69 per month → 20% off selected Session Passes → 1 redemption per day → cancel after 3 payments → optional Grip Socks." } },
      { id: "customer-journey", title: "What the customer experiences", steps: ["The customer finds the membership in the online catalog.", "They select an available plan and any extras.", "They accept terms and complete payment.", "The issued membership appears on the customer account.", "At a later booking, the customer applies the membership and receives the eligible benefit within its redemption rules."] },
    ],
  },
  {
    slug: "set-up-and-publish-a-waiver",
    title: "Set up and publish a waiver",
    description: "Create the customer agreement, signing rules, captured data, and published version required by booking flows.",
    category: "customers-products",
    minutes: 8,
    updated: "2026-10-30",
    keywords: ["waiver", "agreement", "signature", "minors", "expiry", "publish", "no active waiver"],
    sections: [
      { id: "open", title: "Choose signing ownership first", steps: ["Open Connected Apps → Waiver Setup for the correct location.", "Choose Movira internal when the customer signs inside Movira.", "Choose an external signing owner only when customers will sign on a provider-hosted page.", "For internal signing, configure Agreement, Signing rules, Customer data and Publishing."], callout: { tone: "info", title: "Connections are independent of ownership", text: "Internal Movira signing can still send completed data to an external API or allow provider lookup. External signing, outbound delivery and lookup are different capabilities." } },
      { id: "rules", title: "Configure signing rules", bullets: ["Require digital signature when a drawn or typed signature is mandatory.", "Include minors by default when guardians normally sign for attending children.", "Set Valid for to control how many days a signed waiver remains active.", "Set the minimum signing age; younger customers require a parent or guardian.", "Enable expiry reminders only when customer email delivery is configured."] },
      { id: "data", title: "Collect the required signing data", paragraphs: ["The signing flow separates First name and Last name. Configure the required customer information and acknowledgements before testing. A connected provider may require additional fields such as date of birth, phone or a PNG signature."], bullets: ["Use the provider’s actual required fields and payload mapping.", "Removing a mapping does not remove that requirement from the provider’s API.", "Only a successful signed submission should be recorded as completed; viewing or opening a waiver is not a signature."] },
      { id: "publish", title: "Save changes and publish the agreement", steps: ["Save the agreement changes and review the customer-facing content.", "Choose whether a revision applies to future signers or requires a new signature from existing customers, as offered in Publishing.", "Publish the agreement to make it active for customer signing.", "Test the signing link and inspect the completed record."], callout: { tone: "info", title: "Agreement publishing and connection saving differ", text: "Saving a provider connection generates or updates integration credentials. It does not publish the internal legal agreement." } },
    ],
  },
  {
    slug: "configure-pos-and-card-readers",
    title: "Configure POS terminals and card readers",
    description: "Route the POS channel, create tills, pair readers, and verify card-present payments.",
    category: "payments-pos",
    minutes: 9,
    updated: "2026-10-08",
    featured: true,
    keywords: ["POS", "terminal", "reader", "pairing code", "gateway", "Stripe", "Nuvei"],
    sections: [
      { id: "requirements", title: "Before adding a terminal", bullets: ["The POS module must be assigned to the location in Movira Control.", "A compatible location payment credential must be saved and successfully tested.", "The POS / card terminal channel must be routed to that provider.", "Demo locations use sandbox credentials; production locations use live credentials."] },
      { id: "terminal", title: "Create a till and reader", steps: ["Open Connected Apps → POS / Terminals.", "Select Add Terminal and enter a recognizable till name.", "Use the generated one-time pairing code to connect the cashier device.", "Add a card reader under that terminal.", "Register a real reader with the provider code or use a simulator only in demo mode.", "Set one reader as the default and run a small test payment."] },
      { id: "pairing", title: "About pairing codes", paragraphs: ["A pairing code links a cashier device to a specific terminal. It is short-lived and should be treated like a temporary password. Regenerate it if it expires or was exposed."], callout: { tone: "warning", title: "Reader is not the till", text: "A terminal is the cashier station. A reader is the physical or simulated card device attached beneath it." } },
    ],
  },
  {
    slug: "configure-payment-gateways-and-routing",
    title: "Configure payment gateways and routing",
    description: "Connect Stripe, Nuvei, or Razorpay and route each location payment channel safely.",
    category: "payments-pos",
    minutes: 8,
    updated: "2026-10-08",
    featured: true,
    keywords: ["gateway", "routing", "Stripe", "Nuvei", "Razorpay", "sandbox", "live", "location"],
    sections: [
      { id: "provider", title: "Choose a supported provider", paragraphs: ["Movira supports Stripe, Nuvei, and Razorpay for hosted online payments. Stripe and Nuvei can also support card-present flows when the required terminal integration and POS module are configured."], bullets: ["Stripe: online checkout, payment links, recurring payments, and supported Stripe Terminal setups.", "Nuvei: hosted online checkout and payment links, recurring payments, and supported Nuvei terminal setups.", "Razorpay: online checkout and payment links; no Movira card-terminal integration."] },
      { id: "scope", title: "Choose credential scope", paragraphs: ["An organization-wide credential is available to every location in the organization. A location-specific credential overrides the organization credential only for that location when the route uses the same provider and mode."], callout: { tone: "info", title: "Separate from Movira subscription billing", text: "These credentials collect payments from your guests. Movira uses a separate platform-owned credential to collect SaaS subscription invoices." } },
      { id: "connect", title: "Add and test credentials", steps: ["Open Payments → Gateways.", "Choose Add gateway and select the provider.", "Choose organization-wide or a specific location.", "Select Sandbox for a demo location or Live for a production location.", "Enter the provider fields and run Test connection.", "Save only after the test succeeds."] },
      { id: "route", title: "Route each payment channel", steps: ["Open the location or the Routing view.", "Choose Online booking, Payment link, Recurring, Kiosk, or POS / card terminal.", "Select a provider and the mode required by the location.", "Save the route and confirm it resolves to an active credential.", "For POS, register a terminal and reader after the POS route is ready."] },
      { id: "rules", title: "Understand the safeguards", bullets: ["Demo locations accept sandbox credentials and routes only.", "Production locations accept live credentials and routes only.", "A saved credential does nothing until a channel route points to its provider and mode.", "Movira resolves a matching location credential first, then an organization-wide credential. A disabled location override blocks unsafe fallback; if no active match exists, the route is unavailable.", "Provider secrets are encrypted and are not displayed again after saving."] },
      { id: "troubleshoot", title: "When a route is not ready", bullets: ["Confirm the credential scope, provider, and mode match the route.", "Run Test connection again after rotating provider keys.", "For Nuvei online payments, confirm the deployed webhook/DMN URL is public HTTPS.", "For terminals, confirm the POS module, terminal registration, reader assignment, and provider mode.", "Do not test real cards against a sandbox route."] },
    ],
  },
  {
    slug: "take-payments-and-send-payment-links",
    title: "Take payments and send payment links",
    description: "Choose the correct payment channel and safely recover when a customer has not completed payment.",
    category: "payments-pos",
    minutes: 6,
    updated: "2026-10-08",
    keywords: ["payment", "payment link", "cash", "card", "outstanding", "resend"],
    sections: [
      { id: "channels", title: "Use the correct channel", bullets: ["Online booking: checkout on the public booking portal.", "Payment link: a secure hosted link sent to a customer.", "POS / card terminal: in-person card-present transactions.", "Recurring: scheduled membership payments where enabled."] },
      { id: "link", title: "Send or resend a payment link", steps: ["Open the booking or SaaS invoice with an outstanding balance.", "Select Send payment link.", "Confirm the recipient email, amount, currency, and expiry.", "Send the link and review the event history.", "Use Resend only if the existing invoice remains unpaid."] },
      { id: "safety", title: "Payment safety", paragraphs: ["Never ask a customer to send card details by email or chat. Movira stores provider references rather than displaying full card credentials."], callout: { tone: "warning", title: "Live versus sandbox", text: "Sandbox transactions cannot make a production location live or settle real funds." } },
    ],
  },
  {
    slug: "refund-a-payment",
    title: "Refund a payment",
    description: "Review eligibility, submit a full or partial refund, and confirm provider status.",
    category: "payments-pos",
    minutes: 5,
    updated: "2026-08-07",
    keywords: ["refund", "partial refund", "void", "payment history"],
    sections: [
      { id: "review", title: "Review before refunding", bullets: ["Confirm the original transaction succeeded.", "Check the refundable balance and policy.", "Review previous refunds and pending operations.", "Confirm whether booked items also need cancellation or inventory restoration."] },
      { id: "submit", title: "Submit the refund", steps: ["Open the booking Payments tab or Refund Operations queue.", "Choose full or partial refund.", "Enter the amount and a clear internal reason.", "Confirm once and wait for the provider response.", "Review payment history and customer notification status."] },
      { id: "pending", title: "If a refund is pending", paragraphs: ["Do not submit another refund. Provider processing can be asynchronous. Refresh the operation after a short interval and escalate with the booking number and transaction reference if the status does not resolve."], callout: { tone: "warning", title: "Refunds are financial actions", text: "Only users with explicit refund permission should perform this workflow." } },
    ],
  },
  {
    slug: "build-and-publish-a-staff-schedule",
    title: "Build and publish a staff schedule",
    description: "Create positions, assign shifts, resolve conflicts, and publish the schedule to your team.",
    category: "workforce",
    minutes: 7,
    updated: "2026-11-08",
    keywords: ["staff", "schedule", "shift", "position", "publish", "overnight", "copy previous week"],
    sections: [
      { id: "prepare", title: "Prepare the schedule", steps: ["Select the correct location and confirm its timezone.", "Create departments and positions in Staff → Team → Positions.", "Confirm the employee’s employment dates, effective position assignments and approved availability.", "Review Staff Settings for planned breaks, employee confirmation, approval policies and workload guardrails. Opening hours and closures are maintained separately."] },
      { id: "build", title: "Build and publish", steps: ["Open Staff → Schedule → Planner and choose the day or week.", "Use Regular staff for named employees. Areas & shifts appears when enabled in Scheduling settings. Party & activities is expandable inside that view, or a separate tab when only booking staffing is enabled.", "Add a shift with its date, position, start/end times, planned break and eligible employee; leave it unassigned for open coverage.", "Save drafts and review overlap, availability, leave, position, closure and workload checks.", "Publish when ready. Employees see published assigned shifts; they cannot see planning drafts."], callout: { tone: "info", title: "Overnight shifts", text: "A shift starting at 10 PM and ending at 10 AM the next day belongs to its starting shift date. Multiple non-overlapping shifts can exist on the same date." } },
      { id: "availability", title: "Read availability before assigning", paragraphs: ["Each employee’s calendar cells show approved availability even before you add a shift. Red identifies unavailable time or leave; amber identifies restricted hours or an availability-override warning; neutral text indicates no saved preference. Position colours remain separate.", "Allow managers to schedule outside availability is off unless enabled for the location. When enabled, an authorized scheduler must give a reason for an override. This does not override approved leave, overlapping shifts, employment dates or position eligibility. Employees cannot use this permission to claim conflicting shifts themselves."], links: [{slug:"staff-settings-reference",label:"Configure planner views and approval policies"}] },
      { id: "rates", title: "Check the shift rate", paragraphs: ["For one assigned employee, Pay rate displays the start date’s location holiday rate, or 1× on a normal day. Holiday eligibility still matters. To set an individual rate, edit the field and provide the required reason. Clear the custom value to restore the location default.", "An overnight shift can cross two calendar dates with different holiday rules. A shift rate changes the treatment of covered worked time, not the punch duration or overtime thresholds."], links:[{slug:"configure-holidays-and-staff-pay-rates",label:"Understand holiday defaults and shift overrides"}] },
      { id: "reuse", title: "Copy a week or use a template", steps: ["For recurring coverage, open the destination week and choose Copy previous week.", "Review ready shifts and skipped reasons. Existing shifts remain unchanged.", "Copy as drafts, edit the new week and publish.", "Alternatively create a reusable time pattern under Shift templates, then generate drafts for a date range, weekdays and position."], bullets: ["Outside availability means the copied time does not fit the employee’s approved pattern for the destination date.", "A template is optional; Add shift remains available for one-off work.", "Personal holiday-rate overrides are not copied to another week."] },
      { id: "changes", title: "Handle changes", paragraphs: ["After publishing, notify affected team members when editing or deleting shifts. Use the marketplace and approval flow for offers, swaps, and open-shift claims."], callout: { tone: "info", title: "Draft versus published", text: "Draft schedules are planning data. Employees should act only on the latest published schedule." } },
    ],
  },
  {
    slug: "time-clock-leave-and-approvals",
    title: "Time clock, leave, and approvals",
    description: "Manage attendance exceptions, timesheets, leave requests, availability, and shift transfers.",
    category: "workforce",
    minutes: 6,
    updated: "2026-11-08",
    keywords: ["time clock", "timesheet", "leave", "availability", "approval", "paid break", "temporary staff"],
    sections: [
      { id: "attendance", title: "Attendance workflow", steps: ["Employees open Clock in the employee portal and check their work profile/location.", "Use an enabled verification method to clock in. Unscheduled work must be permitted by the location policy.", "Select a saved paid/unpaid type when starting a break; end the break when returning, then clock out at the actual finish.", "Managers use Staff → Time & attendance to investigate exceptions, review corrections and approve recorded weeks."], callout: { tone: "info", title: "Hours appear automatically", text: "Employees do not need to submit a week for managers to see it. Closing the browser or screen does not itself create a checkout punch." } },
      { id: "leave", title: "Leave and availability", bullets: ["Availability indicates when a team member can normally work.", "Time off is a dated leave request requiring the configured approval. Managers review leave and initial or changed availability under Time & attendance → Approvals.", "Shift marketplace handles offers, swaps, and open-shift claims."] },
      { id: "reports", title: "Review recorded hours", paragraphs: ["Managers open Timesheets, choose a date range and status, and inspect daily sessions before approval. Staff Reports summarizes recorded hours and approved leave across selected dates. Recorded hours, overtime classifications and holiday-rate information are not a complete monetary payroll calculation."], callout: { tone: "warning", title: "Timezone matters", text: "Use the location timezone when entering historical punches. Overnight attendance stays on its starting work date; holiday reporting can split actual hours at calendar midnight." } },
    ],
  },
  {
    slug: "send-a-campaign",
    title: "Create and send a CRM campaign",
    description: "Choose an audience, build content, run preflight checks, control delivery, and monitor campaign results.",
    category: "crm-communications",
    minutes: 10,
    updated: "2026-10-30",
    featured: true,
    keywords: ["CRM", "campaign", "email", "audience", "template", "drip", "pause", "stop", "RSS"],
    sections: [
      { id: "audience", title: "Define the audience", paragraphs: ["Start with a clear purpose and choose the smallest relevant customer segment. Review filters, exclusions, consent, and the estimated eligible recipient count before writing content."], bullets: ["Customers without an email address cannot receive an email campaign.", "Unsubscribed, complained, or suppressed addresses are excluded automatically.", "Use Customers → bulk selection → Send email when the campaign begins from a selected group of customers."] },
      { id: "campaign-type", title: "Choose the campaign type", bullets: ["Standard campaigns send one message to the eligible audience.", "Drip campaigns send configured steps over time and show enrollment progress in campaign activity.", "RSS campaigns check a feed and create sends from new eligible items using the selected segment and template.", "Customer bulk email starts from Customers; it is not a separate campaign section in the main navigation."] },
      { id: "build", title: "Prepare content and run preflight", steps: ["Open CRM → Marketing → Emails and open the campaign’s queue/send configuration.", "Choose the audience and an active verified sender that supports marketing for this location.", "Choose a marketing/shared template or write direct email content where the composer offers that choice.", "Enter the subject and all required sender, message and business-address information.", "For drip campaigns, configure every email step and wait; each email step needs its own content.", "Run preflight after changing content, audience or delivery settings.", "Review eligible, excluded and queueable recipients, then queue or schedule."] },
      { id: "delivery", title: "Schedule and pace delivery", bullets: ["Leave the send date/time blank to start immediately, or provide a complete future date/time in the location timezone.", "Emails per batch and minutes between batches control delivery pacing.", "Restrict delivery days and hours when the campaign should wait outside an allowed window.", "A segment audience is evaluated by the background audience job when queued; it is not a fixed recipient list merely because the dialog was opened.", "Pause and Resume control remaining queued work. Stop cannot recall email already accepted by the provider."] },
      { id: "monitor", title: "Monitor delivery and results", paragraphs: ["Use Statistics for delivery, opens, clicks, bounces, complaints, unsubscribes, and conversions. Open Campaign activity for recipient-level progress and events. Failed Inbox contains messages that need attention; Queue Monitor and Audit Logs provide operational detail when deeper diagnosis is required."], bullets: ["Queued means the message is waiting for worker capacity, a sending limit, or its delivery window.", "Failed messages include the last recorded reason and may offer a controlled retry.", "Paused and stopped are campaign controls; they do not recall email already accepted by the provider.", "Do not repeatedly resend to bounced, complained, unsubscribed, or suppressed contacts."], callout: { tone: "info", title: "Transactional emails", text: "Booking confirmations and other system emails use the Transactional channel, templates, failed inbox, and notification-event configuration." } },
    ],
  },
  {
    slug: "manage-crm-contacts-and-filters",
    title: "Manage CRM contacts and advanced filters",
    description: "Manage customers, tags, segments, sync history, advanced filters, and bulk actions from one CRM workspace.",
    category: "crm-communications",
    minutes: 9,
    updated: "2026-10-30",
    keywords: ["CRM", "contacts", "customers", "filters", "segments", "tags", "sync history", "bulk email"],
    sections: [
      { id: "workspace", title: "Understand the Customers workspace", bullets: ["Customers contains searchable contact records, configurable columns, profiles, and bulk actions.", "Tags manages reusable labels used for search, segmentation, and automation.", "Segments stores reusable static or rule-based audiences.", "Sync History shows webhook runs, processed rows, timestamps, and row-level errors from the core customer sync."] },
      { id: "contact-data", title: "Keep contact data usable", paragraphs: ["Email is required when a CRM customer is created manually; phone is optional. A deleted core customer is removed from CRM rather than retained as a normal campaign contact."], bullets: ["Use one valid email address per customer.", "Add phone only when it is available and permitted for use.", "Use custom fields for information that does not fit a built-in field.", "Correct invalid or duplicate details before adding the customer to a campaign."] },
      { id: "filters", title: "Build an advanced filter", steps: ["Open CRM → Customers and select Advanced filters.", "Choose a field such as name, email, activity, date of birth, created date, or last activity.", "Choose an operator that matches that field.", "Select or enter the value. Fields such as activity use a searchable list of existing values.", "Add more conditions and preview the matching customers.", "Save the filter as a reusable segment when the audience will be used again."] },
      { id: "operators", title: "Use the right operator", bullets: ["Text and select fields offer only relevant choices such as is, is not, contains, starts with, ends with, filled, or not filled.", "Number fields support equal, not equal, greater or less than, inclusive comparisons, and between.", "Date operators are grouped into Fixed date, Dynamic date, and Field status.", "Fixed date includes exact date, date range, before, and after.", "Dynamic date includes today, yesterday, day of month, rolling past or future periods, exact days, weeks, or months ago, and relative date ranges.", "Date values use the shared calendar picker so the displayed format and saved date stay consistent."] },
      { id: "segments", title: "Use tags and segments", paragraphs: ["Tags describe a customer. Segments define an audience. A segment can be used by campaigns, bulk enrollment, and automation without rebuilding the same filter each time."], steps: ["Apply consistent tags to customers or use a bulk tag action.", "Create a segment from customer rules or the current advanced filter.", "Preview and refresh the segment count before a large send.", "Open the segment action menu to email or enroll its customers in a published workflow."] },
      { id: "bulk-email", title: "Email selected customers", steps: ["Select the customers on the current result set.", "Choose Send email from the bulk actions.", "Review the selected audience and exclusions.", "Create a new campaign or continue the generated draft in Marketing.", "Test, schedule, or send the campaign from the campaign workflow."], callout: { tone: "warning", title: "Selection is not consent", text: "A selected customer can still be excluded because of unsubscribe, complaint, suppression, missing email, or other delivery safeguards." } },
      { id: "sync-history", title: "Read Sync History errors", paragraphs: ["Completed with errors means the sync run finished but one or more rows were rejected. Open the run to see the row, source customer ID, timestamp, and exact validation reason."], bullets: ["“Contact requires an email” means the source customer did not provide the email required by the CRM contact rule.", "Correct the source customer and retry the sync instead of creating a duplicate CRM record.", "A completed run with zero row errors needs no manual repair."], callout: { tone: "info", title: "Location scope", text: "Customers, tags, segments, and sync history always belong to the active location. Confirm the location selector before editing or troubleshooting." } },
      { id: "selection-and-format", title: "Selection across search and display formats", bullets: ["Selecting customers and then searching should preserve the existing selection so you can build an audience across searches.", "Review the total selected audience before a bulk send; the visible search results are not necessarily the entire selection.", "Phone display follows country formatting, including Canadian-style parentheses where applicable.", "Read formatted dates with the month name, and distinguish customer creation from last activity."] },
    ],
  },
  {
    slug: "set-up-an-email-sending-domain",
    title: "Set up and verify an email sending domain",
    description: "Add a sending subdomain, copy its DNS records correctly, and understand verification status.",
    category: "crm-communications",
    minutes: 9,
    updated: "2026-10-30",
    keywords: ["email domain", "DNS", "SPF", "DKIM", "DMARC", "verification"],
    sections: [
      { id: "choose-domain", title: "Choose a sending subdomain", paragraphs: ["Use a subdomain such as email.example.com instead of the root domain used by your main website. This separates marketing reputation from normal business mail while keeping your brand recognizable."], callout: { tone: "info", title: "One-time setup", text: "Your organization configures the domain once. Movira then uses the verified domain for approved senders in that workspace." } },
      { id: "add-records", title: "Copy the DNS records", steps: ["Open CRM → Settings → Email Setting → Dedicated Domain and add your sending subdomain.", "Open DNS records and copy each record type, Host / Name, and Required value / Target into your DNS provider.", "Movira shows a copy-ready Host / Name and the full DNS name for reference. Use the copy-ready value unless your provider explicitly asks for the full name.", "Keep CNAME and mail records set to DNS only; disable proxying, masking, or flattening for these records.", "Save every record and wait for DNS propagation."] },
      { id: "records", title: "What the records mean", bullets: ["SPF authorizes the sending service for the domain.", "DKIM records verify the message signature.", "MAIL FROM records route bounces and align the return path.", "DMARC tells receiving providers how to evaluate domain alignment and where aggregate reports go."] },
      { id: "verify", title: "Verify the setup", steps: ["Return to the DNS records dialog and choose Verify records.", "Review each record status instead of relying only on the overall badge.", "If every row is OK but the overall status is still pending, allow time for the sending provider to finish domain verification and check again.", "After the domain becomes verified, review Domain Warmup before sending a large campaign."], callout: { tone: "warning", title: "DNS changes are not instant", text: "Propagation time depends on the DNS provider and existing TTL. Repeatedly deleting and recreating correct records usually delays troubleshooting." } },
      { id: "use-case", title: "Assign the domain to the correct email type", steps: ["In Dedicated Domain, choose whether the sender/domain supports Transactional, Marketing or Both.", "Complete verification and make sure the sender is active for the selected location.", "In Domain Configuration, assign the appropriate transactional and marketing defaults and any specific message routes.", "Send a test for each email type and inspect the received From address."], callout: { tone: "info", title: "Verified is not the same as selected", text: "A verified domain enabled only for transactional mail cannot satisfy the marketing sender check. Route/default selection and the email type must match." } },
    ],
  },
  {
    slug: "understand-email-warmup-and-sending-limits",
    title: "Understand domain warmup and sending limits",
    description: "Read the warmup stages, daily allowance, usage, and capacity messages before increasing volume.",
    category: "crm-communications",
    minutes: 6,
    updated: "2026-10-30",
    keywords: ["warmup", "daily limit", "allowance", "email reputation", "capacity"],
    sections: [
      { id: "why", title: "Why warmup exists", paragraphs: ["A newly verified sending domain has little reputation. Warmup increases volume in controlled stages so mailbox providers can observe healthy engagement and low bounce and complaint rates. Completing a calendar day alone does not guarantee the next stage; sending health also matters."] },
      { id: "read-card", title: "Read the warmup card", bullets: ["Stage shows the current point in the warmup plan.", "Daily allowance is the maximum Movira currently permits for that domain today.", "Sent today shows how much of that allowance has been used.", "Remaining today is the amount still available before the next daily reset.", "Next stage explains the expected allowance after healthy completion of the current stage."] },
      { id: "large-volume", title: "Plan large sends", paragraphs: ["Do not assume a domain can send 100,000 messages immediately after the final warmup stage. Actual throughput is limited by your Movira plan, domain health, provider quota, account capacity, delivery windows, and the size of the eligible audience."], bullets: ["Split large audiences into controlled batches.", "Keep bounce and complaint rates low.", "Use Campaign Statistics and domain health before increasing volume.", "Contact Movira before a major volume increase or when dedicated sending capacity is required."] },
      { id: "blocked", title: "When sending is limited", paragraphs: ["Movira may queue or block new marketing sends when a daily allowance, plan quota, provider capacity, health threshold, or delivery window is reached. The campaign and queue screens show the applicable reason."], callout: { tone: "success", title: "After the final stage", text: "The warmup card confirms completion and shows the current operating allowance. Continue monitoring reputation; warmup completion is not unlimited sending." } },
      { id: "shared-quota", title: "Domain limits and provider quota are separate", paragraphs: ["Domain warmup and Movira delivery controls can limit an individual sender. When transactional and marketing mail use the same provider account and region, they also share that provider’s account capacity. Adding a dedicated domain does not create a separate SES daily quota for that domain."], bullets: ["Use the current account quota and sending rate shown by the provider or your Movira administrator.", "Do not use an old quota figure as a guaranteed allowance.", "A verified domain, a completed warmup and a free campaign window do not override provider capacity."] },
    ],
  },
  {
    slug: "use-the-conversations-inbox",
    title: "Use the Conversations inbox",
    description: "Connect supported channels and manage real customer conversations, assignments, statuses, and replies in one inbox.",
    category: "crm-communications",
    minutes: 12,
    updated: "2026-10-30",
    featured: true,
    keywords: ["conversations", "inbox", "Facebook", "Instagram", "website chat", "routing", "SLA", "saved replies"],
    sections: [
      { id: "channels", title: "Choose a channel", bullets: ["Facebook Messenger and Instagram Direct use Meta’s secure connection flow.", "Website Chat adds the Movira chat widget to approved websites and booking portals.", "Other channels appear only when their provider setup is available for the environment; Planned or Restricted channels cannot be connected yet.", "Every connection and conversation is scoped to the active Movira location."] },
      { id: "connect", title: "Connect Facebook or Instagram", steps: ["Open CRM → Conversations → Channels and choose Connect channel.", "Select Facebook or Instagram and continue to Meta.", "Sign in with a Meta account that can manage the required Facebook Page.", "Select the Page and grant the requested messaging permissions.", "For Instagram, confirm the professional Instagram account is linked to that Facebook Page.", "Return to Movira and confirm the channel shows Connected."] },
      { id: "website-chat", title: "Set up Website Chat", steps: ["Open Channels → Website Chat.", "Choose one of the eight launcher styles, a brand colour, and a bottom-left or bottom-right position.", "Set the widget name, button label, welcome message, pre-chat message, and message placeholder.", "Set Name, Email, and Phone individually to Off, Optional, or Required.", "Add each allowed website origin with https:// on its own line.", "Choose Preview widget to check the visitor experience without keeping the preview open.", "Create the widget, then copy the generated installation code before the closing body tag on every approved page.", "Send a test message and confirm it appears in the Inbox."] },
      { id: "work", title: "Work from the unified inbox", bullets: ["Use All, Mine, Unassigned, Open, Pending, or Resolved to control the queue.", "Filter by Facebook, Instagram, WhatsApp, or Website Chat when those channels are connected.", "Assign ownership so two team members do not answer the same conversation.", "Reply or add an Internal note from the composer.", "Watch sent, delivered, read, or failed status when the provider supplies that event.", "Resolve a finished conversation; a supported new inbound message can reopen it.", "The message panel automatically stays with the newest message while the conversation is being used."] },
      { id: "manage", title: "Configure the workspace", bullets: ["Routing & SLA controls round-robin assignment, unavailable agents, fallback inbox, response targets, and routing rules.", "Saved replies stores reusable answers with a title, shortcut, category, and message body.", "Automation stores conversation-specific trigger and action rules; execution counts appear when a supported worker runs them.", "Analytics shows live conversation volume, response time, workload, resolution, SLA, and channel performance for 7, 30, or 90 days.", "Settings controls inbox behaviour, optional assistance, resolution preferences, transcript access, and the saved retention policy."] },
      { id: "troubleshoot", title: "If messages are missing or fail", bullets: ["Confirm the channel still shows Connected and the correct workspace is selected.", "For Instagram, confirm the account remains professional and linked to the selected Facebook Page.", "Refresh the inbox filters and check whether the conversation is assigned or closed.", "Open the failed message for its provider reason before retrying.", "Reconnect the channel if permissions were removed or the social account connection changed."], callout: { tone: "warning", title: "One Movira location at a time", text: "A social account cannot be actively connected to two Movira locations. Disconnect it from the old location before connecting it to another." } },
      { id: "portal-chat", title: "Show the shared website chat on a booking portal", paragraphs: ["In Online Checkouts → Edit → Options, use Show Website Chat on this portal to control whether that portal displays the location’s shared website chat. Include in Guest AI answers controls whether the published portal’s catalog contributes to location-wide AI answers."], bullets: ["These two switches do different jobs; including products in AI answers does not by itself display the chat widget.", "AI-first or human-only behavior and team routing remain in the shared Conversations configuration.", "Verify the widget on the customer-facing portal and check that a test conversation reaches the correct location inbox."] },
    ],
  },
  {
    slug: "manage-email-suppressions-failures-and-queues",
    title: "Manage email suppressions, failures, and queues",
    description: "Understand why an email was blocked, failed, or delayed and take the safest available action.",
    category: "crm-communications",
    minutes: 8,
    updated: "2026-10-04",
    keywords: ["suppression", "failed inbox", "queue monitor", "bounce", "complaint", "retry", "audit logs"],
    sections: [
      { id: "areas", title: "Know where to look", bullets: ["Suppressions lists recipients blocked from future outbound email and records the reason.", "Failed Inbox shows marketing or transactional messages that reached a failed state.", "Queue Monitor explains queued, processing, sent, failed, stale, or recoverable work.", "Audit Logs records important marketing actions for the active location.", "Statistics summarizes campaign outcomes; it is not the place for recipient-level recovery."] },
      { id: "suppression", title: "Understand suppression reasons", bullets: ["Unsubscribe is the recipient’s marketing choice and must not be bypassed.", "Complaint means the recipient reported mail as unwanted.", "Hard bounce or invalid means the address should not be retried until it is corrected and safe.", "Manual or admin block was added by an authorized user.", "A suppression can affect future email even when the customer remains visible in CRM."] },
      { id: "failures", title: "Review a failed message", steps: ["Open Failed Inbox and select Marketing or Transactional.", "Filter or search for the recipient or message.", "Read the last error and recent message events.", "Correct the underlying audience, template, sender, domain, provider, or address problem.", "Use Retry only when the screen offers it and the cause has been corrected."], callout: { tone: "warning", title: "Do not force unsafe retries", text: "Never release or retry an unsubscribe, complaint, or permanent bounce merely to make a campaign count increase." } },
      { id: "queue", title: "Read queue status", bullets: ["Queued means the message is waiting for processing, available capacity, a delivery window, or a scheduled time.", "Processing means a worker has started the job.", "Sent or accepted means the provider accepted it; later webhook events can still report delivery or bounce.", "Stale means the item has waited longer than the monitor threshold and needs investigation.", "Recoverable means Movira can safely offer a retry after configuration or worker availability is restored."] },
      { id: "escalate", title: "Escalate with useful details", paragraphs: ["If the reason is unclear, provide support with the active location, recipient, campaign or event name, message ID when visible, exact error, and approximate time with timezone."], callout: { tone: "info", title: "Worker health", text: "Queue Monitor is useful for diagnosis, but customers do not need to operate deployment workers. If processing is unavailable across many messages, contact your Movira administrator or support team." } },
    ],
  },
  {
    slug: "build-and-monitor-crm-automation",
    title: "Build and monitor a CRM automation",
    description: "Create a location-scoped workflow, test it safely, publish it, enroll customers, and review execution results.",
    category: "crm-communications",
    minutes: 11,
    updated: "2026-10-30",
    keywords: ["automation", "workflow", "trigger", "wait", "if else", "enrollment", "execution logs"],
    sections: [
      { id: "lifecycle", title: "Understand workflow status", bullets: ["Draft workflows can be edited and tested without accepting automatic events.", "Published workflows can respond to matching supported events and can be used for customer or segment enrollment.", "Paused workflows remain saved but should not accept new automatic enrollments.", "Enrollment History tracks bulk enrollment jobs; Execution Logs shows each customer run and its step results."] },
      { id: "build", title: "Build the workflow", steps: ["Open CRM → Automation → Builder and create a workflow.", "Choose one trigger, such as customer created, customer updated, tag added, segment joined, booking confirmed, payment received, waiver activity, or supported email engagement.", "Add supported actions such as Send email, Add tag, Remove tag, Update contact, or Create internal note.", "Use If / else to branch on a built-in or custom customer field.", "Use Wait to resume the remaining steps later through the automation queue.", "Configure every selected node and save the draft."] },
      { id: "test", title: "Test before publishing", steps: ["Choose Test workflow.", "Use the selected test customer or the most recent eligible CRM contact.", "Review each dry-run step and correct skipped or failed configuration.", "Confirm the email template, merge fields, condition values, tags, and wait duration.", "Publish only after the test result matches the intended customer journey."], callout: { tone: "info", title: "A test has no side effects", text: "The test evaluates the workflow without changing the customer or sending the real email." } },
      { id: "enroll", title: "Enroll customers safely", paragraphs: ["You can enroll a single customer, the current selection, or a segment where that action is offered. Large segment enrollments run as queued jobs rather than keeping the browser open."], bullets: ["Refresh the segment count before enrollment.", "Confirm the workflow is published and contains at least one action.", "Review Enrollment History for targeted, processed, succeeded, failed, and last-error counts.", "Completed with errors means the job finished but at least one customer run failed or was rejected."] },
      { id: "supported", title: "Use only supported actions", paragraphs: ["Email, tag changes, allowed customer-field updates, internal notes, conditions, and durable waits are implemented by the current automation engine."], bullets: ["Send SMS is skipped while the platform remains in the email-only automation phase.", "Notify team and Create task are not implemented yet.", "A skipped step is recorded in the run; it should not be treated as a successful action."], callout: { tone: "warning", title: "Coming soon is not active", text: "Do not build a production workflow around an action marked parked, skipped, or coming soon." } },
      { id: "names-and-delete", title: "Names, drafts and deletion", bullets: ["Workflow names must be unique within the location.", "Use Save draft to keep an unfinished workflow; publish only when it is ready to accept supported events.", "You can remove all unused workflows; one placeholder workflow is not required.", "A published workflow must be paused before deletion.", "Active enrollment jobs and running or waiting actions also block deletion. Resolve them before retrying."] },
    ],
  },
  {
    slug: "configure-transactional-notifications",
    title: "Configure transactional notifications",
    description: "Connect system events to the right templates and verify customer-facing messages.",
    category: "crm-communications",
    minutes: 8,
    updated: "2026-10-30",
    keywords: ["transactional", "notification", "email", "template", "event", "binding", "failed inbox"],
    sections: [
      { id: "events", title: "Separate location messages from Movira Control messages", paragraphs: ["Location customer messages and Movira Control account/approval messages are separate. Location branding and dedicated senders should apply to the location’s communications; Control-owned templates and bindings remain platform administration settings."], bullets: ["A location’s transactional channel switch controls whether its customer transactional messages may be sent.", "Each event still needs an enabled binding and the correct transactional/shared template.", "Use the supported variables for that event and verify the destination links.", "Staff-created bookings and customer-facing online bookings do not necessarily have the same automatic-email behavior."] },
      { id: "configure", title: "Configure an event", steps: ["Open CRM → Settings → Notification Events.", "Find the product event and open its binding.", "Enable or disable delivery as required.", "Select the approved transactional template.", "Save the binding and reopen it to confirm the selection persisted."] },
      { id: "test", title: "Test the actual sender and rendered message", steps: ["Confirm the location transactional switch, event binding, template and sender/domain configuration.", "Preview the template with realistic sample data.", "Send the offered test to an address you control, or explicitly send a booking confirmation.", "Inspect the actual From address, location logo/colours, support contacts, links and attachments.", "Use Failed Inbox or Queue Monitor if the message does not arrive."] },
      { id: "not-sent", title: "When email is not sent", paragraphs: ["Check that the event is enabled, the binding has a valid template, the recipient has a valid email, the email provider and sending domain are ready, and the message is not failed or suppressed."], bullets: ["Skipped or recoverable items may be available in the Transactional queue monitor.", "Failed items show their last error in Failed Inbox.", "Record the event type, recipient, time, message ID, and exact error before retrying."], callout: { tone: "warning", title: "Access and delivery", text: "Transactional delivery follows the saved event and platform configuration; it does not depend on a user keeping the CRM screen open." } },
    ],
  },
  {
    slug: "manage-users-roles-and-permissions",
    title: "Manage users, roles, and permissions",
    description: "Give every team member the access they need without exposing unrelated modules or locations.",
    category: "admin-troubleshooting",
    minutes: 7,
    updated: "2026-09-28",
    featured: true,
    keywords: ["user", "role", "permission", "module", "access", "security"],
    sections: [
      { id: "access-model", title: "How access works", paragraphs: ["A user can open a feature only when the selected location owns the module and the assigned role grants the required action. Location assignment, module entitlement, and role permission work together."], bullets: ["Location assignment controls which locations appear.", "Module entitlement controls which product areas exist for that location.", "Role permission controls View, Create, Edit, Delete, and other supported actions inside those areas.", "The same action permission controls list buttons and direct routes; hiding a button alone is not authorization."] },
      { id: "protected-roles", title: "Protected roles and users", bullets: ["Super Admin has all platform permissions and its role assignment is read-only.", "The location Owner receives the permissions made available to that location and can manage local roles.", "Super Admin and Owner cannot be deleted from their protected scope.", "Protected Super Admin and Admin permission sets are visible as read-only rather than editable checkboxes.", "A location owner does not see the platform Super Admin role in local role management."] },
      { id: "create", title: "Create safe access", steps: ["Open Admin → Roles & Permissions and create or review a custom role.", "Grant only the required View, Create, Edit, Delete, approve, refund, or administrative actions.", "Save, reopen the role, and confirm the selected permissions remain checked.", "Open Admin → Users and create the user.", "Assign the correct location or locations and a permitted role.", "Ask the user to sign in and confirm the visible navigation and row actions."] },
      { id: "actions", title: "Understand listing actions", paragraphs: ["Create buttons and View, Edit, Delete, Activate, or Deactivate row actions appear only when the current user has the matching permission. Some records, such as owner-managed locations, may allow Edit while Delete remains intentionally unavailable."], callout: { tone: "info", title: "Permission updates should not sign you out", text: "After saving a role, the current session should refresh its effective permissions. An unexpected logout indicates an authorization or session-refresh problem, not a successful permissions update." } },
      { id: "missing-module", title: "A menu or action is missing", paragraphs: ["Check the active location, the location’s assigned modules, the user’s location assignment, the role permission, and whether the record is protected. Directly entering a hidden URL must not bypass these controls."], callout: { tone: "success", title: "Least privilege", text: "Start with the minimum access required and add permissions only when the workflow needs them." } },
    ],
  },
  {
    slug: "troubleshoot-common-issues",
    title: "Troubleshoot common issues",
    description: "A fast checklist for loading failures, missing data, access errors, and changes that do not save.",
    category: "admin-troubleshooting",
    minutes: 7,
    updated: "2026-10-30",
    featured: true,
    keywords: ["error", "loading", "failed", "retry", "validation", "403", "404", "troubleshoot"],
    sections: [
      { id: "first", title: "Start with these checks", steps: ["Confirm the correct location is selected.", "Clear page filters and search again.", "Refresh once and wait for the request to finish.", "Confirm your role and the location’s module access.", "Try the same action in a private browser window to rule out stale local state."] },
      { id: "errors", title: "Understand common errors", bullets: ["400 / validation: a required or incorrectly formatted field needs attention.", "401: the session expired; sign in again.", "403: the user, role, location, or module does not allow the action.", "404: the route or record does not exist in the selected scope.", "Request failed or timeout: the service, network, or upstream provider did not respond successfully."] },
      { id: "report", title: "Collect useful details", paragraphs: ["Include the page URL, active location, affected record number, exact action, exact error message, date and time, and a screenshot. Never include passwords, payment secret keys, full card data, or session tokens."], callout: { tone: "warning", title: "Protect sensitive data", text: "Movira support will never ask you to send a password or payment credential in a ticket." } },
      { id: "portal-price", title: "Basket prices are loading or unavailable", steps: ["Wait for the basket update to finish; skeleton price rows indicate that server pricing is still being calculated.", "If pricing fails, use Retry pricing in the basket or checkout.", "Check the selected date, time, quantities, add-ons and any promo, voucher or membership code.", "Do not pay using a guessed local total; checkout requires a valid server quote.", "If the problem persists, provide the location, portal URL, selected package, exact error and time to support."], callout: { tone: "info", title: "Account service error is not always a logout", text: "A temporary account/network failure should show a retry option. An expired or invalid login session requires signing in again." } },
    ],
  },
  {
    slug: "contacting-support",
    title: "Contact Movira support",
    description: "Send a complete support request so the team can diagnose the issue quickly and safely.",
    category: "admin-troubleshooting",
    minutes: 3,
    updated: "2026-08-07",
    keywords: ["contact", "support", "ticket", "help", "incident"],
    sections: [
      { id: "before", title: "Before contacting support", paragraphs: ["Check the relevant guide and the common troubleshooting checklist. If the issue affects payments, avoid repeated retries until you have confirmed transaction status."] },
      { id: "include", title: "What to include", bullets: ["Your name, location, and a safe contact method.", "The exact page URL and action you attempted.", "Booking, invoice, customer, terminal, or ticket reference.", "Exact error text and approximate time with timezone.", "Screenshot with sensitive data hidden.", "Whether all users or only one user are affected."] },
      { id: "priority", title: "Choose the right priority", bullets: ["Urgent: location-wide outage, safety impact, or confirmed inability to take payments.", "High: a major workflow is blocked with no reasonable workaround.", "Medium: degraded behavior with a workaround.", "Low: question, cosmetic issue, or improvement request."], callout: { tone: "info", title: "Security report", text: "For suspected unauthorized access or exposed credentials, stop using the credential, rotate it, and mark the ticket urgent." } },
    ],
  },
  {
    slug: "configure-and-publish-a-booking-portal",
    title: "Configure and publish an online booking portal",
    description: "Set up products, customer fields, package choices, availability labels, contact links and payments.",
    category: "bookings-calendar",
    minutes: 10,
    updated: "2026-10-30",
    keywords: ["booking portal", "online checkouts", "publish", "logo", "package selection", "after hours"],
    sections: [
      { id: "open", title: "Open the portal builder", steps: ["Select the location, then open Connected Apps → Online Checkouts.", "Create or edit the intended portal.", "Work through Basics, Products, Options and Review.", "Check the Public address before sharing the link."] },
      { id: "basics-products", title: "Basics and products", bullets: ["Use a clear portal name and public address.", "The portal reads its location branding rather than requiring a second independent logo and colour setup.", "Add the activities and store products customers should be able to buy.", "Arrange products into sections and select the supported presentation, such as grid, split or banner.", "An activity update refreshes that already-included product. Publishing is still required for portal configuration and membership changes."] },
      { id: "entry", title: "Choose the landing page and logo destination", bullets: ["Hosted home page provides a branded landing page before activity selection.", "Entry point chooses Home page, Activities page or Date first. Choose an entry consistent with whether the hosted home is enabled.", "Logo click destination can be Booking home, the location website or a custom HTTPS website.", "Without an external destination, the logo follows the normal booking-home behavior. The right-hand Home navigation still opens the booking home."] },
      { id: "customer-fields", title: "Customer information and package choices", bullets: ["The booking contact uses separate First name and Last name fields; First name is required and Last name can be left blank.", "Email is required. Configure supported additional fields as required, optional or hidden.", "Phone formatting follows the location country; include an international code when appropriate.", "Package selections can be Required or Optional. Optional choices can stay blank without changing the package price.", "Party-specific customer information is controlled by the relevant field configuration rather than typed into every booking."] },
      { id: "options", title: "Availability and booking rules", bullets: ["Cart hold duration controls the temporary reservation period once the payment-stage hold begins. It is different from basket retention.", "Minimum lead time and maximum advance booking limit which sessions can be sold.", "Fallback max customers applies only when the ticket variation has no Max Purchase; zero lets availability decide.", "Availability display chooses a status label or remaining capacity. It does not change the capacity rules.", "For after-hours sales, choose Call to Book or hide the portal. Configure the phone, message and separate HTTPS inquiry link as needed."] },
      { id: "payments-waivers", title: "Waivers and payment options", bullets: ["Agreement collection has an enable/disable control and the supported signing timing options. The location must have the required active waiver setup.", "Enable the supported card and gift-card payment methods intended for this portal. A visual switch does not replace gateway routing and credential checks.", "Use the pre-selection message for information customers need before adding items.", "Use an after-payment redirect only for the intended HTTPS thank-you destination; otherwise keep the built-in success page."] },
      { id: "publish", title: "Review and publish", steps: ["Save changes and continue to Review.", "Resolve validation errors at their associated fields.", "Preview the customer journey through date, time, package choices, extras, customer details and checkout.", "Publish, then open the public link to verify the saved configuration."] },
    ],
  },
  {
    slug: "book-online-and-edit-your-basket",
    title: "Book online and edit your basket",
    description: "Choose a date and time, customise a package, add multiple extras and understand the final total.",
    category: "bookings-calendar",
    minutes: 7,
    updated: "2026-10-30",
    keywords: ["basket", "cart", "edit package", "add-ons", "total", "timer", "checkout"],
    sections: [
      { id: "choose", title: "Choose the visit", steps: ["Open the location booking portal and select the activity.", "Choose the date and an available session time.", "Select tickets or a package and check the customer count.", "Complete required package choices; leave optional choices blank if you prefer.", "Choose any extras, then use Add to cart."] },
      { id: "extras", title: "Select more than one extra or flavour", paragraphs: ["Each add-on variation is a separate selection. For example, Cheese pizza × 2 and Pepperoni pizza × 1 can be added together."], bullets: ["Add, quantity and Remove apply to that specific variation.", "Continue is disabled while no extra is selected. Use Continue without extras to skip optional extras.", "Required extras are not skippable.", "The dedicated add-ons page lets you review extras before entering customer details."] },
      { id: "edit", title: "Edit an existing package", steps: ["Use Edit package on the basket line.", "The existing date, time, customer count and available saved choices are restored for editing.", "Make changes and use Update cart.", "Use Cancel edit if you do not want to apply the changes.", "Use Edit add-on or Choose add-ons to manage extras for the same package."] },
      { id: "price", title: "Read the basket and redeem benefits", paragraphs: ["The server calculates subtotal, applicable discounts, tax, fees and the final total. Shimmer placeholders indicate that pricing is loading, rather than a final zero or an empty amount."], bullets: ["Use Apply a code or membership for supported promo, voucher or membership benefits.", "Gift-card payment is entered in checkout.", "A fixed or percentage deposit may be due today when configured. Pay the remaining balance on the day of event.", "If pricing fails, use Retry pricing. A fresh quote is required before payment."] },
      { id: "reservation", title: "Reservation timer and checkout", paragraphs: ["The reservation timer begins when the selected capacity is held for review/payment. It remains associated with that reservation when you go back or edit."], bullets: ["Customer details and any enabled waiver requirements must be completed.", "If time expires, use Choose a new time in the reservation-ended dialog.", "Payment and availability are checked again before confirmation.", "A basket item or an available slot label is not proof of a paid, confirmed booking."] },
    ],
  },
  {
    slug: "use-your-booking-account",
    title: "Use your booking account",
    description: "Sign in, reset a password, update your profile and review memberships, passes and purchases.",
    category: "customers-products",
    minutes: 6,
    updated: "2026-10-30",
    keywords: ["account", "sign in", "first name", "last name", "DOB", "forgot password", "passes"],
    sections: [
      { id: "sign-in", title: "Sign in or create an account", steps: ["Open My account in the booking portal header.", "Sign in with your email and password, or choose Create account.", "For a new account, enter First name, optional Last name, email and the required password fields.", "You can also continue without an account where the booking flow offers that choice."] },
      { id: "reset", title: "Reset a forgotten password", steps: ["Choose Forgot password and enter the account email.", "Check the inbox and spam folder for the reset message.", "Open the reset link and enter the new password on the reset page.", "If the link is invalid or expired, request a new reset email."], callout: { tone: "warning", title: "Never share reset links", text: "A reset link is private account access information. Do not forward it to support or paste it into a ticket." } },
      { id: "profile", title: "Update profile details", bullets: ["First name and Last name are stored separately; the displayed full name is derived from them.", "Use the custom Date of birth picker to choose a year, month and day.", "Phone display follows the location country.", "Sign-in email is read-only in the profile. Changing account identity requires a separate verified process; contact the location for help.", "Save changes to update the details used to prefill future checkout and forms."] },
      { id: "purchases", title: "Memberships, passes and purchase history", bullets: ["Overview shows memberships/passes and recent purchases.", "Memberships & passes shows status, access dates and, where applicable, next billing and saved-card details.", "Manage membership only shows actions supported by that plan, such as pause, resume, cancellation or card update. Review the confirmation before proceeding.", "Purchases can be searched and filtered by payment state. Open a row for items, totals and available invoice or refund actions.", "A temporary service error offers retry; an invalid or expired login requires signing in again."] },
    ],
  },
  {
    slug: "configure-package-inclusions-and-deposits",
    title: "Configure package inclusions and deposits",
    description: "Set quantities, per-customer rules, choice groups and deposit amounts with practical examples.",
    category: "catalog-inventory",
    minutes: 8,
    updated: "2026-10-30",
    keywords: ["party bundle", "inclusions", "quantity", "rounding", "deposit", "pizza"],
    sections: [
      { id: "inclusions", title: "Fixed inclusions or customer choices", paragraphs: ["Add each included item to the package and select its fulfillment behavior. Fixed inclusions are added automatically. Customer chooses lets the customer allocate the included allowance between available options."], bullets: ["A choice group gives alternatives a clear customer-facing heading.", "Edit an existing inclusion instead of deleting and recreating it just to change the rule.", "Inclusions belong to the package price. Optional add-ons are separately priced extras."] },
      { id: "quantity", title: "Quantity, Per and rounding", bullets: ["Qty is the number of units each application of the rule delivers.", "Per booking applies once to the package booking: Qty 2 means two pizzas for that booking.", "Per customer multiplies by the package customer count: Qty 1 with eight customers means eight drinks.", "Per N customers creates one group for each N customers. Rounding chooses how incomplete groups are handled.", "For ten customers and one pizza per four customers, round up yields three pizzas and round down yields two."] },
      { id: "choice-policy", title: "Required and optional choices", paragraphs: ["In the booking portal Options step, choose whether package selections are Required or Optional."], bullets: ["Required means the customer must complete the configured allowance before continuing.", "Optional means the customer can select fewer items or leave choices blank; skipped choices are not automatically assigned.", "The package price stays the same when an optional included choice is skipped.", "The displayed allowance follows quantity, customer count and the Per rule; it is not always one choice."] },
      { id: "deposit", title: "Payment & Deposit", steps: ["Enable Deposit only when partial payment is intended.", "Select Fixed amount or Percentage before entering a value.", "For a fixed deposit, enter the currency amount due today. For percentage, enter the percentage of the booking total.", "Review the server-calculated amount due today and remaining balance in checkout."], callout: { tone: "info", title: "Deposit is not a discount", text: "A deposit changes when the customer pays, not the full booking price. The remaining balance is payable on the day of event." } },
    ],
  },
  {
    slug: "understand-booking-statuses-and-filters",
    title: "Understand booking statuses and filters",
    description: "Separate booking progress from payment, use date filters correctly and read staff and source filters.",
    category: "bookings-calendar",
    minutes: 6,
    updated: "2026-10-30",
    keywords: ["confirmed paid", "pending", "completed", "part-paid", "assigned staff", "booking source"],
    sections: [
      { id: "two-statuses", title: "Booking status and payment status are separate", bullets: ["Pending: the booking is awaiting the next confirmation step in its creation/payment flow. Check the booking and payment history before acting.", "Confirmed: the reservation is confirmed; it can still be unpaid, part-paid or paid.", "Completed: the booking is recorded as completed. This is a booking lifecycle state, not a payment status.", "Cancelled: the reservation is cancelled. This does not itself prove that a refund was issued.", "Payment filters are Unpaid, Part-paid and Paid. Part-paid does not belong in the booking-status filter."] },
      { id: "dates", title: "Find the right date and audience", bullets: ["Activity date is the visit date. Transaction/creation date refers to when the booking transaction was recorded.", "Use the date picker’s single date or date range and confirm which date is being filtered.", "Clear filters to review the full result set rather than assuming Today is always applied.", "Status and payment filters can be combined, such as Confirmed + Paid or Confirmed + Part-paid."] },
      { id: "source-staff", title: "Sources, booking types and assigned staff", bullets: ["Customer website means the booking came through online checkout.", "Created by staff means a team member created it in Admin.", "Imported bookings came from an uploaded source or earlier system.", "Regular booking and Private event depend on the saved booking type; a party package alone does not make a booking private.", "Assigned staff filters the host or other assigned booking staff. It does not filter by the user who created the booking."] },
      { id: "capacity", title: "Customer counts and area segments", paragraphs: ["The same customers may move between areas at different times. Read each area’s interval and count rather than adding those rows as if they were extra customers."], bullets: ["Open the booking’s item details for the resource segments.", "Imported history must not appear as a second chargeable package just because a repair created the operational booking item.", "When a historical area assignment is missing, resolve it from verified source data rather than guessing a room from a similar name."] },
    ],
  },
  {
    slug: "connect-external-waiver-providers",
    title: "Connect external waiver providers",
    description: "Configure inbound webhooks, outbound submissions and read-only lookup independently for each location.",
    category: "customers-products",
    minutes: 10,
    updated: "2026-10-30",
    keywords: ["external waiver", "webhook", "outbound", "provider lookup", "payload mapping", "HTTPS"],
    sections: [
      { id: "ownership", title: "Signing ownership and data connections", paragraphs: ["Choose who owns the customer signing journey first. Movira internal means the customer signs in Movira. External signing means the customer signs on the selected provider website. Data connections can be configured independently."], bullets: ["A location can keep signing inside Movira and send completed data to one or more external providers.", "Separate provider connections can have their own endpoint, authentication and mappings.", "One provider can handle inbound signing while another receives outbound data.", "A provider website is suitable only if it exposes the actual signing page, API or webhook capability needed for that connection. A home-page URL alone is not an integration."] },
      { id: "inbound", title: "Receive signed waivers: provider to Movira", steps: ["Open the location’s Waiver Setup → Provider section and add/select the provider connection.", "Enable Receive signed waivers when external signing is intended.", "Enter the provider name, optional dashboard URL and customer signing URL template.", "Use a complete HTTPS signing URL with the supported booking placeholder, such as {bookingId} or {bookingNumber}.", "Save the connection, then copy the generated inbound webhook URL and authentication instructions to the provider.", "Map the provider’s real event ID, event type, data object and identifier paths.", "Test with the provider’s actual sample JSON before processing a live event."], bullets: ["The dashboard URL is a staff shortcut. It is different from the customer signing URL.", "Inbound events need the configured authentication and identifiers to match the correct booking/customer.", "A sample using webhook_id, action and payload must map those exact paths; default eventId, type and data paths will not match it.", "A local localhost URL cannot receive events from the external provider. Use the deployed HTTPS API or an appropriately configured HTTPS test endpoint."] },
      { id: "outbound", title: "Send completed waiver data: Movira to provider", steps: ["Enable Send completed waivers on the intended provider connection.", "Enter the provider’s HTTPS API endpoint, supported HTTP method and authentication.", "Map Movira fields into the provider’s expected JSON structure.", "Map the success field and the returned external waiver ID path.", "Save the connection and sign a controlled test waiver.", "Check Recent provider activity and the provider record before declaring delivery successful."], bullets: ["For a Pixel Pulse-style contract, participant fields may be primary.firstName, primary.lastName, primary.dob, primary.email and primary.phone, with visit, checks, familyMembers and signatureDataUrl.", "Map to the provider’s supplied contract rather than asking them to rename every field to Movira’s format.", "HTTP 400 means the provider rejected the submitted data. Inspect its exact validation reason.", "Removing a phone or DOB mapping does not make a required provider field optional. Collect it in the signing flow when the receiving API requires it."] },
      { id: "lookup", title: "Allow provider lookup: provider reads Movira", paragraphs: ["Lookup access gives a provider an authenticated, read-only way to find the relevant waiver by customer email or phone. It is independent of outbound submission and inbound webhook delivery."], steps: ["Enable Allow provider lookup and save the connection.", "Copy the generated lookup URL and one-time key.", "Give the provider the displayed email/phone GET examples and x-movira-provider-key header instructions.", "Store the key securely. Rotating it invalidates the previous key."] },
      { id: "switch", title: "Change or remove a connection carefully", bullets: ["Read the confirmation when switching signing ownership or disabling a capability.", "Changing one connection must not imply that all other provider connections use the same endpoint or payload.", "Removing a provider stops its webhook URL, lookup access and outbound credentials from working.", "Review Recent provider activity for Sent/Received direction, event, status, time and the last provider error."] },
    ],
  },
  {
    slug: "configure-and-assign-wristbands",
    title: "Configure and assign wristbands",
    description: "Choose no wristband, manual paper bands, barcode or RFID and understand external provider updates.",
    category: "getting-started",
    minutes: 7,
    updated: "2026-10-30",
    keywords: ["wristband", "paper", "barcode", "RFID", "NFC", "rotation", "external provider"],
    sections: [
      { id: "mode", title: "Choose the location’s operating mode", bullets: ["None: no wristband assignment is required. Staff can still use tickets, booking QR codes or the customer list.", "Paper: staff physically issue disposable colour bands. The system can show the colour rule; it does not automatically attach a physical band.", "QR / Barcode: use Movira-generated scannable identifiers and the configured code format.", "RFID / NFC: scan and bind an electronic tag using the supported reader/bridge setup.", "External provider: use the configured external access-control connection where offered."] },
      { id: "rules", title: "Set colours and product rules", steps: ["Open the location’s Wristbands settings.", "Choose the mode before configuring mode-specific fields.", "For paper colour operations, set the rotation palette, order and daily rotation rule.", "Add product overrides or exclusions only where needed.", "Review the schedule preview for the intended date, then save."] },
      { id: "assignment", title: "Assignment versus payment and waiver", paragraphs: ["A wristband assignment identifies access for the relevant customer or booking participant. It is separate from a payment transaction and from a signed waiver."], bullets: ["Staff must issue the physical paper band or perform the actual electronic binding step.", "Do not treat a colour preview as proof that a band was issued.", "Confirm that a tag is available before reusing it and follow the configured reuse rules.", "A signed waiver may be required for admission, but signing does not itself prove a wristband was assigned."] },
      { id: "external", title: "External providers and switching modes", paragraphs: ["An external provider can send configured assignment/release events into Movira. Use that location connection’s own endpoint, authentication and field mapping."], bullets: ["An internal paper-band process does not require an external webhook just to show a colour.", "Review the strict confirmation before switching a live mode or provider.", "Check existing assignments and connected hardware before making an operational change.", "Use the saved provider instructions rather than assuming a waiver webhook can also process every wristband event."] },
    ],
  },
  {
    slug: "import-and-activate-location-data",
    title: "Import and activate location data",
    description: "Prepare related files, map source IDs, review historical records and safely activate future booking capacity.",
    category: "admin-troubleshooting",
    minutes: 10,
    updated: "2026-10-30",
    keywords: ["import", "CSV", "booking migration", "source ID", "zones", "capacity", "repair"],
    sections: [
      { id: "prepare", title: "Prepare the selected datasets", paragraphs: ["Open the location’s Data Imports screen and use its templates and structure guide. Select the datasets you are migrating and preserve stable source identifiers across their files."], bullets: ["Customers: use a stable sourceCustomerId and the customer’s actual contact data. Leave unknown details blank.", "Products/catalog: supply stable activity, variation and resource source keys, clear names, product type and duration.", "Bookings: use the required source booking/customer/product references, original status and financial values.", "Waivers: preserve the actual signed and expiry dates and only verified signature/guardian information.", "Source IDs identify the old system’s records; they are not destination Movira database IDs."] },
      { id: "bookings", title: "Prepare booking visits and area segments", bullets: ["Use one row per source booking visit as directed by the template. Keep booking numbers as text, including leading zeros.", "Future booking activation requires the visit date, start/end time, positive PAX and source financial totals/balance.", "Match activityId/variationId and resourceId to the same source catalog keys used in the product file.", "Preserve separate area/time segments when the customers move from one room to another.", "Do not duplicate the same package, customers or charge just to represent a second resource segment."] },
      { id: "map", title: "Map to live activities and areas", steps: ["Upload the files for the selected datasets.", "Map fields and relationship keys using the screen’s required-field guidance.", "Review unresolved product, variation, customer and area matches.", "Map each operational booking to the correct live activity and required areas.", "Review readiness errors and capacity conflicts before allowing future booking activation."] },
      { id: "history-live", title: "Historical records and future capacity differ", paragraphs: ["Importing a catalog does not silently create a complete live schedule. Historical booking records and future operational capacity need different checks."], bullets: ["Past visits retain their original source date/time and financial history without consuming present capacity.", "Future/current visits need valid operational mappings and capacity checks for their actual date/time and areas.", "Old session identifiers alone are not enough to reconstruct an imported visit.", "A completed file upload does not prove every future booking has activated its required capacity."] },
      { id: "validate", title: "Verify the result before handoff", steps: ["Review the import audit history and row-level errors.", "Check a historical and a future booking in All Bookings and on its detail page.", "Compare customer count, visit interval, room segments and source totals with the original export.", "Check overlapping public availability and the calendar for the future booking.", "Resolve missing historical information from verified source data; do not invent an area, signature or payment."], callout: { tone: "warning", title: "Do not repair by reimporting blindly", text: "Check the existing import/audit result before uploading again. Repeated imports must not create duplicate bookings, payments or capacity allocations." } },
    ],
  },
  {
    slug: "configure-location-email-identity",
    title: "Configure location email identity and branding",
    description: "Keep location support contacts, white-label presentation, sender domains and Movira Control emails separate.",
    category: "crm-communications",
    minutes: 7,
    updated: "2026-10-30",
    keywords: ["white label", "brand colour", "support email", "transactional", "marketing", "control email"],
    sections: [
      { id: "identity", title: "Branding and support contacts", paragraphs: ["Use the location’s Branding and contact settings for its customer-facing identity. Support email, phone and address are normal location details, not a reason to direct that location’s customers to Movira support."], bullets: ["Use the saved logo and brand colours consistently in location communications.", "White-label availability depends on the enabled location entitlement.", "Do not edit every email template merely to repeat the location’s current brand colour.", "Verify the actual rendered message, because template content and sender configuration are different settings."] },
      { id: "controls", title: "Enable only the intended customer channels", steps: ["Open the location edit page.", "Review the separate Transactional mail and Marketing mail controls.", "Enable the channels the location is ready to use and save.", "Configure the matching event/template and sender/domain before testing delivery."], bullets: ["A channel checkbox is a delivery permission, not a verified sender.", "Staff/admin actions should use explicit customer-send actions where the flow requires them.", "Keep Control-owned account and location-approval emails in the Movira Control scope."] },
      { id: "sender", title: "Choose the correct sending identity", paragraphs: ["In CRM Email Settings, set the domain use case to Transactional, Marketing or Both, verify it and choose the appropriate route/default. A dedicated domain is not automatically usable for every type of email merely because DNS is verified."], bullets: ["Use transaction-related routes for confirmations, payments and similar customer messages.", "Use marketing routes for campaigns and bulk promotional messages.", "Test the relevant email type and inspect the actual sender address as well as colours and support contacts.", "When “No active verified marketing sender” appears, check location scope, active status and marketing/both eligibility before resending."] },
      { id: "control", title: "Movira Control remains separate", paragraphs: ["Movira Control templates, platform events and their bindings are super-admin settings. Location white-label settings must not turn platform-owned Control messages into that location’s customer templates."] },
    ],
  },
];

articles.push(...workforceArticles);

export function getCategory(slug: string) {
  return categories.find((category) => category.slug === slug);
}

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}

export function getArticlesByCategory(category: string) {
  return articles.filter((article) => article.category === category);
}

export function getRelatedArticles(article: Article, limit = 3) {
  if (article.category === "workforce") {
    const group = workforceGroup(article.slug);
    const audience = workforceAudience(article.slug);
    const score = (item: Article) =>
      (workforceGroup(item.slug)?.id === group?.id ? 5 : 0) +
      (workforceAudience(item.slug).some(value => audience.includes(value)) ? 2 : 0) +
      item.keywords.filter(keyword => article.keywords.includes(keyword)).length;
    return articles.filter(item => item.category === "workforce" && item.slug !== article.slug &&
      (audience.includes("manager") || workforceAudience(item.slug).includes("employee")))
      .sort((a,b) => score(b) - score(a)).slice(0,limit);
  }
  return articles.filter((item) => item.category === article.category && item.slug !== article.slug).slice(0, limit);
}
