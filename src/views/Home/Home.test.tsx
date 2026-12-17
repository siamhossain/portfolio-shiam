import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, test } from 'vitest';
import Home from './Home';

describe('Home page', () => {
    test('renders the portfolio owner name', () => {
        render(<Home/>);
        expect(screen.getAllByText(/Shiam Hossain/i).length).toBeGreaterThan(0);
    });

    test('theme toggle switches to dark mode and remembers it', async () => {
        const user = userEvent.setup();
        render(<Home/>);
        await user.click(screen.getByRole('button', {name: /switch to dark theme/i}));
        expect(document.documentElement).toHaveClass('dark');
        expect(localStorage.getItem('dark_theme')).toBe('1');
        expect(screen.getByRole('button', {name: /switch to light theme/i})).toBeInTheDocument();
    });

    test('skill tabs switch content', async () => {
        const user = userEvent.setup();
        render(<Home/>);
        expect(screen.queryByText('Prisma ORM')).not.toBeInTheDocument();
        await user.click(screen.getByRole('button', {name: 'Database'}));
        expect(screen.getByText('Prisma ORM')).toBeInTheDocument();
    });

    test('portfolio "All" tab shows every category', async () => {
        const user = userEvent.setup();
        render(<Home/>);
        expect(screen.queryByText('Tic Tac Toe')).not.toBeInTheDocument();
        await user.click(screen.getByRole('button', {name: 'All'}));
        expect(screen.getByText('Tic Tac Toe')).toBeInTheDocument();
    });

    test('mobile menu opens and closes', async () => {
        const user = userEvent.setup();
        const {container} = render(<Home/>);
        const sidebar = container.querySelector('.sidebar-container');
        await user.click(screen.getByRole('button', {name: /open menu/i}));
        expect(sidebar).toHaveClass('open');
        await user.click(screen.getByRole('button', {name: /close menu/i}));
        expect(sidebar).not.toHaveClass('open');
    });

    test('contact form falls back to the email app when no Formspree ID is set', async () => {
        const user = userEvent.setup();
        render(<Home/>);
        await user.type(screen.getByLabelText(/your name/i), 'Recruiter');
        await user.type(screen.getByLabelText(/your email/i), 'recruiter@example.com');
        await user.type(screen.getByLabelText(/message/i), 'We would like to talk.');
        await user.click(screen.getByRole('button', {name: /send message/i}));
        expect(screen.getByText(/email app should open/i)).toBeInTheDocument();
    });
});
