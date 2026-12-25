package com.Task.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.Task.entity.Task;
import com.Task.service.TaskService;

@RestController
@RequestMapping("/tasks")
public class TaskController {

	@Autowired
	private TaskService taskService;

// Create Task
	@PostMapping
	public Task saveTask(@RequestBody Task task) {
		return taskService.saveTask(task);
	}

// Get All Tasks
	@GetMapping("/all")
	public List<Task> getAllTasks() {
		return taskService.getAllTasks();
	}

// Get Task By ID
	@GetMapping("/{id}")
	public Task getTaskById(@PathVariable Long id) {
		return taskService.getTaskById(id);
	}

// Update Task
	@PutMapping("/{id}")
	public Task updateTask(@PathVariable Long id, @RequestBody Task task) {

		return taskService.updateTask(id, task);
	}

// Delete Task
	@DeleteMapping("/{id}")
	public String deleteTask(@PathVariable Long id) {
		taskService.deleteTask(id);
		return "Task deleted successfully!";
	}
}