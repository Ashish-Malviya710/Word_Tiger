import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Word_Tiger navbar title', () => {
  render(<App />);
  const titleElement = screen.getByText(/Word_Tiger/i);
  expect(titleElement).toBeInTheDocument();
});
