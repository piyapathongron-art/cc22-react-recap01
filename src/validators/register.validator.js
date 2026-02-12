import { z } from 'zod'

export const registerValidator = z.object({
    username: z.string().min(4,'your username at least 4 letters'),
    password: z.string().min(4,'your password must be 4 letters'),
    email: z.email('check your email'),
    phone: z.string().regex(/^0\d{9}$/,'check your phone number')
})