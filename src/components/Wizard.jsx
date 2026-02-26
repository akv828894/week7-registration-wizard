import { useMemo, useState } from 'react'
import { FormProvider, useForm, useWatch } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import StepOnePersonal from './steps/StepOnePersonal'
import StepTwoAccount from './steps/StepTwoAccount'
import StepThreeReview from './steps/StepThreeReview'
import {
  defaultWizardValues,
  stepOneSchema,
  stepTwoSchema,
  wizardSchema,
} from '../validation/wizardSchema'

const TOTAL_STEPS = 3

const STEP_CONFIG = {
  1: {
    title: 'Personal Information',
    subtitle: 'Enter your basic details to get started.',
    fields: ['firstName', 'lastName', 'dateOfBirth'],
  },
  2: {
    title: 'Account Details',
    subtitle: 'Set secure sign-in credentials.',
    fields: ['email', 'password', 'confirmPassword'],
  },
  3: {
    title: 'Review & Submit',
    subtitle: 'Confirm details before final submission.',
    fields: [],
  },
}

function Wizard() {
  const [step, setStep] = useState(1)
  const [isSuccess, setIsSuccess] = useState(false)

  const methods = useForm({
    resolver: zodResolver(wizardSchema),
    defaultValues: defaultWizardValues,
    mode: 'onChange',
    reValidateMode: 'onChange',
    shouldUnregister: false,
  })

  const { handleSubmit, trigger, reset, formState, control } = methods
  const values = useWatch({
    control,
    defaultValue: defaultWizardValues,
  })

  const isCurrentStepValid = useMemo(() => {
    if (step === 1) {
      return stepOneSchema.safeParse(values).success
    }

    if (step === 2) {
      return stepTwoSchema.safeParse(values).success
    }

    return wizardSchema.safeParse(values).success
  }, [step, values])

  const nextStep = async () => {
    const isStepValid = await trigger(STEP_CONFIG[step].fields, {
      shouldFocus: true,
    })

    if (isStepValid) {
      setStep((current) => Math.min(current + 1, TOTAL_STEPS))
    }
  }

  const previousStep = () => {
    setStep((current) => Math.max(current - 1, 1))
  }

  const submitForm = (data) => {
    console.log('Final registration data:', data)
    setIsSuccess(true)
  }

  const restart = () => {
    setStep(1)
    reset(defaultWizardValues)
    setIsSuccess(false)
  }

  const renderCurrentStep = () => {
    if (step === 1) {
      return <StepOnePersonal />
    }

    if (step === 2) {
      return <StepTwoAccount />
    }

    return <StepThreeReview formData={values} />
  }

  if (isSuccess) {
    return (
      <section className="wizard-card success-card">
        <p className="step-pill">Registration Complete</p>
        <h1 className="wizard-title">Success! Form submitted.</h1>
        <p className="wizard-subtitle">
          Final form object has been logged in the browser console.
        </p>
        <button type="button" className="button button-primary" onClick={restart}>
          Register Another User
        </button>
      </section>
    )
  }

  const progressPercent = (step / TOTAL_STEPS) * 100

  return (
    <section className="wizard-card">
      <header className="wizard-header">
        <p className="step-pill">
          Step {step} of {TOTAL_STEPS}
        </p>
        <h1 className="wizard-title">{STEP_CONFIG[step].title}</h1>
        <p className="wizard-subtitle">{STEP_CONFIG[step].subtitle}</p>

        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
        </div>
      </header>

      <FormProvider {...methods}>
        <form className="wizard-form" onSubmit={handleSubmit(submitForm)} noValidate>
          {renderCurrentStep()}

          <footer className="wizard-actions">
            {step > 1 ? (
              <button type="button" className="button button-secondary" onClick={previousStep}>
                Back
              </button>
            ) : (
              <span />
            )}

            {step < TOTAL_STEPS ? (
              <button
                type="button"
                className="button button-primary"
                onClick={nextStep}
                disabled={!isCurrentStepValid}
              >
                Next
              </button>
            ) : (
              <button
                type="submit"
                className="button button-primary"
                disabled={!isCurrentStepValid || formState.isSubmitting}
              >
                Submit
              </button>
            )}
          </footer>
        </form>
      </FormProvider>
    </section>
  )
}

export default Wizard
