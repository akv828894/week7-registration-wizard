function StepThreeReview({ formData }) {
  const reviewRows = [
    { label: 'First Name', value: formData.firstName || '-' },
    { label: 'Last Name', value: formData.lastName || '-' },
    { label: 'Date of Birth', value: formData.dateOfBirth || '-' },
    { label: 'Email', value: formData.email || '-' },
    { label: 'Password', value: formData.password ? '*'.repeat(Math.max(8, formData.password.length)) : '-' },
  ]

  return (
    <section className="step-block">
      <div className="review-grid">
        {reviewRows.map((row) => (
          <article key={row.label} className="review-item">
            <p className="review-label">{row.label}</p>
            <p className="review-value">{row.value}</p>
          </article>
        ))}
      </div>
      <p className="review-note">If details are correct, click Submit. Otherwise go Back and edit.</p>
    </section>
  )
}

export default StepThreeReview
