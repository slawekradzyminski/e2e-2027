import { test } from '@e2e-dev/web';
import { expect } from 'e2e';
import type { LoginDto } from '../../types/auth';
import { ADMIN_PASSWORD, ADMIN_USERNAME } from '../../test-config';

const LOGIN_URL = '/login';
const REGISTER_URL = '/register';

test.describe('Login UI tests', () => {
  test.beforeEach(async ({ screen }) => {
    await screen.navigate(LOGIN_URL);
  });

  test('should successfully login with valid credentials', async ({ screen }) => {
    // given
    const credentials: LoginDto = {
      username: ADMIN_USERNAME,
      password: ADMIN_PASSWORD
    };

    // when
    await screen.getByRole('textbox', 'Username').fill(credentials.username);
    await screen.getByRole('textbox', 'Password').fill(credentials.password);
    await screen.getByTestId('login-submit-button').click();

    // then
    await expect(screen).not.toHaveURL(LOGIN_URL);
  });

  test('should show error for empty password', async ({ screen }) => {
    // given
    const credentials = {
      username: ADMIN_USERNAME,
      password: ''
    };

    // when
    await screen.getByRole('textbox', 'Username').fill(credentials.username);
    await screen.getByRole('textbox', 'Password').fill(credentials.password);
    await screen.getByTestId('login-submit-button').click();

    // then
    await expect(screen).toHaveURL(LOGIN_URL);
  });

  test('should show error for invalid credentials', async ({ screen }) => {
    // given
    const credentials: LoginDto = {
      username: 'invaliduser',
      password: 'invalidpassword'
    };

    // when
    await screen.getByRole('textbox', 'Username').fill(credentials.username);
    await screen.getByRole('textbox', 'Password').fill(credentials.password);
    await screen.getByTestId('login-submit-button').click();

    // then
    await expect(screen).toHaveURL(LOGIN_URL);
  });

  test('should navigate to register page when register button is clicked', async ({ screen }) => {
    // given
    // when
    await screen.getByRole('button', 'Register').click();

    // then
    await expect(screen).toHaveURL(REGISTER_URL);
  });

  test('should navigate to register page when register link is clicked', async ({ screen }) => {
    // given
    // when
    await screen.getByRole('link', 'Register').click();

    // then
    await expect(screen).toHaveURL(REGISTER_URL);
  });

  test('should have proper form validation for short username', async ({ screen }) => {
    // given
    const credentials = {
      username: 'abc',
      password: ADMIN_PASSWORD
    };

    // when
    await screen.getByRole('textbox', 'Username').fill(credentials.username);
    await screen.getByRole('textbox', 'Password').fill(credentials.password);
    await screen.getByTestId('login-submit-button').click();

    // then
    await expect(screen).toHaveURL(LOGIN_URL);
  });
});
