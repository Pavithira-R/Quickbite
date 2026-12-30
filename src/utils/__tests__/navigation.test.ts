import { popScreen, pushScreen, ScreenStack } from '../navigation';

describe('navigation stack', () => {
  it('resets the stack on Login and Home', () => {
    expect(pushScreen([{ screen: 'Splash' }], 'Login')).toEqual([
      { screen: 'Login', params: undefined },
    ]);
    expect(pushScreen([{ screen: 'Cart' }, { screen: 'Checkout' }], 'Home')).toEqual([
      { screen: 'Home', params: undefined },
    ]);
  });

  it('pushes other screens and pops back to the previous one', () => {
    let stack: ScreenStack = [{ screen: 'Home' }];
    stack = pushScreen(stack, 'ItemDetail');
    stack = pushScreen(stack, 'Cart');
    expect(stack.map((s) => s.screen)).toEqual(['Home', 'ItemDetail', 'Cart']);
    expect(popScreen(stack).map((s) => s.screen)).toEqual(['Home', 'ItemDetail']);
  });

  it('falls back to Home when popping the last screen', () => {
    expect(popScreen([{ screen: 'Cart' }])).toEqual([{ screen: 'Home' }]);
  });
});
