import { test, expect } from '@playwright/test';

test('Creating Booking Id', async ({ request }) => {

    /* Post - Creation of new booking Details */

    const response = await request.post('/booking',
        {
            data:
            {
                firstname: 'Pedro',
                lastname: 'Brownnie',
                totalprice: 111,
                depositpaid: true,
                bookingdates: {
                    checkin: '2026-01-01',
                    checkout: '2026-01-03'
                },
                additionalneeds: 'Breakfast'
            }

        });

        expect(response.status()).toBe(200);
        const body = await response.json();
        console.log(body);

        /* Verifying if the booking Id has been created and the firstname is correct */
        expect(body.bookingid).toBeTruthy();
        expect(body.booking.firstname).toBe('Pedro');


        const bookingId = body.bookingid;
        console.log(`Booking ID: ${bookingId}`);

        const getResponse = await request.get(`/booking/${bookingId}`);
        expect(getResponse.status()).toBe(200);

        console.log(`Get Booking Response: ${await getResponse.text()}`);

        const getBody = await getResponse.json();
        expect(getBody.firstname).toBe('Pedro');

});