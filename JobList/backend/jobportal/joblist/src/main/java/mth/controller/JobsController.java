package mth.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import mth.models.Job;
import mth.repository.JobsRepository;

@RestController
@RequestMapping("/api/jobs")
@CrossOrigin(origins = "http://localhost:5173")
public class JobsController {

    @Autowired
    private JobsRepository jobsRepository;

    @PostMapping
    public Job addJob(@RequestBody Job job) {
        return jobsRepository.save(job);
    }

    @GetMapping
    public List<Job> getAllJobs() {
        return jobsRepository.findAll();
    }

    @DeleteMapping("/{id}")
    public String deleteJob(@PathVariable Long id) {

        jobsRepository.deleteById(id);

        return "Job Deleted";
    }
}