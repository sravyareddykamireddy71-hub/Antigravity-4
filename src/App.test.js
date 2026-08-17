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
  const headingElement = screen.getByText(/Two Years of Us/i);
  expect(headingElement).toBeInTheDocument();
});
