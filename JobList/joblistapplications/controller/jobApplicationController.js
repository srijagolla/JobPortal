import express from "express";
import * as service from "../service/jobApplicationService.js";
import JobApplications from "../models/jobApplications.js";

const router = express.Router();

router.post(
    "/createapplication",
    async (req, res) => {
        try {
            const response =
                await service.createApplication(
                    req.body,
                    req.headers.token
                );

            res.json(response);
        } catch (e) {
            res.status(500).json({
                message: e.message
            });
        }
    }
);

router.get(
    "/getallapplications/:PAGE/:SIZE",
    async (req, res) => {
        try {
            const { PAGE, SIZE } = req.params;

            const response =
                await service.getAllApplications(
                    PAGE,
                    SIZE,
                    req.headers.token
                );

            res.json(response);
        } catch (e) {
            res.status(500).json({
                message: e.message
            });
        }
    }
);

router.get(
    "/getapplication/:ID",
    async (req, res) => {
        try {
            const response =
                await service.getApplication(
                    req.params.ID,
                    req.headers.token
                );

            res.json(response);
        } catch (e) {
            res.status(500).json({
                message: e.message
            });
        }
    }
);

router.put(
    "/updateapplication/:ID",
    async (req, res) => {
        try {
            const response =
                await service.updateApplication(
                    req.params.ID,
                    req.body,
                    req.headers.token
                );

            res.json(response);
        } catch (e) {
            res.status(500).json({
                message: e.message
            });
        }
    }
);

router.delete(
    "/deleteapplication/:ID",
    async (req, res) => {
        try {
            const response =
                await service.deleteApplication(
                    req.params.ID,
                    req.headers.token
                );

            res.json(response);
        } catch (e) {
            res.status(500).json({
                message: e.message
            });
        }
    }
);

router.get(
    "/vectorsearch/:QUERY",
    async (req, res) => {
        try {
            const response =
                await service.vectorSearch(
                    req.params.QUERY,
                    req.headers.token
                );

            res.json(response);
        } catch (e) {
            res.status(500).json({
                message: e.message
            });
        }
    }
);

/*
    TEST ROUTE
    Open:
    http://localhost:8002/jobapplication/test
*/
router.get(
    "/test",
    async (req, res) => {
        try {
            const applications =
                await JobApplications.find();

            res.json(applications);
        } catch (e) {
            res.status(500).json({
                message: e.message
            });
        }
    }
);

export default router;