package mth.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import mth.models.Job;
import mth.repository.JobsRepository;

@Service
public class JobsService {

    @Autowired
    private JobsRepository jobsRepository;

    // Add Job
    public Job addJob(Job job) {
        return jobsRepository.save(job);
    }

    // Get All Jobs
    public List<Job> getAllJobs() {
        return jobsRepository.findAll();
    }

    // Delete Job
    public void deleteJob(Long id) {
        jobsRepository.deleteById(id);
    }
}