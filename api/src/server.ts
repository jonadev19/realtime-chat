import { fastify } from 'fastify'
import {
  serializerCompiler,
  validatorCompiler,
  type ZodTypeProvider,
} from 'fastify-type-provider-zod'
import { env } from './env.js'
import { registerUser } from './routes/user-register.js'


const app = fastify().withTypeProvider<ZodTypeProvider>()

app.setValidatorCompiler(validatorCompiler)
app.setSerializerCompiler(serializerCompiler)

app.register(registerUser, { prefix: '/api/auth'})


app.listen({ port: env.PORT, host: '0.0.0.0' }).then(() => {
  console.log(`🔥Server listening on http://localhost:${env.PORT}`)
})
