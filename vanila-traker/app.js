// 1. Existing render function
const renderTasks = (tasks) => {
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = ''; 

    tasks.forEach(task => {
        const li = document.createElement('li');
        li.className = 'task-item';
        li.innerHTML = `
            <span>${task.text}</span>
            <button onclick="deleteTask(${task.id})">Delete</button>
        `;
        taskList.appendChild(li);
    });
};

// 2. The Integration Function with Loading Logic
const initApp = async () => {
    const loadingIndicator = document.getElementById('loading');
    
    try {
        // --- STEP A: Show Loading ---
        if (loadingIndicator) loadingIndicator.style.display = 'block';
        console.log("Fetching live tasks...");

        const response = await fetch('https://jsonplaceholder.typicode.com/todos');
        
        if (!response.ok) throw new Error("Failed to fetch");

        const rawData = await response.json();

        // 3. Data Transformation
        const cleanTasks = rawData.slice(0, 5).map(item => ({
            id: item.id,
            text: item.title 
        }));

        // 4. Update the UI
        renderTasks(cleanTasks);

    } catch (error) {
        console.error("Initialization Error:", error);
        document.getElementById('taskList').innerHTML = '<li>Failed to load tasks.</li>';
    } finally {
        // --- STEP B: Hide Loading (Runs whether success or error) ---
        if (loadingIndicator) loadingIndicator.style.display = 'none';
    }
};

initApp();