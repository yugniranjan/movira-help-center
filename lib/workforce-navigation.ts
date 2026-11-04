export type WorkforceAudience = "manager" | "employee";

export const workforceGroups = [
  { id: "start", title: "Start here & access", description: "Choose the right application, prepare your team and understand permissions.", slugs: ["set-up-staff-workspace", "staff-roles-and-reporting-managers", "set-up-employee-portal", "troubleshoot-staff-access-and-requests"] },
  { id: "team", title: "Team members & documents", description: "Create profiles, assign jobs and keep returning workers’ history.", slugs: ["add-regular-staff-and-positions", "configure-employee-numbering", "manage-temporary-staff-and-work-history", "employee-find-team-documents"] },
  { id: "schedule", title: "Schedules & booking assignments", description: "Plan coverage, publish shifts and manage changes.", slugs: ["build-and-publish-a-staff-schedule", "assign-staff-to-bookings", "employee-view-and-confirm-shifts", "claim-open-shifts-and-transfer-shifts", "request-and-approve-availability-and-leave"] },
  { id: "attendance", title: "Attendance & timesheets", description: "Record work, resolve missing time and review weekly records.", slugs: ["time-clock-leave-and-approvals", "record-attendance-and-breaks", "correct-attendance-and-missing-breaks", "employee-review-recorded-timesheets", "review-and-approve-staff-timesheets", "staff-documents-and-reports"] },
  { id: "settings", title: "Staff settings & hour calculations", description: "Configure your location’s rules and understand their effect on recorded hours.", slugs: ["staff-settings-reference", "configure-staff-attendance-rules", "configure-paid-unpaid-breaks", "configure-overtime-and-double-time", "configure-holidays-and-staff-pay-rates", "set-up-staff-check-in-verification"] },
];

const employeeOnly = new Set(["set-up-employee-portal", "employee-view-and-confirm-shifts", "employee-review-recorded-timesheets", "employee-find-team-documents"]);
const shared = new Set(["record-attendance-and-breaks", "correct-attendance-and-missing-breaks", "request-and-approve-availability-and-leave", "claim-open-shifts-and-transfer-shifts", "troubleshoot-staff-access-and-requests"]);
export function workforceAudience(slug: string): WorkforceAudience[] {
  return employeeOnly.has(slug) ? ["employee"] : shared.has(slug) ? ["manager", "employee"] : ["manager"];
}
export function workforceGroup(slug: string) {
  return workforceGroups.find(group => group.slugs.includes(slug));
}
