import JobApplications from "../models/jobApplications.js";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import * as vectorService from "./vectorService.js";

dotenv.config();

const SECRETE_KEY = process.env.SECRETE_KEY;

function getUserIdFromToken(token) {
    if (!token || !SECRETE_KEY) {
        return 1;
    }

    try {
        const payload = jwt.verify(
            token,
            SECRETE_KEY
        );

        return payload.crid || payload.id || payload.userId || 1;
    }
    catch {
        return 1;
    }
}

function buildSearchText(data) {
    return [
        data.companyname,
        data.jobtitle,
        data.jobdescription,
        data.location
    ]
        .filter(Boolean)
        .join(" ");
}

export async function createApplication(data, token) {
    try {

        data.createdby = getUserIdFromToken(token);

        data.vector = await vectorService.generateVector(
            buildSearchText(data)
        );

        const application = await JobApplications.create(data);

        return {
            code: 200,
            message: "Application Created",
            application
        };
    }
    catch(e) {
        return {
            code: 500,
            message: e.message
        };
    }
}

export async function getAllApplications(
    page,
    size,
    token
) {
    try {

        page = Number(page);
        size = Number(size);

        const skip = (page - 1) * size;

        const applications =
            await JobApplications.find()
            .skip(skip)
            .limit(size)
            .sort({_id:-1});

        const totalrecords =
            await JobApplications.countDocuments();

        return {
            code: 200,
            page,
            size,
            totalpages: Math.ceil(
                totalrecords / size
            ),
            applications
        };
    }
    catch(e) {
        return {
            code: 500,
            message: e.message
        };
    }
}

export async function getApplication(
    id,
    token
) {
    try {

        const application =
            await JobApplications.findById(id);

        return {
            code: 200,
            application
        };
    }
    catch(e) {
        return {
            code: 500,
            message: e.message
        };
    }
}

export async function updateApplication(
    id,
    data,
    token
) {
    try {

        const vector =
            await vectorService.generateVector(
                buildSearchText(data)
            );

        const application =
            await JobApplications.findByIdAndUpdate(
                id,
                {
                    companyname: data.companyname,
                    jobtitle: data.jobtitle,
                    jobdescription:
                        data.jobdescription,
                    location: data.location,
                    salary: data.salary,
                    applicationdate:
                        data.applicationdate,
                    status: data.status,
                    vector
                },
                {new:true}
            );

        return {
            code:200,
            message:"Application Updated",
            application
        };
    }
    catch(e) {
        return {
            code:500,
            message:e.message
        };
    }
}

export async function deleteApplication(
    id,
    token
) {
    try {

        await JobApplications.findByIdAndDelete(id);

        return {
            code:200,
            message:"Application Deleted"
        };
    }
    catch(e) {
        return {
            code:500,
            message:e.message
        };
    }
}

export async function vectorSearch(
    query,
    token
) {

    try {

        const queryVector =
            await vectorService.generateVector(
                query
            );

        const applications =
            await JobApplications.find();

        const result =
            applications
            .filter(a => a.vector)
            .map(a => {

                const similarity =
                    vectorService.cosineSimilarity(
                        queryVector,
                        a.vector
                    );

                return {
                    ...a._doc,
                    similarity
                };
            })
            .filter(
                a => a.similarity > 0.10
            )
            .sort(
                (a,b)=>
                    b.similarity -
                    a.similarity
            )
            .slice(0,5);

        return {
            code:200,
            applications:result
        };
    }
    catch(e) {
        return {
            code:500,
            message:e.message
        };
    }
}
