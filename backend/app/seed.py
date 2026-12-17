from sqlalchemy.orm import Session
from app import models

def seed_initial_data(db: Session):
    if db.query(models.MedicineBatch).count() == 0:
        for row in [{'batch_no': 'BCH-9901', 'medicine_name': 'Augmentin 625 Duo (10s)', 'expiry_date': '2027-08-30', 'stock_qty': 420, 'mrp': 223, 'status': 'Active'}, {'batch_no': 'BCH-8812', 'medicine_name': 'Dolo 650mg Strip (15s)', 'expiry_date': '2027-01-12', 'stock_qty': 180, 'mrp': 34, 'status': 'Expiring Soon'}, {'batch_no': 'BCH-7710', 'medicine_name': 'Insulin Glargine Pen', 'expiry_date': '2027-05-01', 'stock_qty': 18, 'mrp': 680, 'status': 'Critical'}]:
            db.add(models.MedicineBatch(**row))
    if db.query(models.LabSample).count() == 0:
        for row in [{'barcode': 'SMP-26011', 'patient_name': 'Harshvardhan Kulkarni', 'test_panel': 'Lipid Profile', 'collection_date': '2026-12-17', 'status': 'Completed'}, {'barcode': 'SMP-26012', 'patient_name': 'Geeta Sharma', 'test_panel': 'Thyroid T3/T4/TSH', 'collection_date': '2026-12-17', 'status': 'In Progress'}]:
            db.add(models.LabSample(**row))
    if db.query(models.PosInvoice).count() == 0:
        for row in [{'bill_no': 'POS-4091', 'customer': 'Harshvardhan Kulkarni', 'doctor_ref': 'Dr. A. Mehta', 'total_amount': 1480, 'status': 'Paid'}, {'bill_no': 'POS-4092', 'customer': 'Geeta Sharma', 'doctor_ref': 'Dr. N. Kapoor', 'total_amount': 920, 'status': 'Paid'}]:
            db.add(models.PosInvoice(**row))
    if db.query(models.PurchaseOrder).count() == 0:
        for row in [{'po_no': 'PO-MED-301', 'stockist': 'Cipla Regional Distributors', 'items_count': 32, 'po_value': 245000, 'status': 'Approved'}, {'po_no': 'PO-MED-302', 'stockist': 'Sun Pharma Wholesale Hub', 'items_count': 19, 'po_value': 138000, 'status': 'Pending'}]:
            db.add(models.PurchaseOrder(**row))
    db.commit()
