package com.devbuild.taskmanagerbackend.services;

import com.devbuild.taskmanagerbackend.entities.Task;
import com.devbuild.taskmanagerbackend.enums.TaskPriority;
import com.devbuild.taskmanagerbackend.repos.TaskRepo;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class TaskService {
    private final TaskRepo taskRepository;

    public TaskService(TaskRepo taskRepository) {
        this.taskRepository = taskRepository;
    }

    public List<Task> getAllTasks() {
        return taskRepository.findAll();
    }

    public Task getTaskById(Long id) {
        return taskRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Task not found: " + id));
    }

    public Task createTask(Task dto) {
        Task task = new Task();
        task.setTitle(dto.getTitle());
        task.setDescription(dto.getDescription());
        task.setPriority(
                dto.getPriority() != null ? dto.getPriority() : TaskPriority.MEDIUM
        );
        return taskRepository.save(task);
    }

    public Task updateTask(Long id, Task dto) {
        Task task = getTaskById(id);
        if (dto.getTitle() != null)       task.setTitle(dto.getTitle());
        if (dto.getDescription() != null) task.setDescription(dto.getDescription());
        if (dto.getStatus() != null)      task.setStatus(dto.getStatus());
        if (dto.getPriority() != null)    task.setPriority(dto.getPriority());
        return taskRepository.save(task);
    }

    public void deleteTask(Long id) {
        taskRepository.deleteById(id);
    }
}
