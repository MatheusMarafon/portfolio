import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Terminal from '../components/Terminal';
import { profile } from '../data/profile';

const type = (text) => {
  const input = screen.getByLabelText('Comando');
  fireEvent.change(input, { target: { value: text } });
  fireEvent.keyDown(input, { key: 'Enter' });
};

describe('Terminal', () => {
  it('responde ao comando about com os dados do perfil', () => {
    render(<Terminal isOpen onClose={vi.fn()} />);
    type('about');
    expect(screen.getByText(new RegExp(profile.name))).toBeTruthy();
  });

  it('avisa quando o comando não existe', () => {
    render(<Terminal isOpen onClose={vi.fn()} />);
    type('xyz');
    expect(screen.getByText(/comando não encontrado: xyz/)).toBeTruthy();
  });

  it('fecha pelo botão', () => {
    const onClose = vi.fn();
    render(<Terminal isOpen onClose={onClose} />);
    fireEvent.click(screen.getByLabelText('Fechar terminal'));
    expect(onClose).toHaveBeenCalled();
  });
});
