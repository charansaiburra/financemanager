from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import List
from datetime import datetime, timedelta

import models, schemas
from database import SessionLocal, engine
from fastapi.middleware.cors import CORSMiddleware

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Personal Finance App API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=False, # Must be False if origins is '*'
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.post("/api/transactions/", response_model=schemas.Transaction)
def create_transaction(transaction: schemas.TransactionCreate, db: Session = Depends(get_db)):
    if transaction.type not in ["credit", "debit"]:
        raise HTTPException(status_code=400, detail="Transaction type must be 'credit' or 'debit'")
    
    db_transaction = models.Transaction(**transaction.model_dump())
    db.add(db_transaction)
    db.commit()
    db.refresh(db_transaction)
    return db_transaction

@app.get("/api/transactions/", response_model=List[schemas.Transaction])
def read_transactions(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    transactions = db.query(models.Transaction).order_by(models.Transaction.date.desc()).offset(skip).limit(limit).all()
    return transactions

@app.get("/api/reports/weekly/", response_model=schemas.WeeklyReport)
def get_weekly_report(db: Session = Depends(get_db)):
    # Calculate for the last 7 days
    seven_days_ago = datetime.utcnow() - timedelta(days=7)
    
    transactions = db.query(models.Transaction).filter(models.Transaction.date >= seven_days_ago).all()
    
    total_credits = sum(t.amount for t in transactions if t.type == "credit")
    total_debits = sum(t.amount for t in transactions if t.type == "debit")
    balance = total_credits - total_debits
    
    return schemas.WeeklyReport(
        total_credits=total_credits,
        total_debits=total_debits,
        balance=balance
    )

@app.get("/api/reports/monthly/", response_model=schemas.MonthlyReport)
def get_monthly_report(db: Session = Depends(get_db)):
    transactions = db.query(models.Transaction).all()
    
    monthly_data = {}
    
    for t in transactions:
        month_key = t.date.strftime("%Y-%m") # Example: 2026-03
        
        if month_key not in monthly_data:
            monthly_data[month_key] = {"credits": 0.0, "debits": 0.0}
            
        if t.type == "credit":
            monthly_data[month_key]["credits"] += t.amount
        else:
            monthly_data[month_key]["debits"] += t.amount
            
    # Format for chart (sort by month)
    sorted_months = sorted(monthly_data.keys())
    result = []
    
    for month in sorted_months:
        credits = monthly_data[month]["credits"]
        debits = monthly_data[month]["debits"]
        result.append(
            schemas.MonthlyDataPoint(
                month=month,
                credits=credits,
                debits=debits,
                balance=credits - debits
            )
        )
        
    return schemas.MonthlyReport(data=result)

