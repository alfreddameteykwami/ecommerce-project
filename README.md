<div align="center">

<h1>NØVA</h1>
<p><strong>Objects for everyday living.</strong></p>
<p>A tech and lifestyle accessories store, built from scratch with HTML, CSS and JavaScript, with real Paystack test-mode checkout.</p>

<p>
  <a href="https://github.com/alfreddameteykwami/ecommerce-project"><strong>View repository</strong></a>
  &nbsp;|&nbsp;
  <a href="https://github.com/alfreddameteykwami/ecommerce-project/issues">Report a bug</a>
</p>

<p>
  <img src="https://img.shields.io/badge/HTML5-111111?style=flat-square&logo=html5&logoColor=E34F26" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-111111?style=flat-square&logo=css3&logoColor=1572B6" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-111111?style=flat-square&logo=javascript&logoColor=F7DF1E" alt="JavaScript">
  <img src="https://img.shields.io/badge/Paystack-111111?style=flat-square&logo=paystack&logoColor=00C3F7" alt="Paystack">
  <img src="https://img.shields.io/badge/Status-Complete-111111?style=flat-square" alt="Status">
</p>

</div>

---

## Table of contents

- [About the project](#about-the-project)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Project structure](#project-structure)
- [Getting started](#getting-started)
- [Testing Paystack payments](#testing-paystack-payments)
- [What I learned](#what-i-learned)
- [Known limitations](#known-limitations)
- [Future improvements](#future-improvements)
- [Author](#author)

---

## About the project

NØVA is a frontend e-commerce store, built as my final project for my frontend development training. I wanted to show that I can take a project from an empty folder to something that works from start to finish.

There is no framework and no backend. Everything is plain HTML, CSS and JavaScript: browsing products, filtering by collection, managing a cart, filling in a checkout form and paying through Paystack in test mode.

I focused on the details that make a store feel real: a clean editorial layout, a cart that remembers what you added, forms that explain what went wrong, and a payment flow that actually talks to Paystack.

---

## Features

**Shopping experience**
- Product grid with category filters (Audio, Power, Desk, Carry)
- Product detail popup with description and specifications
- Collection tiles that jump straight to the matching products
- Responsive layout, from small phones to wide desktops

**Cart**
- Slide-in cart drawer
- Increase, decrease and remove items
- Cart is saved in the browser, so it survives a page refresh
- Live subtotal and cart count

**Checkout**
- Contact and delivery form with validation, including Ghana phone number format
- Order summary with delivery fee logic: free over GH&#8373;1,500, otherwise GH&#8373;30
- Real Paystack checkout in test mode, where the customer chooses a payment method such as card or mobile money
- Order confirmation page showing the payment reference

**Code quality**
- Inline SVG icon sprite, so there are no icon libraries to load
- Image placeholders that fall back gracefully if a photo is missing
- Clear separation of structure (HTML), styling (CSS) and logic (JavaScript)

---

## Tech stack

<p>
  <a href="https://developer.mozilla.org/en-US/docs/Web/HTML"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" alt="HTML5" width="48" height="48"></a>
  &nbsp;&nbsp;
  <a href="https://developer.mozilla.org/en-US/docs/Web/CSS"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" alt="CSS3" width="48" height="48"></a>
  &nbsp;&nbsp;
  <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" alt="JavaScript" width="48" height="48"></a>
  &nbsp;&nbsp;
  <a href="https://git-scm.com"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" alt="Git" width="48" height="48"></a>
  &nbsp;&nbsp;
  <a href="https://code.visualstudio.com"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" alt="VS Code" width="48" height="48"></a>
</p>

| Area | Tools |
|------|-------|
| Structure | HTML5 |
| Styling | CSS3 (custom properties, Grid, Flexbox) |
| Logic | Vanilla JavaScript (ES6+) |
| Payments | <a href="https://paystack.com/docs/developer-tools/inlinejs/">Paystack InlineJS (V2)</a>, test mode |

---

## Project structure

```
frontend-project/
├── index.html            # Page structure and icon sprite
├── css/
│   └── style.css         # All styling and responsive rules
├── js/
│   └── main.js           # Products, cart, checkout and Paystack logic
├── images/
│   ├── hero.jpg
│   ├── story.jpg
│   ├── collection-audio.jpg
│   ├── collection-carry.jpg
│   ├── collection-desk.jpg
│   ├── collection-power.jpg
│   └── products/         # One photo per product
│       ├── arc-earbuds.jpg
│       ├── form-keyboard.jpg
│       ├── halo-charger.jpg
│       ├── loom-deskmat.jpg
│       ├── mono-sleeve.jpg
│       ├── orbit-organiser.jpg
│       ├── pebble-mouse.jpg
│       ├── slate-powerbank.jpg
│       ├── tide-speaker.jpg
│       └── void-backpack.jpg
└── README.md
```

---

## Getting started

You do not need to install anything.

**1. Clone the repository**

```bash
git clone https://github.com/alfreddameteykwami/ecommerce-project.git
cd ecommerce-project
```

Or download it as a ZIP from the green **Code** button on GitHub, then unzip it.

**2. Add your Paystack test public key**

Open `js/main.js` and replace the placeholder at the top:

```js
const PAYSTACK_PUBLIC_KEY = "pk_test_your_key_here";
```

You can find your key in your <a href="https://dashboard.paystack.com/#/settings/developers">Paystack Dashboard</a> with test mode switched on. Only use the public key (`pk_test_...`) in this project, never the secret key.

**3. Run it**

Open the folder in VS Code and start it with the <a href="https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer">Live Server</a> extension. Running it through a local server matters, because the Paystack popup does not behave reliably when you open the file directly.

---

## Testing Paystack payments

The project runs in Paystack test mode, so no real money moves. Use these details from the <a href="https://paystack.com/docs/payments/test-payments/">Paystack test payments guide</a>:

| Method | Details |
|--------|---------|
| Card | `4084 0840 8408 4081`, CVV `408`, any future expiry date |
| Mobile money (MTN) | `055 123 4987`, no PIN or OTP needed |

If the popup returns a `400` error, the usual causes are a wrong public key, or a currency that your Paystack account does not support. Check the `CURRENCY` value in `js/main.js`.

---

## What I learned

- Structuring a larger project so the HTML, CSS and JavaScript each stay readable
- Managing state (the cart) in plain JavaScript and saving it with `localStorage`
- Building and validating forms without a library
- Reading real error messages in the browser console and Network tab to debug a failing API request
- How an online payment flow works, from the customer clicking pay to getting a transaction reference back
- Designing a layout that holds up on both mobile and desktop

---

## Known limitations

This is a frontend-only project, so a few things are intentionally out of scope:

- **No payment verification.** In a production store, the transaction reference would be verified on a server using Paystack's verify endpoint before an order is marked as paid. Without a backend, the success page simply trusts the popup.
- **No database or user accounts.** Orders are not stored anywhere.
- **Product data lives in `js/main.js`.** A real store would load it from an API.

---

## Future improvements

- [ ] Node.js backend for payment verification and order storage
- [ ] User accounts and order history
- [ ] Search and sort for products
- [ ] Product reviews
- [ ] Zoomable product images

---

## Author

<p>
  <strong>Alfred</strong><br>
  Software Developer
</p>

<p>
  <a href="https://github.com/alfreddameteykwami"><img src="https://img.shields.io/badge/GitHub-111111?style=flat-square&logo=github&logoColor=white" alt="GitHub"></a>
  <a href="https://www.linkedin.com/in/alfreddameteykwami"><img src="https://img.shields.io/badge/LinkedIn-111111?style=flat-square&logo=linkedin&logoColor=0A66C2" alt="LinkedIn"></a>
</p>

<p align="center">
  <sub>Built with care as part of my frontend development journey.</sub>
</p>