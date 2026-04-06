import { eq } from 'drizzle-orm'
import { db } from '../../db/index'
import { users } from '../../db/schema'
import { registerSchema } from '../../../shared/schemas/auth'
import { createMobileToken } from '../../utils/mobile-auth'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const parsed = registerSchema.parse(body)

  const [existingUser] = await db
    .select()
    .from(users)
    .where(eq(users.email, parsed.email))
    .limit(1)

  if (existingUser) {
    throw createError({
      statusCode: 409,
      statusMessage: 'Ya existe una cuenta con ese email'
    })
  }

  const rows = await db
    .insert(users)
    .values({
      name: parsed.name,
      email: parsed.email,
      passwordHash: await hashPassword(parsed.password)
    })
    .returning()

  const createdUser = rows[0]

  if (!createdUser) {
    throw createError({
      statusCode: 500,
      statusMessage: 'No se pudo crear el usuario'
    })
  }

  const token = await createMobileToken(createdUser.id)

  return {
    token,
    user: {
      id: createdUser.id,
      name: createdUser.name,
      email: createdUser.email
    }
  }
})