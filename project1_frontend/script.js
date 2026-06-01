document.addEventListener('DOMContentLoaded', () => {
    const API_URL = 'http://localhost:5000/api/tasks';
    const taskForm = document.getElementById('taskForm');
    const tasksContainer = document.getElementById('dynamicTasksContainer');
    const formFeedback = document.getElementById('formFeedback');

    // 1. Functional Data Retrieval Channel (GET Request)
    async function fetchTasks() {
        try {
            const response = await fetch(API_URL);
            if (!response.ok) throw new Error('Network void error detected.');
            
            const tasks = await response.json();
            renderTasks(tasks);
        } catch (error) {
            tasksContainer.innerHTML = `<p style="color: red;">Failed to retrieve system sign: ${error.message}</p>`;
        }
    }

    // Dynamic Element Injection Logic
    function renderTasks(tasks) {
        if (tasks.length === 0) {
            tasksContainer.innerHTML = '<p>No active tasks inside the server persistence pool.</p>';
            return;
        }

        tasksContainer.innerHTML = tasks.map(task => `
            <article class="task-card">
                <h3>${escapeHTML(task.title)}</h3>
                <p>${escapeHTML(task.description)}</p>
            </article>
        `).join('');
    }

    // 2. Data Ingestion Endpoint Signal Channel (POST Request)
    taskForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const taskTitle = document.getElementById('taskTitle').value.trim();
        const taskDesc = document.getElementById('taskDesc').value.trim();

        const payload = {
            title: taskTitle,
            description: taskDesc
        };

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });

            const data = await response.json();

            if (response.status === 201) {
                formFeedback.style.color = 'green';
                formFeedback.textContent = 'Success: Task deployed to backend pool!';
                taskForm.reset();
                fetchTasks(); // Refresh the dynamic macro grid view
            } else {
                formFeedback.style.color = 'red';
                formFeedback.textContent = `Client Error ${response.status}: ${data.error}`;
            }
        } catch (error) {
            formFeedback.style.color = 'red';
            formFeedback.textContent = 'Server Error: System integrity compromised.';
        }
    });

    // Basic Protection against XSS Injection Mutations
    function escapeHTML(str) {
        return str.replace(/[&<>'"]/g, 
            tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
        );
    }

    // Initial Processing Signal
    fetchTasks();
});