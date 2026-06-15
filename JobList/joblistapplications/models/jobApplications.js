import mongoose from "mongoose";

const jobApplicationSchema = new mongoose.Schema(
  {
    companyname: {
      type: String,
      required: true
    },

    jobtitle: {
      type: String,
      required: true
    },

    jobdescription: {
      type: String,
      required: true
    },

    location: {
      type: String,
      required: true
    },

    salary: {
      type: String,
      required: true
    },

    createdby: {
      type: Number
    },

    applicationdate: {
      type: String,
      required: true
    },

    status: {
      type: Number,
      required: true
    },

    vector: {
      type: [Number]
    }
  },
  {
    timestamps: {
      createdAt: "createdat",
      updatedAt: "updatedat"
    }
  }
);

const JobApplications = mongoose.model(
  "JobApplications",
  jobApplicationSchema
);

export default JobApplications;
