from fastapi import APIRouter, HTTPException, UploadFile, File,Depends,Body

from app.models.user import User
from app.core.auth import get_current_user
from app.core.security import hash_pass, verify_pass
from app.schemas.user_schema import UserRegister, UserLogin
from app.core.token import create_access_token, create_refresh_token
import random
router = APIRouter(prefix="/api/auth")


# -------------------
# REGISTER
# -------------------
@router.post("/register")
async def register(data: UserRegister):

    # Check if email already exists
    user_exist = await User.find_one(User.email == data.email)
    if user_exist:
        raise HTTPException(
    
            status_code=409,
            detail={
                "success": False,
                "message": "Email already exists",
                "status_code": 409
            }
        )

    # Create new user
    user = User(
        fullName=data.fullName,
        email=data.email,
        password=hash_pass(data.password),
        role=data.role,
     
    )

    await user.insert()

    return {
        "success": True,
        "message": "User registered successfully",
        "data": {
            "user_id": str(user.id),
            "email": user.email,
        }
    }


# -------------------
# LOGIN
# -------------------
@router.post("/login")
async def login(data: UserLogin):

    # Check if user exists
    user = await User.find_one(User.email == data.email)
    if not user:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

       

    # Check password
    if not verify_pass(data.password, user.password):
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    print(user)

    # Token Generation
    access_token = create_access_token({
        "user_id": str(user.id),
        "role": user.role
    })

    refresh_token = create_refresh_token({
        "user_id": str(user.id)
    })

    return {
        "success": True,
        "message": "User login successfully",
        "data": {
            "user_id": str(user.id),
            "role": user.role
        },
        "tokens": {
            "access_token": access_token,
            "refresh_token": refresh_token
        }
    }


# -------------------
# Get Profile
# -------------------

@router.get("/profile")
async def get_profile(current_user:User = Depends(get_current_user)):
    print(current_user)
    return {
        "success": True,
        "message": "User profile fetched successfully",
        "user": {
            "id": str(current_user.id),
            "fullName": current_user.fullName,
            "email": current_user.email,
            "profile_url": current_user.profile_url,
            "role": current_user.role,
        }
    }

@router.post("/forgot-password")
async def forgot_password(data:dict = Body(...)):
    print(data)
    email = data.get("email")
    user = await User.find_one(User.email == email)
    if not user:
        raise HTTPException(
            status_code=404,
            detail={
                "success": False,
                "message": "Email not found",
                "status_code": 404
            }
        )
    otp = str(random.randint(100000, 999999))
    print(f"Sending OTP {otp} to email {email}")
    user.otp = otp
    await user.save()

    return {
        "success": True,
        "message": "Otp has been sent to your email"
    }


@router.post("/verify-otp")
async def verify_otp(data:dict = Body(...)):
    print(data)
    email = data.get("email")
    otp = data.get("otp")

    user = await User.find_one(User.email == email)
    if not user:
        raise HTTPException(
            status_code=404,
            detail={
                "success": False,
                "message": "Email not found",
                "status_code": 404
            }
        )
    if not user.otp or user.otp != otp:
        raise HTTPException(
            status_code=400,
            detail={
                "success": False,
                "message": "Invalid OTP",
                "status_code": 400
            }
        )
    user.otp = None  # Clear OTP after verification
    await user.save()   

    return {
        "success": True,
        "message": "OTP verified successfully"
    }


@router.post("/reset-password")
async def reset_password(data:dict = Body(...)):
    print(data)
    email = data.get("email")
    new_password = data.get("password")
    user = await User.find_one(User.email == email)
    if not user:
        raise HTTPException(
            status_code=404,
            detail={
                "success": False,
                "message": "Email not found",
                "status_code": 404
            }
        )
    user.password = hash_pass(new_password)
    await user.save()
    return {
        "success": True,
        "message": "Password reset successfully"
    }

# -------------------
# CLOUDINARY UPLOAD
# -------------------
    # @router.post("/upload-image")
    # async def upload_image(file: UploadFile = File(...)):

    #     upload_result = cloudinary.uploader.upload(
    #         file.file,
    #         folder="agrisense-users"
    #     )

    #     return {
    #         "success": True,
    #         "message": "Uploaded Successfully",
    #         "url": upload_result["secure_url"]
    #     }
