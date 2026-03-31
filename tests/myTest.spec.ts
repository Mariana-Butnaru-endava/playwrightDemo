import {test, expect, Locator} from '@playwright/test';

test('should have title', async ({page}) => {
  await page.goto('https://askomdch.com/');
  let titlu:string = await page.title();
  console.log("titlu: " + titlu);
  await expect(page).toHaveTitle('AskOmDch – Become a Selenium automation expert!');
  //await expect(page.getByTitle("AskOmDch – Become a Selenium automation expert!")).toBeVisible();
});

test('verify locators', async ({page}) => {
  await page.goto('https://demo.nopcommerce.com/');
  
  const logo:Locator = page.getByAltText('nopCommerce demo store')
  await expect(logo).toBeVisible();
  const text:Locator = page.getByText('Welcome to our store');
  await expect(text).toBeVisible();
  const links:Locator = page.getByRole('link', {name: 'Register'});
  await links.click();
  await expect(page.getByRole('heading', {name: 'Register'})).toBeVisible();
  
  const sexMaleLocator:Locator = page.locator('#gender-male');
  //expect(sexLocator).not.toBeChecked();
  expect(await sexMaleLocator.isChecked()).toBe(false);

  const sexFemaleLocator:Locator = page.locator('#gender-female');
  expect(await sexFemaleLocator.isChecked()).toBe(false); 
  sexFemaleLocator.check();
  expect(sexFemaleLocator).toBeChecked();

  const firstName:Locator = page.getByLabel('First name');
  await firstName.fill('Ioana');

  const nameValue:string = await firstName.inputValue();
  console.log("name: " + nameValue);
  expect(nameValue).toBe('Ioana');

  const lastName:Locator = page.getByLabel('Last name');
  await lastName.fill('Darc');
  const lastNameValue:string = await lastName.inputValue();
  console.log("lastName: " + lastNameValue);
  expect(lastNameValue).toBe('Darc');

  await page.getByLabel('Email:', { exact: true }).fill('john.doe@example.com');
  await page.getByPlaceholder('Search store').fill('laptop');

  const newsLetterLocator:Locator = page.getByLabel('Newsletter');
  expect(await newsLetterLocator.isChecked()).toBe(true);
  newsLetterLocator.uncheck();
  expect(newsLetterLocator).not.toBeChecked();

  await page.getByText('Password:', { exact: true }).fill('Password123!');
  await page.getByText('Confirm password:').fill('Password123!');
  await page.getByRole('button', {name: 'Register'}).click();
  await expect(page.getByText('Your registration completed')).toBeVisible();
  //page.getByTestId('search-input').fill('laptop');
  //await page.waitForTimeout(5000);

});

test('verify books', async ({page}) => {
  await page.goto('https://demo.nopcommerce.com/');
  const booksLocator:Locator = page.getByRole('button', {name: 'Books'});
  await booksLocator.click();
  await expect(page.getByRole('heading', {name: 'Books'})).toBeVisible();

  const booksPerPage:Locator = page.locator("#products-pagesize");
  await booksPerPage.selectOption('3');
  expect(await booksPerPage.inputValue()).toBe('3');

  const products:Locator = page.locator('.product-title');
  await expect(products).toHaveCount(3);
  //products
  //products.locator // pentru a cauta in interiorul locatorului products
  const bookTitles:String[] = (await products.allTextContents()).map(title => title.trim());
  expect(bookTitles).toContain('Fahrenheit 451 by Ray Bradbury');
  expect(bookTitles.sort()).toEqual(bookTitles);

  for(let i = 0; i < bookTitles.length; i++) {
    console.log("bookTitle: " + bookTitles[i]);
  }
  
});
