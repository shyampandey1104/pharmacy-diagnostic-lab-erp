"""Whitelisted Frappe API endpoints for PharmaLab Retail Pharmacy & Diagnostic Lab ERP."""
try:
    import frappe
except ImportError:
    frappe = None


def _whitelist(fn):
    return frappe.whitelist()(fn) if frappe else fn


@_whitelist
def get_erp_dashboard():
    """Return high-level KPI metrics for React frontend integration."""
    if not frappe:
        return {"status": "standalone", "app": "pharmalab_erp"}
    return {
        "app": "pharmalab_erp",
        "doctypes": ['Medicine Batch', 'Lab Sample', 'POS Invoice', 'Purchase Order'],
    }


def sync_daily_summary():
    """Scheduled daily job for automated notifications and ledger sync."""
    if frappe:
        frappe.logger().info("Running daily summary sync for pharmalab_erp")
