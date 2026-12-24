import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

// Smoke test: verifies App mounts and renders the expected "Learn React" link.
test('renders learn react link', () => {
  render(<App />);
  // Case-insensitive text query; throws if zero or multiple matches are found.
  const linkElement = screen.getByText(/learn react/i);
  // jest-dom matcher asserting the element is attached to the document.
  expect(linkElement).toBeInTheDocument();
});

describe('counter', () => {
  test('starts at zero', () => {
    render(<App />);
    expect(screen.getByText('Count: 0')).toBeInTheDocument();
  });

  test('increments on each click', () => {
    render(<App />);

    const increment = screen.getByRole('button', { name: /increment/i });
    userEvent.click(increment);
    expect(screen.getByText('Count: 1')).toBeInTheDocument();

    userEvent.click(increment);
    expect(screen.getByText('Count: 2')).toBeInTheDocument();
  });

  test('decrements on each click, including below zero', () => {
    render(<App />);

    const decrement = screen.getByRole('button', { name: /decrement/i });
    userEvent.click(decrement);
    expect(screen.getByText('Count: -1')).toBeInTheDocument();

    userEvent.click(decrement);
    expect(screen.getByText('Count: -2')).toBeInTheDocument();
  });

  test('increment and decrement cancel out', () => {
    render(<App />);

    userEvent.click(screen.getByRole('button', { name: /increment/i }));
    userEvent.click(screen.getByRole('button', { name: /increment/i }));
    userEvent.click(screen.getByRole('button', { name: /decrement/i }));

    expect(screen.getByText('Count: 1')).toBeInTheDocument();
  });
});
