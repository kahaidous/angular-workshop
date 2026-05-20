package com.devbuild.taskmanagerbackend;

import com.devbuild.taskmanagerbackend.entities.Task;
import com.devbuild.taskmanagerbackend.enums.TaskPriority;
import com.devbuild.taskmanagerbackend.enums.TaskStatus;
import com.devbuild.taskmanagerbackend.repos.TaskRepo;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

import java.util.List;

@SpringBootApplication
public class TaskManagerBackendApplication implements CommandLineRunner {
    private final TaskRepo taskRepository;


    public TaskManagerBackendApplication(TaskRepo taskRepository) {
        this.taskRepository = taskRepository;
    }

    public static void main(String[] args) {
        SpringApplication.run(TaskManagerBackendApplication.class, args);
    }

    @Override
    public void run(String... args) throws Exception {

        taskRepository.saveAll(List.of(
                createTask(
                        "Setup Angular project",
                        "ng new task-manager + Tailwind CSS",
                        TaskStatus.DONE,
                        TaskPriority.HIGH
                ),
                createTask(
                        "Créer le TaskService",
                        "HttpClient + Signals + toSignal()",
                        TaskStatus.IN_PROGRESS,
                        TaskPriority.HIGH
                ),
                createTask(
                        "Construire le formulaire",
                        "Reactive Forms avec validation",
                        TaskStatus.TODO,
                        TaskPriority.MEDIUM
                ),
                createTask(
                        "Configurer le routing",
                        "provideRouter() + Guards fonctionnels",
                        TaskStatus.TODO,
                        TaskPriority.MEDIUM
                ),
                createTask(
                        "Ecrire les tests",
                        "Vitest + Testing Library",
                        TaskStatus.TODO,
                        TaskPriority.LOW
                )

        ));

    }

        private Task createTask(String title, String description, TaskStatus status, TaskPriority priority) {
            Task task = new Task();
            task.setTitle(title);
            task.setDescription(description);
            task.setStatus(status);
            task.setPriority(priority);
            return task;
        }

}
