<div align="center">

<img src="public/logo192.png" alt="" width="88" />

# Shop.io

**An online shop for fashion, laptops, phones, headphones and electronics,<br />with a full admin panel.**

[**Live website**](https://shopio.onrender.com/) · [Portfolio](https://sunnymallick.vercel.app/) · [LinkedIn](https://www.linkedin.com/in/thesunnymallick/)

</div>

![Shop.io home page](screenshots/home.webp)

I started Shop.io in 2023 with Create React App. In December 2026 I redesigned every page, moved it to Vite and Tailwind CSS, and made it faster: the first download went from 466 KB to about 180 KB of code.

## Features

**For customers**

- Create an account with email and password or with Google, and reset a forgotten password
- Search that shows products while you type
- Filter by category, brand and price, and sort the results
- Cart, checkout, and payment by card (Stripe) or cash on delivery
- Follow each order from placed to delivered, and review the products
- Works on phones, tablets and computers

**For the shop owner**

- Dashboard with earnings, visitors by day, orders by status and low stock
- Add, edit and delete products, with photo upload
- See all orders and change their status
- See all users, with their orders and how much they spent

**Behind the scenes**

- The server takes prices from the database, so nobody can change the total in the browser
- Database rules let customers see only their own orders
- Page titles, a sitemap and product data for Google
- Photos in several sizes, and pages that load only when they are opened

## Screenshots

The people, orders and visitor numbers in these pictures are made up.

| | |
|---|---|
| ![Shop by category](screenshots/home-categories.webp) | ![All products with filters](screenshots/products.webp) |
| ![Product page](screenshots/product.webp) | ![Search](screenshots/search.webp) |
| ![Cart](screenshots/cart.webp) | ![Checkout](screenshots/checkout.webp) |
| ![My orders](screenshots/my-orders.webp) | ![Order details](screenshots/order-details.webp) |
| ![Log in](screenshots/login.webp) | ![About page](screenshots/about.webp) |

### On a phone

![Home, products, product, cart and dashboard on a phone](screenshots/phone.webp)

### Admin panel

![Admin dashboard](screenshots/admin-dashboard.webp)

| | |
|---|---|
| ![Admin products](screenshots/admin-products.webp) | ![Admin orders](screenshots/admin-orders.webp) |
| ![Admin users](screenshots/admin-users.webp) | |

## Built with

| | |
|---|---|
| Website | React 18, React Router, Redux Toolkit, Tailwind CSS, Vite |
| Log in and database | Firebase Authentication and Cloud Firestore |
| Payment | Stripe, with a small Express server |
| Photos and messages | Cloudinary and EmailJS |

## Run it on your computer

You need [Node.js](https://nodejs.org/) 22 and free accounts at Firebase, Stripe, Cloudinary and EmailJS.

**1. Get the code**

```bash
git clone https://github.com/thesunnymallick/Shopio.git
cd Shopio
npm install
```

**2. Add your keys** in a new file named `.env`

```bash
# Website. Everyone can read these, so never put a secret key here
REACT_APP_FB_API_KEY=
REACT_APP_ADMIN_EMAIL=
REACT_APP_STRIPE_PK=
REACT_APP_CLOUDINARY_CLOUD_NAME=
REACT_APP_CLOUDINARY_UPLOAD_PRESET=
REACT_APP_MY_EMAILJS_SERVICE_ID=

# Server only. Keep it secret
STRIPE_PRIVATE_KEY=
```

`REACT_APP_ADMIN_EMAIL` is the account that can open the admin panel. The Cloudinary upload preset must be "unsigned".

**3. Use your own projects**

- **Firebase:** change the project details in `src/Firebase/config.js`, and the project name in `server.js` and `vite.config.mjs`.
- **Database rules:** put your admin email in `firestore.rules`, then publish the file in Firebase console → Firestore Database → Rules. Without these rules, customer data is not protected.
- **Payment server:** change `API` in `src/Pages/Payment/Payment.jsx` to `http://localhost:4242/create-payment-intent`.
- **EmailJS:** change the template and public key in `src/Pages/Contact/Contact.jsx`.

**4. Start it**

```bash
npm run start:frontend   # website, http://localhost:3000
npm run start:backend    # payment server, http://localhost:4242
```

## Put it online

`npm run build` makes the finished website in the `build` folder. Host that folder as a static site, and send every address to `index.html`. The payment server starts with `npm start`.

If your address is not `shopio.onrender.com`, change it in `src/utils/site.mjs`, `index.html` and `public/robots.txt`.

## Credits

Where the sample photos come from is in [photo-sources.md](photo-sources.md).

Made by [Sunny Mallick](https://sunnymallick.vercel.app/).
