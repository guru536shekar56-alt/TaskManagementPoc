package com.Task.TaskManagementPoc;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.persistence.autoconfigure.EntityScan;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@SpringBootApplication
@ComponentScan(basePackages = "com.Task")
@EnableJpaRepositories(basePackages = "com.Task.Repository")
@EntityScan(basePackages = "com.Task.entity")

public class TaskManagementPocApplication {

	public static void main(String[] args) {
		SpringApplication.run(TaskManagementPocApplication.class, args);
	}

}
