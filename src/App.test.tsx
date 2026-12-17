import { render, screen } from '@testing-library/react';
import App from './App';

beforeAll(() => {
  // Helpers normally provided by public/assets/js/portfolio.js
  const w = window as any;
  w.isDarkTheme = () => false;
  w.toggleTheme = () => {};
  w.populateThemeSwitcherIcon = () => {};
  w.toggleSidebarMenu = () => {};
  w.handleSkillTabButtonClick = () => {};
  w.showFirstSkillTab = () => {};
  w.initializePortfolioTabs = () => {};
});

test('renders the portfolio owner name', () => {
  render(<App />);
  expect(screen.getAllByText(/Shiam Hossain/i).length).toBeGreaterThan(0);
});
