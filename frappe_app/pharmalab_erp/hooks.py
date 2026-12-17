app_name = "pharmalab_erp"
app_title = "PharmaLab Retail Pharmacy & Diagnostic Lab ERP"
app_publisher = "Shyamkumar Pandey"
app_description = "Full-Stack Pharmacy & Pathology ERP — Batch Expiry Alerts, GST POS, Sample Tracking & Lab Reports"
app_email = "shyam@samwadini.in"
app_license = "MIT"

required_apps = ["frappe"]

scheduler_events = {
    "daily": [
        "pharmalab_erp.api.sync_daily_summary"
    ]
}
