# Green Leaf — Restaurant Ordering PWA

A standalone restaurant ordering demo built with HTML, CSS, and vanilla JavaScript. It has no backend or server-framework dependency.

## Run with XAMPP

1. Copy the contents of `src/main/resources/static` into `C:\xampp\htdocs\green-leaf-restaurant`.
2. Start Apache from the XAMPP Control Panel.
3. Open `http://localhost/green-leaf-restaurant/`.

Use the site over `localhost` or HTTPS for the service worker and PWA install prompt. Opening the HTML directly as a `file://` URL does not enable PWA installation or offline caching.

## Try it on a phone

- To browse and place demo orders from your phone, serve the static folder on your Wi-Fi network and open the computer's network address on the phone.
- For a PWA install and reliable offline support on the phone, host the static folder over HTTPS.
- Orders, reservations, and order-status changes are saved in that browser's local storage. They are **not shared between different devices**. Open the customer app and Kitchen Board in the same browser on the same device to see the same saved orders.

## Demo limitations

- Checkout and reservations are local demonstrations; orders are not sent to a restaurant.
- No payment is charged, no real delivery rider is dispatched, and local order status is changed manually from the Kitchen Board.
- Menu data is bundled in `script.js`; cart, customer details, orders, and reservations are stored by the browser.
