import { expect, test } from '@playwright/test';

const TURNSTILE_STUB = `
  document.querySelectorAll('.cf-turnstile').forEach((widget) => {
    const input = document.createElement('input');
    input.type = 'hidden';
    input.name = 'cf-turnstile-response';
    input.value = 'XXXX.DUMMY.TOKEN.XXXX';
    widget.append(input);
  });
`;

test.beforeEach(async ({ page }) => {
  await page.route('https://challenges.cloudflare.com/turnstile/**', (route) =>
    route.fulfill({ contentType: 'text/javascript', body: TURNSTILE_STUB }),
  );
});

test('home page renders every section with real content', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await Promise.all(
    ['fleet', 'locations', 'contact', 'about'].map((id) => expect(page.locator(`#${id}`)).toBeAttached()),
  );
  await expect(page).toHaveTitle(/.{10,}/);
});

test('every in-page nav link points to a section', async ({ page }) => {
  await page.goto('/');
  const hrefs = await page
    .locator('header nav[aria-label="Main"] a')
    .evaluateAll((links) => links.map((link) => link.getAttribute('href') ?? ''));
  expect(hrefs.length).toBeGreaterThan(0);
  await Promise.all(
    hrefs.filter((href) => href.startsWith('#')).map((href) => expect(page.locator(href)).toBeAttached()),
  );
});

test('specs opens the vehicle features dialog and close dismisses it', async ({ page }) => {
  await page.goto('/#fleet');
  await page.getByRole('button', { name: 'Specs for the 2024 4Runner TRD Pro' }).click();
  const dialog = page.getByRole('dialog', { name: 'Vehicle features' });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByText('Adaptive cruise control')).toBeVisible();
  await dialog.getByRole('button', { name: 'Close', exact: true }).last().click();
  await expect(dialog).toBeHidden();
});

test('instant book preselects that vehicle in the rental request form', async ({ page }) => {
  await page.goto('/');
  const card = page.locator('#fleet article').filter({ hasText: '2024 Bronco Badlands' });
  await card.getByRole('link', { name: 'Instant book' }).click();
  await expect(page).toHaveURL(/\?vehicle=bronco-badlands#contact$/);
  await expect(page.locator('#contact form').getByLabel('Vehicle')).toHaveValue('2024 Bronco Badlands');
});

test('rental request form shows field errors for invalid input', async ({ page }) => {
  await page.goto('/#contact');
  const form = page.locator('#contact form');
  await form.getByLabel('Name').fill('J');
  await form.getByLabel('Email address').fill('not-an-email');
  await form.getByRole('button', { name: 'Submit rental request' }).click();
  await expect(form.getByText('Please enter a valid email address')).toBeVisible();
  await expect(form.getByText('Please pick a date').first()).toBeVisible();
});

test('editing a field clears its error until the form is submitted again', async ({ page }) => {
  await page.goto('/#contact');
  const form = page.locator('#contact form');
  const submit = form.getByRole('button', { name: 'Submit rental request' });
  await form.getByLabel('Email address').fill('not-an-email');
  await submit.click();
  await expect(form.getByText('Please enter a valid email address')).toBeVisible();
  await expect(form.getByText('Please enter your name')).toBeVisible();

  await form.getByLabel('Email address').fill('still-not-an-email');
  await expect(form.getByText('Please enter a valid email address')).toBeHidden();
  await expect(form.getByLabel('Email address')).toHaveAttribute('aria-invalid', 'false');
  await expect(form.getByText('Please enter your name')).toBeVisible();

  await submit.click();
  await expect(form.getByText('Please enter a valid email address')).toBeVisible();
});

test('component gallery renders and is captured for review', async ({ page }, testInfo) => {
  await page.goto('/gallery');
  await expect(page.getByRole('heading', { name: 'Component Gallery' })).toBeVisible();
  const screenshot = await page.screenshot({ fullPage: true });
  await testInfo.attach(`gallery-${testInfo.project.name}`, { body: screenshot, contentType: 'image/png' });
});
