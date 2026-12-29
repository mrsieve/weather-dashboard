import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import SearchBar from './SearchBar'

describe('SearchBar component', () => {
  it('renders input with placeholder', () => {
    render(<SearchBar value="" onChange={vi.fn()} />)
    expect(
      screen.getByPlaceholderText(/Search city/i)
    ).toBeInTheDocument()
  })

  it('calls onChange when typing', () => {
    const onChange = vi.fn()
    render(<SearchBar value="" onChange={onChange} />)
    const input = screen.getByPlaceholderText(/Search city/i)
    fireEvent.change(input, { target: { value: 'Tokyo' } })
    expect(onChange).toHaveBeenCalledWith('Tokyo')
  })
})
