import Todo from '../models/Todo';

function normalizeTodo(todo: any) {
  return {
    _id: String(todo._id),
    task: todo.task,
    completed: todo.completed,
    createdAt: todo.createdAt,
    updatedAt: todo.updatedAt,
  };
}

async function getAllTodos() {
  try {
    const todos = await Todo.find({});

    return todos.map(normalizeTodo);
  } catch (error) {
    console.error('Error occurred while fetching todos');
    throw error;
  }
}

async function addTodo(text: string) {
  try {
    const newTodo = await Todo.create({
      task: text.trim(),
    });

    return normalizeTodo(newTodo);
  } catch (error) {
    console.error('Error occurred while creating todo');
    throw error;
  }
}

async function deleteTodo(id: string) {
  try {
    const deletedTodo = await Todo.findByIdAndDelete(id);

    if (!deletedTodo) {
      throw new Error('Todo not found');
    }

    return {
      _id: String(deletedTodo._id),
    };
  } catch (error) {
    console.error('Error occurred while deleting todo');
    throw error;
  }
}

async function updateTodo(id: string, updatedText: string) {
  try {
    const updatedTodo = await Todo.findByIdAndUpdate(
      id,
      {
        task: updatedText.trim(),
      },
      {
        new: true,
      }
    );

    if (!updatedTodo) {
      throw new Error('Todo not found');
    }

    return normalizeTodo(updatedTodo);
  } catch (error) {
    console.error('Error occurred while updating todo');
    throw error;
  }
}

async function toggleTodo(id: string) {
  try {
    const todo = await Todo.findById(id);

    if (!todo) {
      throw new Error('Todo not found');
    }

    todo.completed = !todo.completed;

    await todo.save();

    return {
      _id: String(todo._id),
      task: todo.task,
      completed: todo.completed,
      createdAt: todo.createdAt,
      updatedAt: todo.updatedAt,
    };
  } catch (error) {
    console.error('Error occurred while toggling todo');
    console.error(error);
    throw error;
  }
}

export {
  getAllTodos,
  addTodo,
  deleteTodo,
  updateTodo,
  toggleTodo,
};