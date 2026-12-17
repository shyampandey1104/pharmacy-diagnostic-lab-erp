from typing import Optional
from pydantic import BaseModel, ConfigDict

class MedicineBatchBase(BaseModel):
    batch_no: str
    medicine_name: str
    expiry_date: str
    stock_qty: float
    mrp: float
    status: str

class MedicineBatchCreate(MedicineBatchBase):
    pass

class MedicineBatchOut(MedicineBatchBase):
    id: int
    model_config = ConfigDict(from_attributes=True)

class LabSampleBase(BaseModel):
    barcode: str
    patient_name: str
    test_panel: str
    collection_date: str
    status: str

class LabSampleCreate(LabSampleBase):
    pass

class LabSampleOut(LabSampleBase):
    id: int
    model_config = ConfigDict(from_attributes=True)

class PosInvoiceBase(BaseModel):
    bill_no: str
    customer: str
    doctor_ref: str
    total_amount: float
    status: str

class PosInvoiceCreate(PosInvoiceBase):
    pass

class PosInvoiceOut(PosInvoiceBase):
    id: int
    model_config = ConfigDict(from_attributes=True)

class PurchaseOrderBase(BaseModel):
    po_no: str
    stockist: str
    items_count: float
    po_value: float
    status: str

class PurchaseOrderCreate(PurchaseOrderBase):
    pass

class PurchaseOrderOut(PurchaseOrderBase):
    id: int
    model_config = ConfigDict(from_attributes=True)

