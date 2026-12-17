import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

test('renders the portfolio owner name', () => {
  render(<App />);
  expect(screen.getAllByText(/Shiam Hossain/i).length).toBeGreaterThan(0);
});

test('theme toggle switches to dark mode and remembers it', () => {
  localStorage.clear();
  document.documentElement.classList.remove('dark');
  render(<App />);
  userEvent.click(screen.getByRole('button', { name: /switch to dark theme/i }));
  expect(document.documentElement).toHaveClass('dark');
  expect(localStorage.getItem('dark_theme')).toBe('1');
});

test('skill tabs switch content', () => {
  render(<App />);
  expect(screen.queryByText('Prisma ORM')).not.toBeInTheDocument();
  userEvent.click(screen.getByRole('button', { name: 'Database' }));
  expect(screen.getByText('Prisma ORM')).toBeInTheDocument();
});

test('portfolio "All" tab shows every category', () => {
  render(<App />);
  expect(screen.queryByText('Tic Tac Toe')).not.toBeInTheDocument();
  userEvent.click(screen.getByRole('button', { name: 'All' }));
  expect(screen.getByText('Tic Tac Toe')).toBeInTheDocument();
});

test('mobile menu opens and closes', () => {
  const { container } = render(<App />);
  const sidebar = container.querySelector('.sidebar-container');
  userEvent.click(screen.getByRole('button', { name: /open menu/i }));
  expect(sidebar).toHaveClass('open');
  userEvent.click(screen.getByRole('button', { name: /close menu/i }));
  expect(sidebar).not.toHaveClass('open');
});
