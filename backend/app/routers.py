from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app import models, schemas

router = APIRouter(prefix='/api', tags=['ERP Modules'])

@router.get('/inventory', response_model=List[schemas.MedicineBatchOut])
def list_inventory(db: Session = Depends(get_db)):
    return db.query(models.MedicineBatch).order_by(models.MedicineBatch.id.desc()).all()

@router.post('/inventory', response_model=schemas.MedicineBatchOut, status_code=201)
def create_inventory(payload: schemas.MedicineBatchCreate, db: Session = Depends(get_db)):
    item = models.MedicineBatch(**payload.model_dump())
    db.add(item)
    db.commit()
    db.refresh(item)
    return item

@router.delete('/inventory/{item_id}', status_code=204)
def delete_inventory(item_id: int, db: Session = Depends(get_db)):
    item = db.query(models.MedicineBatch).filter(models.MedicineBatch.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail='Medicine Batch not found')
    db.delete(item)
    db.commit()
    return None

@router.get('/samples', response_model=List[schemas.LabSampleOut])
def list_samples(db: Session = Depends(get_db)):
    return db.query(models.LabSample).order_by(models.LabSample.id.desc()).all()

@router.post('/samples', response_model=schemas.LabSampleOut, status_code=201)
def create_samples(payload: schemas.LabSampleCreate, db: Session = Depends(get_db)):
    item = models.LabSample(**payload.model_dump())
    db.add(item)
    db.commit()
    db.refresh(item)
    return item

@router.delete('/samples/{item_id}', status_code=204)
def delete_samples(item_id: int, db: Session = Depends(get_db)):
    item = db.query(models.LabSample).filter(models.LabSample.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail='Lab Sample not found')
    db.delete(item)
    db.commit()
    return None

@router.get('/pos_bills', response_model=List[schemas.PosInvoiceOut])
def list_pos_bills(db: Session = Depends(get_db)):
    return db.query(models.PosInvoice).order_by(models.PosInvoice.id.desc()).all()

@router.post('/pos_bills', response_model=schemas.PosInvoiceOut, status_code=201)
def create_pos_bills(payload: schemas.PosInvoiceCreate, db: Session = Depends(get_db)):
    item = models.PosInvoice(**payload.model_dump())
    db.add(item)
    db.commit()
    db.refresh(item)
    return item

@router.delete('/pos_bills/{item_id}', status_code=204)
def delete_pos_bills(item_id: int, db: Session = Depends(get_db)):
    item = db.query(models.PosInvoice).filter(models.PosInvoice.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail='POS Invoice not found')
    db.delete(item)
    db.commit()
    return None

@router.get('/suppliers', response_model=List[schemas.PurchaseOrderOut])
def list_suppliers(db: Session = Depends(get_db)):
    return db.query(models.PurchaseOrder).order_by(models.PurchaseOrder.id.desc()).all()

@router.post('/suppliers', response_model=schemas.PurchaseOrderOut, status_code=201)
def create_suppliers(payload: schemas.PurchaseOrderCreate, db: Session = Depends(get_db)):
    item = models.PurchaseOrder(**payload.model_dump())
    db.add(item)
    db.commit()
    db.refresh(item)
    return item

@router.delete('/suppliers/{item_id}', status_code=204)
def delete_suppliers(item_id: int, db: Session = Depends(get_db)):
    item = db.query(models.PurchaseOrder).filter(models.PurchaseOrder.id == item_id).first()
    if not item:
        raise HTTPException(status_code=404, detail='Purchase Order not found')
    db.delete(item)
    db.commit()
    return None

