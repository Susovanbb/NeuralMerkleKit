// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders NeuralMerkleKit title', () => {
    render(<App />);
    const titleElement = screen.getByText(/NeuralMerkleKit/i);
    expect(titleElement).toBeInTheDocument();
});
