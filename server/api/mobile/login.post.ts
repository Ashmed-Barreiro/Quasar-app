import { eq } from 'drizzle-orm'
import { db } from '../../db/index'
import { users } from '../../db/schema'
import { loginSchema } from '../../../shared/schemas/auth'
import { createMobileToken } from '../../utils/mobile-auth'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const parsed = loginSchema.parse(body)

  const [existingUser] = await db
    .select()
    .from(users)
    .where(eq(users.email, parsed.email))
    .limit(1)

  if (!existingUser?.passwordHash) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Credenciales inválidas'
    })
  }

  const validPassword = await verifyPassword(existingUser.passwordHash, parsed.password)

  if (!validPassword) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Credenciales inválidas'
    })
  }

  const token = await createMobileToken(existingUser.id)

  return {
    token,
    user: {
      id: existingUser.id,
      name: existingUser.name,
      email: existingUser.email
    }
  }
})