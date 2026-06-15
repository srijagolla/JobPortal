package mth.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import mth.models.Application;
import mth.repository.ApplicationsRepository;

@RestController
@RequestMapping("/api/applications")
@CrossOrigin(origins = "http://localhost:5173")
public class ApplicationsController {

    @Autowired
    private ApplicationsRepository applicationsRepository;

    @PostMapping
    public Application applyJob(@RequestBody Application application) {

        application.setStatus("Applied");

        return applicationsRepository.save(application);
    }

    @GetMapping
    public List<Application> getApplications() {
        return applicationsRepository.findAll();
    }
}