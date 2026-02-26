import { z } from 'zod'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function isAdult(dateOfBirth) {
  if (!dateOfBirth) {
    return false
  }

  const dob = new Date(`${dateOfBirth}T00:00:00`)

  if (Number.isNaN(dob.getTime())) {
    return false
  }

  const today = new Date()
  let age = today.getFullYear() - dob.getFullYear()
  const monthDiff = today.getMonth() - dob.getMonth()

  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
    age -= 1
  }

  return age >= 18
}

const baseSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(2, 'First name must be at least 2 characters.'),
  lastName: z
    .string()
    .trim()
    .min(2, 'Last name must be at least 2 characters.'),
  dateOfBirth: z
    .string()
    .min(1, 'Date of birth is required.')
    .refine(isAdult, 'You must be at least 18 years old.'),
  email: z
    .string()
    .min(1, 'Email is required.')
    .regex(EMAIL_REGEX, 'Please enter a valid email address.'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters.'),
  confirmPassword: z
    .string()
    .min(1, 'Confirm password is required.'),
})

const passwordMatchRule = {
  path: ['confirmPassword'],
  message: 'Confirm password must match password.',
}

export const wizardSchema = baseSchema.refine(
  (data) => data.password === data.confirmPassword,
  passwordMatchRule,
)

export const stepOneSchema = baseSchema.pick({
  firstName: true,
  lastName: true,
  dateOfBirth: true,
})

export const stepTwoSchema = baseSchema
  .pick({
    email: true,
    password: true,
    confirmPassword: true,
  })
  .refine((data) => data.password === data.confirmPassword, passwordMatchRule)

export const defaultWizardValues = {
  firstName: '',
  lastName: '',
  dateOfBirth: '',
  email: '',
  password: '',
  confirmPassword: '',
}
