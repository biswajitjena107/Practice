const getTodos = async () => {
  const loadingText = document.getElementById('loading');
  const listElement = document.getElementById('todo-list');

  // 1. Show loading indicator
  if (loadingText) loadingText.style.display = 'block';
  
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/todos');
    const data = await response.json();
    
    // Clear previous list if any
    listElement.innerHTML = '';

    data.slice(0, 10).forEach(todo => {
      const listItem = document.createElement('li'); 
      listItem.textContent = todo.title;
      listElement.appendChild(listItem);
    });

    console.log("Success data received!");
  } catch (error) {
    console.error("Error:", error.message);
    listElement.innerHTML = '<li>Error loading todos.</li>';
  } finally {
    // 2. Hide loading indicator in the finally block
    if (loadingText) loadingText.style.display = 'none';
  }
};

getTodos();