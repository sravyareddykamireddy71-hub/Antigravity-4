import { render, screen } from '@testing-library/react';
import App from './App';

// Mock IntersectionObserver for test environment
beforeEach(() => {
  window.IntersectionObserver = jest.fn().mockImplementation(() => ({
    observe: () => null,
    unobserve: () => null,
    disconnect: () => null,
  }));
});

test('renders anniversary celebration elements', () => {
  render(<App />);
  const elements = screen.getAllByText(/Two Years of Us/i);
  expect(elements.length).toBeGreaterThan(0);
});
