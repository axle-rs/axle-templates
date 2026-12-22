import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import App from './App'

it('counts clicks', () => {
  render(<App />)
  fireEvent.click(screen.getByRole('button', { name: 'Count is 0' }))
  expect(screen.getByRole('button', { name: 'Count is 1' })).toBeTruthy()
})
