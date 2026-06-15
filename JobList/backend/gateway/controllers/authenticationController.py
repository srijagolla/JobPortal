from fastapi import APIRouter, Header
from models.schemas import SigninSchema, SignupSchema, UserSchema
import httpx

router = APIRouter(prefix="/authservice")

SPRING_URL="http://localhost:8081/"

@router.post("/signup")
async def signup(U: SignupSchema):
    async with httpx.AsyncClient() as client:
        response = await client.post(
            SPRING_URL + "user/signup",
            json=U.model_dump()   # Send data to Spring
        )
    return response.json() # Returs back the response received from spring 

@router.post("/signin")
async def signin(U: SigninSchema):
    async with httpx.AsyncClient() as client:
        response = await client.post(
            SPRING_URL + "user/signin",
            json=U.model_dump()   # Send data to Spring
        )
    return response.json() # Returs back the response received from spring

@router.get("/uinfo")
async def uinfo(Token: str = Header(...)):
    async with httpx.AsyncClient() as client:
        response = await client.get(
            SPRING_URL + "user/uinfo",
           headers = {"Token" : Token}
        )
    return response.json() # Returs back the response received from spring

@router.get("/profile")
async def profile(Token: str = Header(...)):
    async with httpx.AsyncClient() as client:
        response = await client.get(
            SPRING_URL + "user/profile",
           headers = {"Token" : Token}
        )
    return response.json() 

@router.get("/getallusers/{PAGE}/{SIZE}")
async def profile(PAGE: int, SIZE: int, Token: str = Header(...)):
    async with httpx.AsyncClient() as client:
        response = await client.get(
            f"{SPRING_URL}user/getallusers/{PAGE}/{SIZE}",
            headers = {"Token": Token}
        )
    return response.json()

@router.post("/saveuser")
async def saveuser(U: UserSchema, Token: str = Header(...)):
    async with httpx.AsyncClient() as client:
        response = await client.post(
            f"{SPRING_URL}user/saveuser",
            json = U.model_dump(),
            headers = {"Token": Token}
        )
    return response.json()

@router.delete("/deleteuser/{ID}")
async def deleteuser(ID : int, Token: str = Header(...)):
    async with httpx.AsyncClient() as client:
        response = await client.delete(
            f"{SPRING_URL}user/deleteuser/{ID}",
            headers = {"Token": Token}
        )
    return response.json()

@router.get("/getuser/{ID}")
async def profile(ID: int, Token: str = Header(...)):
    async with httpx.AsyncClient() as client:
        response = await client.get(
            f"{SPRING_URL}user/getuser/{ID}",
            headers = {"Token": Token}
        )
    return response.json()

@router.put("/updateuser/{ID}")
async def updateuser(ID: int, U: UserSchema, Token: str = Header(...)):
    async with httpx.AsyncClient() as client:
        response = await client.put(
            f"{SPRING_URL}user/updateuser/{ID}",
            json = U.model_dump(),
            headers = {"Token": Token}
        )
    return response.json()
@router.get("/searchuser/{SEARCH}")
async def searchuser(SEARCH: str, Token: str = Header(...)):
    async with httpx.AsyncClient() as client:
        response = await client.get(
            f"{SPRING_URL}user/searchuser/{SEARCH}",
            headers={"Token": Token}
        )
    return response.json()