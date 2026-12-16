'use client';

export default function PrintButton({ label = 'Imprimir / Salvar em PDF', className = 'btn' }) {
  return (
    <button type="button" className={className} onClick={() => window.print()}>
      {label}
    </button>
  );
}
