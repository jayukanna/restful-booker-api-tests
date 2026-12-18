import {test,expect} from '@playwright/test';


test('Health Check - API', async ({request}) => {
const response = await request.get('https://restful-booker.herokuapp.com/ping');
expect(response.status()).toBe(201);
});

test ('Get Booking ID', async({request}) => {

const response = await request.get('https://restful-booker.herokuapp.com/booking');
expect(response.status()).toBe(200);

const body = await response.json();
console.log(body);

await expect(body.length).toBeGreaterThan(0);
})