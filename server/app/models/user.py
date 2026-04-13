from beanie import Document
from pydantic import EmailStr
from typing import Literal

class User(Document):
    fullName: str | None = None
    email: EmailStr
    password: str
<<<<<<< HEAD
    role: Literal["farmer", "admin", "user"] = "farmer"

=======
    profile_url: str | None = None
    role: Literal["farmer", "admin"] = "farmer"  # default value
    otp: str | None = None  # For storing OTP for password reset
>>>>>>> a4eae5b (feat: Add crop recomdendation model and weather forcasting)
    class Settings:
        name = "users"     # MongoDB collection name
