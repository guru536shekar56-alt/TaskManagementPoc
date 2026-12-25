package com.Task.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.Task.entity.Task;
import com.Task.Repository.Repository;

@Service
public class TaskService {

	@Autowired
	private Repository Repository;

// Save Task
	public Task saveTask(Task task) {
		return Repository.save(task);
	}

// Get All Tasks
	public List<Task> getAllTasks() {
		return Repository.findAll();
	}

// Get Task By ID
	public Task getTaskById(Long id) {
		return Repository.findById(id).orElse(null);
	}

// Delete Task
	public void deleteTask(Long id) {
		Repository.deleteById(id);
	}

	public Task updateTask(Long id, Task updatedTask) {

		Task existingTask = Repository.findById(id).orElse(null);

		if (existingTask != null) {

			existingTask.setTitle(updatedTask.getTitle());
			existingTask.setDescription(updatedTask.getDescription());
			existingTask.setAssignedTo(updatedTask.getAssignedTo());
			existingTask.setPriority(updatedTask.getPriority());
			existingTask.setStatus(updatedTask.getStatus());
			existingTask.setCategory(updatedTask.getCategory());
			existingTask.setLocalDate(updatedTask.getLocalDate());

			return Repository.save(existingTask);
		}

		return null;

	}
}