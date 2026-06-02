import { createTRPCProxyClient, httpBatchLink } from '@trpc/client';
import type { AppRouter } from '../server/router';

const client = createTRPCProxyClient<AppRouter>({
  links: [
    httpBatchLink({
      url: 'http://localhost:3520',
    }),
  ],
});

async function main() {
  try {
    console.log('\n=== Creating Todo ===');

    const createdTodo = await client.todo.addTodo.mutate({
      text: 'Learn tRPC properly',
    });

    console.log(createdTodo);

    console.log('\n=== Fetching Todos ===');

    const todos = await client.todo.getAllTodos.query();

    console.log(todos);

    const todoId =
      createdTodo.id ??
      (createdTodo as any)._id;

    console.log('\n=== Toggling Todo ===');

    const toggled = await client.todo.toggleTodo.mutate({
      id: String(todoId),
    });

    console.log(toggled);

    console.log('\n=== Updating Todo ===');

    const updated = await client.todo.updateTodo.mutate({
      id: String(todoId),
      updatedText: 'Master tRPC',
    });

    console.log(updated);

    console.log('\n=== Deleting Todo ===');

    const deleted = await client.todo.deleteTodo.mutate({
      id: String(todoId),
    });

    console.log(deleted);

    console.log('\n=== Final Todos ===');

    const finalTodos = await client.todo.getAllTodos.query();

    console.log(finalTodos);

  } catch (error) {
    console.error(error);
  }
}

main();