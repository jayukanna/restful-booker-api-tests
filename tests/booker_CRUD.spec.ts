import { test, expect } from '@playwright/test';

test('Test Covering all four CRUD operations', async ({ request }) => {

    /* Get  a Token */

    const tokenResponse = await request.post('/auth',
        {
            data: {
                username: 'admin',
                password: 'password123'
            }
        });

    expect(tokenResponse.status()).toBe(200);
    const tokenBody = await tokenResponse.json();
    expect(tokenBody.token).toBeTruthy();

    /* Create a new booking */

    const createBooking = await request.post('/booking',
        {
            data:
            {
                firstname: 'Maha',
                lastname: 'Lakshmi',
                totalprice: 150,
                depositpaid: true,
                bookingdates: {
                    checkin: '2027-01-01',
                    checkout: '2027-01-03'
                },
                additionalneeds: 'Breakfast and Lunch'
            }

        });

    expect(createBooking.status()).toBe(200);
    const createBookingBody = await createBooking.json();
    console.log(createBookingBody);
    

    /* Get the Booking ID and verify the firstname */
    const bookingId = createBookingBody.bookingid;
    console.log(`Booking ID: ${bookingId}`);
    expect(bookingId).toBeGreaterThan(0);

    const getBookingDetails = await request.get(`/booking/${bookingId}`);
    expect(getBookingDetails.status()).toBe(200);
    const NewBookingDetailsBody = await getBookingDetails.json();

    
expect(NewBookingDetailsBody.firstname).toBe('Maha');

    /* Update the newly created booking */

    const updateBooking = await request.put(`/booking/${bookingId}`,
        {
            headers: { Cookie: `token=${tokenBody.token}` },
            data: {
                firstname: 'John',
                lastname: 'Grimms',
                totalprice: 151,
                depositpaid: true,
                bookingdates: {
                    checkin: '2027-01-01',
                    checkout: '2027-01-03'
                },
                additionalneeds: 'Breakfast Only'
            }
        }

    )

    expect(updateBooking.status()).toBe(200);

    const getBookingDetailsAfterUpdate = await request.get(`/booking/${bookingId}`);
    expect(getBookingDetailsAfterUpdate.status()).toBe(200);
    const UpdateBookingDetailsBody = await getBookingDetailsAfterUpdate.json();

    expect(UpdateBookingDetailsBody.firstname).toBe('John');

    /* Delete the updated booking id */


    const DeleteBody = await request.delete(`/booking/${bookingId}`,
        {headers: { Cookie: `token=${tokenBody.token}` }}
    );

    expect(DeleteBody.status()).toBe(201);

    const getBookingDetailsAfterDelete = await request.get(`/booking/${bookingId}`);
    expect(getBookingDetailsAfterDelete.status()).toBe(404);


});