from datetime import datetime, timedelta
from jose import jwt
from passlib.context import CryptContext

SECRET_KEY = "MY_SECRET_KEY_123"
ALGORITHM = "HS256"

pwd_context = CryptContext(schemes=["argon2"], deprecated="auto")

def hash_pass(password: str):
    return pwd_context.hash(password)

def verify_pass(password: str, hashed: str):
    return pwd_context.verify(password, hashed)

