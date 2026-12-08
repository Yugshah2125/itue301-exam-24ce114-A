const parcelEvents = require('../events/parcelEvents');

parcelEvents.on('parcel-booked', async ({ trackingId, destinationCity, customerEmail }) => {
  try {
    console.log(
      `[NOTIFY] start ${new Date().toISOString()} - Parcel ${trackingId} to ${destinationCity} for ${customerEmail}`
    );

    await new Promise((resolve) => setTimeout(resolve, 2000));

    console.log(
      `[NOTIFY] done ${new Date().toISOString()} - SMS sent for ${trackingId}`
    );
  } catch (error) {
    console.error(`[NOTIFY] error ${new Date().toISOString()} - ${error.message}`);
  }
});
