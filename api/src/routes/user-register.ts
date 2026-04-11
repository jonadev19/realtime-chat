import { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import {z} from 'zod'


export const registerUser: FastifyPluginAsyncZod = async (app) => {
    app.post(
      '/register',
      {
        schema: {
          body: z.object({
            email: z.email(),
            password: z.string().min(8)
          })
        }
      },
      async (request, reply) => {
        
      }
    )
}