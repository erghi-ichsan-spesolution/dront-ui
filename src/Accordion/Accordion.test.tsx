import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Accordion from '.';

const list = [
  { title: 'Item 1', detail: 'Detail 1', actions: <button>Action 1</button> },
  { title: 'Item 2', detail: 'Detail 2' }
];

describe('Accordion', () => {
  it('renders the list and container test id', () => {
    render(<Accordion list={list} />);
    expect(screen.getByTestId('Accordion')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Item 1/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Item 2/i })).toBeInTheDocument();
  });

  it('expands and collapses on summary click', async () => {
    render(<Accordion list={list} />);
    const user = userEvent.setup();
    const summary = screen.getByRole('button', { name: /Item 1/i });

    expect(summary).toHaveAttribute('aria-expanded', 'false');

    // Simulate expand
    await user.click(summary);
    expect(summary).toHaveAttribute('aria-expanded', 'true');

    // Simulate collapse
    await user.click(summary);
    expect(summary).toHaveAttribute('aria-expanded', 'false');
  });

  it('renders actions only when provided', () => {
    render(<Accordion list={list} />);
    expect(screen.getByText('Action 1')).toBeInTheDocument();
    expect(screen.queryByText('Action 2')).not.toBeInTheDocument();
  });

  it('sets proper ids and aria-controls when id prop is provided', () => {
    render(<Accordion id="custom" list={list} />);
    const first = screen.getByRole('button', { name: /Item 1/i });

    expect(first).toHaveAttribute('id', 'panel-custom-1-header');
    expect(first).toHaveAttribute('aria-controls', 'panel-custom-1-content');
  });

  it('does not expand when disabled via accordion prop', () => {
    render(<Accordion list={list} accordion={{ disabled: true }} />);
    const first = screen.getByRole('button', { name: /Item 1/i });

    expect(first).toHaveAttribute('aria-expanded', 'false');
    expect(first).toHaveClass('Mui-disabled');
  });
});
