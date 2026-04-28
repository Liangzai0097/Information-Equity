import { render, screen } from '@/utils/test-utils';

describe('Mini Program Example Test Suite', () => {
  it('should render correctly', () => {
    render(<div>Test Component</div>);
    expect(screen.getByText('Test Component')).toBeInTheDocument();
  });

  it('should pass a basic assertion', () => {
    expect(1 + 1).toBe(2);
  });

  it('should work with async operations', async () => {
    const asyncFunction = () => Promise.resolve('async result');
    const result = await asyncFunction();
    expect(result).toBe('async result');
  });
});
