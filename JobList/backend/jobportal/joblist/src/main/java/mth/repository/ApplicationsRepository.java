package mth.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import mth.models.Application;

public interface ApplicationsRepository extends JpaRepository<Application, Long> {

}