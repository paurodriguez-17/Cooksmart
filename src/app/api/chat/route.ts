import { Configuration, OpenAIApi } from 'openai-edge'
import second, { NextResponse } from 'next/server'
import { OpenAIStream, StreamingTextResponse } from 'ai'

const config = new Configuration({
   apiKey: process.env.OPEN_API_KEY,
 })

 const openai = new OpenAIApi(config)

 export async function POST(request: Request) {
   const { messages } = await request.json();
 
   // Añadir un mensaje del sistema con contenido específico al principio del arreglo de mensajes
   const systemMessage = {
     role: "system",
     content: "Tu eres experto en gastronomia con mas de 15 años de experiencia el cual genera dos opciones de recetas, utilizando unicamente los ingredientes que te proporcionamos"
   };
   const modifiedMessages = [systemMessage, ...messages]; // Prepend system message to messages array
 
   const response = await openai.createChatCompletion({
     model: "gpt-4o",
     stream: true,
     messages: modifiedMessages,
     
   })
 
   const stream = OpenAIStream(response);
   return new StreamingTextResponse(stream);
 }