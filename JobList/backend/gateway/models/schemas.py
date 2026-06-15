from pydantic import BaseModel


# ================= LOGIN =================

class SigninSchema(BaseModel):
    email: str
    password: str


# ================= REGISTER =================

class SignupSchema(BaseModel):
    name: str
    phone: str
    email: str
    password: str
    role: str


# ================= USER =================

class UserSchema(BaseModel):
    name: str
    phone: str
    email: str
    role: str


# ================= JOB =================

class JobSchema(BaseModel):
    title: str
    company: str
    location: str
    type: str
    salary: str
    experience: str
    skills: str
    description: str


# ================= APPLICATION =================

class ApplicationSchema(BaseModel):
    userId: int
    jobId: int
    coverLetter: str
    resumeName: str


# ================= JOB APPLICATION =================

class JobApplicationSchema(BaseModel):
    companyname: str
    jobtitle: str
    jobdescription: str
    location: str
    salary: str
    applicationdate: str
    status: int