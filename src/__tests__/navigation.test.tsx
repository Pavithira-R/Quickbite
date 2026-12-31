import { act, fireEvent, renderRouter, screen, testRouter } from 'expo-router/testing-library';

// The icon fonts can't be loaded in tests, and navigation doesn't depend on them
jest.mock('@expo/vector-icons', () => ({ Ionicons: 'Ionicons' }));

const signInAsGuest = () => fireEvent.press(screen.getByText('Browse as guest'));

const placeOrder = () => {
  fireEvent.press(screen.getByText('Checkout'));
  fireEvent.press(screen.getByText(/Pay & Place Order/));
  act(() => jest.advanceTimersByTime(600));
};

describe('signed out', () => {
  it.each(['/menu', '/item/m4', '/checkout'])('sends %s to the welcome screen', (initialUrl) => {
    renderRouter('./src/app', { initialUrl });
    expect(screen).toHavePathname('/');
    expect(screen.getByText('Get Started')).toBeOnTheScreen();
  });

  it('opens the login screen and signs in to the menu', () => {
    renderRouter('./src/app');
    fireEvent.press(screen.getByText('Get Started'));
    expect(screen).toHavePathname('/login');

    fireEvent.changeText(screen.getByPlaceholderText(/CS-2024-0001/), 'CS-2024-0001');
    fireEvent.changeText(screen.getByPlaceholderText('Enter password'), 'campuspass');
    fireEvent.press(screen.getByText('Sign in'));
    expect(screen).toHavePathname('/menu');
  });
});

describe('signed in', () => {
  beforeEach(() => {
    renderRouter('./src/app');
    signInAsGuest();
  });

  it('switches tabs from the bottom bar', () => {
    fireEvent.press(screen.getByText('Tracker'));
    expect(screen).toHavePathname('/orders');
    expect(screen.getByText('No orders yet')).toBeOnTheScreen();
  });

  it('opens the dish that was tapped, without the bottom bar', () => {
    fireEvent.press(screen.getByText('Chicken Kottu'));
    expect(screen).toHavePathname('/item/m4');
    expect(screen.getByText(/Chopped godamba roti/)).toBeOnTheScreen();
    expect(screen.queryByText('Tracker')).not.toBeOnTheScreen();
  });

  it('opens a dish from its address', () => {
    testRouter.push('/item/b2');
    expect(screen.getByText(/Strong Ceylon tea/)).toBeOnTheScreen();
  });

  it('shows a message for a dish or order that does not exist', () => {
    testRouter.push('/item/unknown');
    expect(screen.getByText('Menu item not found.')).toBeOnTheScreen();
    testRouter.push('/order/unknown');
    expect(screen.getByText('Order not found.')).toBeOnTheScreen();
  });

  it('closes checkout when another tab is opened from the header', () => {
    fireEvent.press(screen.getByLabelText('Add Chicken Kottu to cart'));
    fireEvent.press(screen.getByLabelText('Shopping Cart'));
    fireEvent.press(screen.getByText('Checkout'));
    fireEvent.press(screen.getByLabelText('User Profile'));
    expect(screen).toHavePathname('/profile');
    expect(screen.getByText('Tracker')).toBeOnTheScreen();
  });

  it('cannot go back to checkout after placing an order', () => {
    fireEvent.press(screen.getByLabelText('Add Milk Tea to cart'));
    fireEvent.press(screen.getByLabelText('Shopping Cart'));
    placeOrder();
    expect(screen.getByText('Order placed')).toBeOnTheScreen();
    testRouter.back('/cart');
    expect(screen.getByText('Your cart is empty')).toBeOnTheScreen();
  });

  it('cancels the order when leaving checkout before it goes through', () => {
    fireEvent.press(screen.getByLabelText('Add Milk Tea to cart'));
    fireEvent.press(screen.getByLabelText('Shopping Cart'));
    fireEvent.press(screen.getByText('Checkout'));
    fireEvent.press(screen.getByText(/Pay & Place Order/));
    fireEvent.press(screen.getByLabelText('Go back'));
    act(() => jest.advanceTimersByTime(600));
    expect(screen).toHavePathname('/cart');
    expect(screen.queryByText('Your cart is empty')).not.toBeOnTheScreen();
  });

  it('returns to the welcome screen and clears the cart after signing out', () => {
    fireEvent.press(screen.getByLabelText('Add Milk Tea to cart'));
    fireEvent.press(screen.getByLabelText('User Profile'));
    fireEvent.press(screen.getByText('Sign out'));
    expect(screen).toHavePathname('/');

    signInAsGuest();
    fireEvent.press(screen.getByLabelText('Shopping Cart'));
    expect(screen.getByText('Your cart is empty')).toBeOnTheScreen();
  });
});
