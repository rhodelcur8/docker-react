import { render, screen } from '@testing-library/react';
import App from './App';

// Smoke test: verifies App mounts and renders the expected "Learn React" link.
test('renders learn react link', () => {
  render(<App />);
  // Case-insensitive text query; throws if zero or multiple matches are found.
  const linkElement = screen.getByText(/learn react/i);
  // jest-dom matcher asserting the element is attached to the document.
  expect(linkElement).toBeInTheDocument();
});
