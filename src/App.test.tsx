import { render, screen } from '@testing-library/react';
import App from './App';

test('affiche la page marketplace', () => {
  render(<App />);
  expect(screen.getByText('Explorer les annonces')).toBeInTheDocument();
});
