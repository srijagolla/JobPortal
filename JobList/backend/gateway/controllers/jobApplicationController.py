from typing import Optional

from fastapi import APIRouter, Header
from models.schemas import JobApplicationSchema
import httpx

router = APIRouter(
    prefix="/jobapplicationservice"
)

NODE_URL = "http://localhost:8002/"

@router.post("/createapplication")
async def createApplication(
    A: JobApplicationSchema,
    token: Optional[str] = Header(None)
):
    async with httpx.AsyncClient() as client:

        response = await client.post(
            NODE_URL +
            "jobapplication/createapplication",
            json=A.model_dump(),
            headers={"token": token or ""}
        )

    return response.json()


@router.get(
    "/getallapplications/{PAGE}/{SIZE}"
)
async def getAllApplications(
    PAGE:int,
    SIZE:int,
    token:Optional[str]=Header(None)
):
    async with httpx.AsyncClient() as client:

        response = await client.get(
            NODE_URL +
            f"jobapplication/getallapplications/{PAGE}/{SIZE}",
            headers={"token": token or ""}
        )

    return response.json()


@router.get(
    "/getapplication/{ID}"
)
async def getApplication(
    ID:str,
    token:Optional[str]=Header(None)
):
    async with httpx.AsyncClient() as client:

        response = await client.get(
            NODE_URL +
            f"jobapplication/getapplication/{ID}",
            headers={"token": token or ""}
        )

    return response.json()


@router.put(
    "/updateapplication/{ID}"
)
async def updateApplication(
    ID:str,
    A:JobApplicationSchema,
    token:Optional[str]=Header(None)
):
    async with httpx.AsyncClient() as client:

        response = await client.put(
            NODE_URL +
            f"jobapplication/updateapplication/{ID}",
            json=A.model_dump(),
            headers={"token": token or ""}
        )

    return response.json()


@router.delete(
    "/deleteapplication/{ID}"
)
async def deleteApplication(
    ID:str,
    token:Optional[str]=Header(None)
):
    async with httpx.AsyncClient() as client:

        response = await client.delete(
            NODE_URL +
            f"jobapplication/deleteapplication/{ID}",
            headers={"token": token or ""}
        )

    return response.json()


@router.get(
    "/vectorsearch/{SEARCH}"
)
async def vectorSearch(
    SEARCH:str,
    token:Optional[str]=Header(None)
):
    async with httpx.AsyncClient() as client:

        response = await client.get(
            NODE_URL +
            f"jobapplication/vectorsearch/{SEARCH}",
            headers={"token": token or ""}
        )

    return response.json()
