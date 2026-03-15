from sqlalchemy import Column, Integer, String, Float, DateTime
from datetime import datetime
from database import Base

class Transaction(Base):
    __tablename__ = "transactions"

    id = Column(Integer, primary_key=True, index=True)
    type = Column(String, index=True)  # 'credit' or 'debit'
    amount = Column(Float, nullable=False)
    description = Column(String, index=True)
    date = Column(DateTime, default=datetime.utcnow)
