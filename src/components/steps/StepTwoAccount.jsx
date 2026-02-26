import { useState } from 'react'
import { useFormContext } from 'react-hook-form'

function StepTwoAccount() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const {
    register,
    formState: { errors },
  } = useFormContext()

  return (
    <section className="step-block">
      <div className="field-wrap">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          placeholder="name@example.com"
          className={errors.email ? 'input-error' : ''}
          {...register('email')}
        />
        <p className="error-text">{errors.email?.message}</p>
      </div>

      <div className="field-wrap">
        <label htmlFor="password">Password</label>
        <div className="password-row">
          <input
            id="password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Minimum 8 characters"
            className={errors.password ? 'input-error' : ''}
            {...register('password')}
          />
          <button
            type="button"
            className="toggle-btn"
            onClick={() => setShowPassword((current) => !current)}
          >
            {showPassword ? 'Hide' : 'Show'}
          </button>
        </div>
        <p className="error-text">{errors.password?.message}</p>
      </div>

      <div className="field-wrap">
        <label htmlFor="confirmPassword">Confirm Password</label>
        <div className="password-row">
          <input
            id="confirmPassword"
            type={showConfirmPassword ? 'text' : 'password'}
            placeholder="Repeat password"
            className={errors.confirmPassword ? 'input-error' : ''}
            {...register('confirmPassword')}
          />
          <button
            type="button"
            className="toggle-btn"
            onClick={() => setShowConfirmPassword((current) => !current)}
          >
            {showConfirmPassword ? 'Hide' : 'Show'}
          </button>
        </div>
        <p className="error-text">{errors.confirmPassword?.message}</p>
      </div>
    </section>
  )
}

export default StepTwoAccount
