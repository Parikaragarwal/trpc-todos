import { router, publicProcedure } from "../trpc";
import {getAllTodos,addTodo,deleteTodo,updateTodo,toggleTodo} from '../services/todo'
import {z} from 'zod'

export const todoRouter = router({


    getAllTodos: publicProcedure
    .query(async ()=>{
        return await getAllTodos();
    }),


    addTodo: publicProcedure
    .input(z.object({
        text:z.string().min(3),
    }))
    .mutation(async ({input})=>{
        return await addTodo(input.text);
    }),


    updateTodo: publicProcedure
    .input(z.object({
        id:z.string().regex(/^[0-9a-fA-F]{24}$/),
        updatedText:z.string().min(3)
    }))
    .mutation(async ({input})=>{
        const {id,updatedText} = input;
        return await updateTodo(id,updatedText);
    }),


    deleteTodo: publicProcedure
    .input(z.object({
        id:z.string().regex(/^[0-9a-fA-F]{24}$/),
    }))
    .mutation(async ({input})=>{
        const {id} = input;
        return await deleteTodo(id);
    }),
    
    toggleTodo: publicProcedure
    .input(z.object({
        id: z.string().regex(/^[0-9a-fA-F]{24}$/)
    }))
    .mutation(async ({input})=>{
        const {id} = input;
        return await toggleTodo(id);
    })
});
