# Week 7 - Multi-Step Registration Wizard (Complete)

This project is a complete 3-step registration wizard built with React, React Hook Form, and Zod.

## Features

- Step 1: Personal Info (First Name, Last Name, Date of Birth)
- Step 2: Account Details (Email, Password, Confirm Password)
- Step 3: Review & Submit
- Real-time validation messages
- Next button disabled until current step is valid
- Show/Hide password toggle
- Progress bar with step counter
- Back button keeps previously entered values
- Final submit logs complete form object in console
- Success screen after submit

## Tech

- React + Vite
- react-hook-form
- zod
- @hookform/resolvers

## Main Files

- `src/components/Wizard.jsx`
- `src/components/steps/StepOnePersonal.jsx`
- `src/components/steps/StepTwoAccount.jsx`
- `src/components/steps/StepThreeReview.jsx`
- `src/validation/wizardSchema.js`
- `src/index.css`

## Run

```bash
npm.cmd install
npm.cmd run dev
```

## Build

```bash
npm.cmd run lint
npm.cmd run build
```
