import { fireEvent, render, screen } from '@testing-library/react'
import { expect, it, vi } from 'vitest'
import App from './App'

it('shows the message from the API and counts clicks', async () => {
  vi.stubGlobal(
    'fetch',
    vi.fn(() => Promise.resolve(Response.json({ message: 'Hello from the API' }))),
  )
  render(<App />)
  expect(await screen.findByText('Hello from the API')).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: 'Count is 0' }))
  expect(screen.getByRole('button', { name: 'Count is 1' })).toBeTruthy()
  vi.unstubAllGlobals()
})
