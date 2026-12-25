package com.Task.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.Task.entity.Task;

public interface Repository extends JpaRepository<Task, Long> {

}
