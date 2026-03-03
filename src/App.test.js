import { render, screen } from '@testing-library/react';
import App from './App';

test('renders AI Terminal', () => {
  render(<App />);
  const titleElement = screen.getByText(/AI TERMINAL/i);
  expect(titleElement).toBeInTheDocument();
});
