from pydantic import BaseModel
from datetime import datetime
from typing import List

class TransactionBase(BaseModel):
    type: str
    amount: float
    description: str

class TransactionCreate(TransactionBase):
    pass

class Transaction(TransactionBase):
    id: int
    date: datetime

    class Config:
        from_attributes = True

class WeeklyReport(BaseModel):
    total_credits: float
    total_debits: float
    balance: float

class MonthlyDataPoint(BaseModel):
    month: str
    credits: float
    debits: float
    balance: float

class MonthlyReport(BaseModel):
    data: List[MonthlyDataPoint]
