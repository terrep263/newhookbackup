import { render, screen, fireEvent } from "@testing-library/react";
import PreviewPage from "../app/preview/page";

describe("PreviewPage", () => {
  beforeEach(() => {
    sessionStorage.clear();
  });

  it("renders hero and questions", () => {
    render(<PreviewPage />);
    expect(screen.getByText(/Preview your Dating DNA/i)).toBeInTheDocument();
    expect(screen.getAllByRole('group').length).toBeGreaterThanOrEqual(3);
  });

  it("validates required questions", () => {
    render(<PreviewPage />);
    fireEvent.click(screen.getByRole('button', { name: /continue/i }));
    expect(screen.getByText(/Please answer all questions/i)).toBeInTheDocument();
  });

  it("persists to sessionStorage and shows insights after submit", () => {
    render(<PreviewPage />);
    // choose first option for each
    const radios = screen.getAllByRole('radio');
    // Pick one radio from each fieldset
    fireEvent.click(radios[0]);
    fireEvent.click(radios.find(r => (r as HTMLInputElement).name === 'q2')!);
    fireEvent.click(radios.find(r => (r as HTMLInputElement).name === 'q3')!);
    fireEvent.click(screen.getByRole('button', { name: /continue/i }));
    expect(screen.getByText(/Your mini‑report/i)).toBeInTheDocument();
    const raw = sessionStorage.getItem('mdd-preview-v1');
    expect(raw).toBeTruthy();
  });

  it("has CTA hrefs when env vars present", () => {
    (process as any).env.NEXT_PUBLIC_THRIVECART_SINGLE_URL_LIVE = 'https://example.com/single';
    (process as any).env.NEXT_PUBLIC_THRIVECART_COUPLES_URL_LIVE = 'https://example.com/couples';
    render(<PreviewPage />);
    const ctas = screen.getAllByRole('link', { name: /Unlock full 32/i });
    expect(ctas[0]).toHaveAttribute('href', 'https://example.com/single');
    expect(ctas[1]).toHaveAttribute('href', 'https://example.com/couples');
  });
});


