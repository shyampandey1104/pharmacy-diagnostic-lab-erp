from datetime import datetime
from sqlalchemy import Column, DateTime, Float, Integer, String
from app.database import Base

class MedicineBatch(Base):
    __tablename__ = "inventory"
    id = Column(Integer, primary_key=True, index=True)
    batch_no = Column(String(255), nullable=False)
    medicine_name = Column(String(255), nullable=False)
    expiry_date = Column(String(255), nullable=False)
    stock_qty = Column(Float, nullable=False)
    mrp = Column(Float, nullable=False)
    status = Column(String(255), nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

class LabSample(Base):
    __tablename__ = "samples"
    id = Column(Integer, primary_key=True, index=True)
    barcode = Column(String(255), nullable=False)
    patient_name = Column(String(255), nullable=False)
    test_panel = Column(String(255), nullable=False)
    collection_date = Column(String(255), nullable=False)
    status = Column(String(255), nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

class PosInvoice(Base):
    __tablename__ = "pos_bills"
    id = Column(Integer, primary_key=True, index=True)
    bill_no = Column(String(255), nullable=False)
    customer = Column(String(255), nullable=False)
    doctor_ref = Column(String(255), nullable=False)
    total_amount = Column(Float, nullable=False)
    status = Column(String(255), nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

class PurchaseOrder(Base):
    __tablename__ = "suppliers"
    id = Column(Integer, primary_key=True, index=True)
    po_no = Column(String(255), nullable=False)
    stockist = Column(String(255), nullable=False)
    items_count = Column(Float, nullable=False)
    po_value = Column(Float, nullable=False)
    status = Column(String(255), nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)

