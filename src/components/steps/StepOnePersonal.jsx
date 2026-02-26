import { useMemo } from 'react'
import { useFormContext } from 'react-hook-form'

function StepOnePersonal() {
  const {
    register,
    formState: { errors },
  } = useFormContext()

  const adultMaxDate = useMemo(() => {
    const today = new Date()
    today.setFullYear(today.getFullYear() - 18)
    return today.toISOString().split('T')[0]
  }, [])

  return (
    <section className="step-block">
      <div className="field-grid">
        <div className="field-wrap">
          <label htmlFor="firstName">First Name</label>
          <input
            id="firstName"
            type="text"
            placeholder="Enter first name"
            className={errors.firstName ? 'input-error' : ''}
            {...register('firstName')}
          />
          <p className="error-text">{errors.firstName?.message}</p>
        </div>

        <div className="field-wrap">
          <label htmlFor="lastName">Last Name</label>
          <input
            id="lastName"
            type="text"
            placeholder="Enter last name"
            className={errors.lastName ? 'input-error' : ''}
            {...register('lastName')}
          />
          <p className="error-text">{errors.lastName?.message}</p>
        </div>
      </div>

      <div className="field-wrap">
        <label htmlFor="dateOfBirth">Date of Birth</label>
        <input
          id="dateOfBirth"
          type="date"
          max={adultMaxDate}
          className={errors.dateOfBirth ? 'input-error' : ''}
          {...register('dateOfBirth')}
        />
        <p className="error-text">{errors.dateOfBirth?.message}</p>
      </div>
    </section>
  )
}

export default StepOnePersonal
