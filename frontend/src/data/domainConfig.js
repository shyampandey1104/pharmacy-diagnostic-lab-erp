    export const APP_META = {
  "title": "PharmaLab Retail Pharmacy & Diagnostic Lab ERP",
  "subtitle": "Full-Stack Pharmacy & Pathology ERP \u2014 Batch Expiry Alerts, GST POS, Sample Tracking & Lab Reports",
  "brand": "PharmaLab",
  "accent": "emerald",
  "accentHex": "#059669",
  "stack": "React 18 \u2022 FastAPI \u2022 Frappe Module"
};

    export const KPI_CARDS = [
  {
    "label": "Daily POS Sales",
    "value": "\u20b91.84L",
    "delta": "+10.6%"
  },
  {
    "label": "Expiring Batches (<30d)",
    "value": "14",
    "delta": "Alert"
  },
  {
    "label": "Lab Samples Today",
    "value": "126",
    "delta": "+18%"
  },
  {
    "label": "Reports Dispatched",
    "value": "114",
    "delta": "90.5%"
  }
];

    export const REVENUE_SERIES = [
  {
    "month": "Jul",
    "value": 36
  },
  {
    "month": "Aug",
    "value": 39
  },
  {
    "month": "Sep",
    "value": 42
  },
  {
    "month": "Oct",
    "value": 45
  },
  {
    "month": "Nov",
    "value": 49
  },
  {
    "month": "Dec",
    "value": 54
  }
];

    export const MODULES = [
  {
    "key": "inventory",
    "label": "Medicine Batches & Expiry",
    "singular": "Medicine Batch",
    "endpoint": "/api/inventory",
    "fields": [
      {
        "name": "batch_no",
        "label": "Batch #",
        "type": "text",
        "primary": true
      },
      {
        "name": "medicine_name",
        "label": "Medicine / Salt",
        "type": "text",
        "primary": true
      },
      {
        "name": "expiry_date",
        "label": "Expiry Date",
        "type": "date"
      },
      {
        "name": "stock_qty",
        "label": "Stock Units",
        "type": "number"
      },
      {
        "name": "mrp",
        "label": "MRP (INR)",
        "type": "number"
      },
      {
        "name": "status",
        "label": "Status",
        "type": "select",
        "options": [
          "Active",
          "Expiring Soon",
          "Critical"
        ],
        "default": "Active"
      }
    ],
    "seed": [
      {
        "id": 1,
        "batch_no": "BCH-9901",
        "medicine_name": "Augmentin 625 Duo (10s)",
        "expiry_date": "2027-08-30",
        "stock_qty": 420,
        "mrp": 223,
        "status": "Active"
      },
      {
        "id": 2,
        "batch_no": "BCH-8812",
        "medicine_name": "Dolo 650mg Strip (15s)",
        "expiry_date": "2027-01-12",
        "stock_qty": 180,
        "mrp": 34,
        "status": "Expiring Soon"
      },
      {
        "id": 3,
        "batch_no": "BCH-7710",
        "medicine_name": "Insulin Glargine Pen",
        "expiry_date": "2027-05-01",
        "stock_qty": 18,
        "mrp": 680,
        "status": "Critical"
      }
    ]
  },
  {
    "key": "samples",
    "label": "Lab Sample Tracking",
    "singular": "Lab Sample",
    "endpoint": "/api/samples",
    "fields": [
      {
        "name": "barcode",
        "label": "Sample Barcode",
        "type": "text",
        "primary": true
      },
      {
        "name": "patient_name",
        "label": "Patient",
        "type": "text",
        "primary": true
      },
      {
        "name": "test_panel",
        "label": "Test Panel",
        "type": "select",
        "options": [
          "CBC + ESR",
          "Lipid Profile",
          "HbA1c",
          "Thyroid T3/T4/TSH",
          "Liver Function"
        ],
        "default": "CBC + ESR"
      },
      {
        "name": "collection_date",
        "label": "Date",
        "type": "date"
      },
      {
        "name": "status",
        "label": "Status",
        "type": "select",
        "options": [
          "In Progress",
          "Completed",
          "Pending"
        ],
        "default": "In Progress"
      }
    ],
    "seed": [
      {
        "id": 1,
        "barcode": "SMP-26011",
        "patient_name": "Harshvardhan Kulkarni",
        "test_panel": "Lipid Profile",
        "collection_date": "2026-12-17",
        "status": "Completed"
      },
      {
        "id": 2,
        "barcode": "SMP-26012",
        "patient_name": "Geeta Sharma",
        "test_panel": "Thyroid T3/T4/TSH",
        "collection_date": "2026-12-17",
        "status": "In Progress"
      }
    ]
  },
  {
    "key": "pos_bills",
    "label": "Pharmacy POS Bills",
    "singular": "POS Invoice",
    "endpoint": "/api/pos_bills",
    "fields": [
      {
        "name": "bill_no",
        "label": "Bill #",
        "type": "text",
        "primary": true
      },
      {
        "name": "customer",
        "label": "Patient / Customer",
        "type": "text",
        "primary": true
      },
      {
        "name": "doctor_ref",
        "label": "Prescribing Dr.",
        "type": "text"
      },
      {
        "name": "total_amount",
        "label": "Total (INR)",
        "type": "number"
      },
      {
        "name": "status",
        "label": "Status",
        "type": "select",
        "options": [
          "Paid",
          "Pending"
        ],
        "default": "Paid"
      }
    ],
    "seed": [
      {
        "id": 1,
        "bill_no": "POS-4091",
        "customer": "Harshvardhan Kulkarni",
        "doctor_ref": "Dr. A. Mehta",
        "total_amount": 1480,
        "status": "Paid"
      },
      {
        "id": 2,
        "bill_no": "POS-4092",
        "customer": "Geeta Sharma",
        "doctor_ref": "Dr. N. Kapoor",
        "total_amount": 920,
        "status": "Paid"
      }
    ]
  },
  {
    "key": "suppliers",
    "label": "Stockist Purchases",
    "singular": "Purchase Order",
    "endpoint": "/api/suppliers",
    "fields": [
      {
        "name": "po_no",
        "label": "PO #",
        "type": "text",
        "primary": true
      },
      {
        "name": "stockist",
        "label": "Pharma Stockist",
        "type": "text",
        "primary": true
      },
      {
        "name": "items_count",
        "label": "SKU Lines",
        "type": "number"
      },
      {
        "name": "po_value",
        "label": "Value (INR)",
        "type": "number"
      },
      {
        "name": "status",
        "label": "Status",
        "type": "select",
        "options": [
          "Approved",
          "Pending",
          "Completed"
        ],
        "default": "Approved"
      }
    ],
    "seed": [
      {
        "id": 1,
        "po_no": "PO-MED-301",
        "stockist": "Cipla Regional Distributors",
        "items_count": 32,
        "po_value": 245000,
        "status": "Approved"
      },
      {
        "id": 2,
        "po_no": "PO-MED-302",
        "stockist": "Sun Pharma Wholesale Hub",
        "items_count": 19,
        "po_value": 138000,
        "status": "Pending"
      }
    ]
  }
];
