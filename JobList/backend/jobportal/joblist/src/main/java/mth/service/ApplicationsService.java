package mth.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import mth.models.Application;
import mth.repository.ApplicationsRepository;

@Service
public class ApplicationsService {

    @Autowired
    private ApplicationsRepository applicationsRepository;

    // Apply Job
    public Application applyJob(Application application) {

        application.setStatus("Applied");

        return applicationsRepository.save(application);
    }

    // Get All Applications
    public List<Application> getAllApplications() {
        return applicationsRepository.findAll();
    }

    // Update Status
    public Application updateStatus(Application application) {
        return applicationsRepository.save(application);
    }
}