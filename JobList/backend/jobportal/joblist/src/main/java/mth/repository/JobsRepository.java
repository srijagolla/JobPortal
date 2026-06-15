package mth.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import mth.models.Job;

public interface JobsRepository extends JpaRepository<Job, Long> {

}