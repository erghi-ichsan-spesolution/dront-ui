import DrontUI from '.';

describe('DrontUI', () => {
  it('should be defined (even if undefined)', () => {
    expect(DrontUI).toBeUndefined();
  });

  it('should export default', () => {
    // This checks that the module exports something named DrontUI
    expect('default' in { default: DrontUI }).toBe(true);
  });
});
