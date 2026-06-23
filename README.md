# E-Millenial Store

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Paystack](https://img.shields.io/badge/Paystack-00C3F7?style=flat&logo=paystack&logoColor=white)](https://paystack.com)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Status](https://img.shields.io/badge/Status-Active-success.svg)]()
[![Responsive](https://img.shields.io/badge/Responsive-Yes-blue.svg)]()

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Demo](#demo)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Configuration](#configuration)
- [Usage](#usage)
- [Responsive Design](#responsive-design)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

E-Millenial Store is a modern e-commerce web application designed to sell gadgets to millennials in Africa. It features a fully functional shopping cart system with quantity management, form validation, and integrated Paystack payment processing in test mode.

---

## Features

| Feature | Description |
|---------|-------------|
| Product Catalog | Grid-based product listing rendered dynamically from JavaScript |
| Cart System | Add/remove products with real-time UI updates |
| Quantity Management | Increment/decrement item quantities within the cart |
| Form Validation | Real-time input validation on blur for name, email, and phone |
| Payment Integration | Paystack checkout in test mode with callback handling |
| Order Summary | Post-payment summary modal with itemized purchase details |
| Responsive Layout | Mobile-first design that adapts from grid to stacked layout |
| Dynamic Pricing | Total amount recalculates on every cart modification |

---

## Demo

To run the project locally, open `index.html` in any modern web browser.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Markup | HTML5 |
| Styling | CSS3 (Grid, Flexbox, Media Queries) |
| Logic | Vanilla JavaScript (ES6+) |
| Payments | Paystack Inline JS |

---

## Project Structure

```
BUILDING-THE-E-MILLENIAL-STORE/
|-- Images/
|   |-- cart.svg
|   |-- check.svg
|   |-- EMS.svg
|   |-- heroImage.png
|   |-- heroImage.svg
|   |-- product1.png
|   |-- product2.png
|   |-- product3.png
|   |-- product4.png
|   |-- product5.png
|   |-- product6.png
|-- UI/
|   |-- EMS Landing page UI.png
|-- index.html
|-- style.css
|-- script.js
|-- README.md
```

| File | Purpose |
|------|---------|
| `index.html` | Main markup with all page sections and modal structures |
| `style.css` | Complete styling including responsive breakpoints |
| `script.js` | Application logic: cart, validation, payment, UI rendering |
| `Images/` | Product images, icons, and branding assets |
| `UI/` | Design reference screenshots |

---

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Edge, Safari)
- A code editor (VS Code, Sublime Text, or similar)
- Internet connection (required for Paystack SDK)
- A Paystack test account

### Installation

1. Clone the repository:

```bash
git clone https://github.com/<your-username>/BUILDING-THE-E-MILLENIAL-STORE.git
```

2. Navigate to the project directory:

```bash
cd BUILDING-THE-E-MILLENIAL-STORE
```

3. Open `index.html` in your browser or use a live server extension.

---

## Configuration

### Paystack Integration

To enable payment processing, update the public key in `script.js`:

```javascript
const handler = PaystackPop.setup({
    key: 'pk_test_your_actual_public_key_here',
    // ...
});
```

Obtain your test public key from the [Paystack Dashboard](https://dashboard.paystack.com/#/settings/developer) under Settings > API Keys & Webhooks.

> **Note:** The application uses test mode. No real transactions will be processed.

---

## Usage

### Adding Products to Cart

Click the "Add to Cart" button on any product card. The button text changes to "Remove from Cart" and the cart counter updates.

### Managing Cart Items

Open the cart modal by clicking the cart icon in the header. From there:

- Use **+** / **-** buttons to adjust quantity
- Click **Remove** to delete an item from the cart
- Item prices update dynamically based on quantity

### Checkout Process

1. Fill in the user details form (name, email, phone)
2. Click **Checkout** to initiate Paystack payment
3. Complete the transaction on the Paystack modal
4. View the order summary upon successful payment
5. Click **Ok** to reset the application state

### Form Validation Rules

| Field | Validation |
|-------|-----------|
| Name | Minimum 2 characters, required |
| Email | Valid email format (contains @, domain) |
| Phone | Exactly 11 digits |

---

## Responsive Design

| Viewport | Layout |
|----------|--------|
| Desktop (> 768px) | Products displayed in multi-column grid |
| Mobile (< 768px) | Products stacked in single column, navigation condensed |

The application uses CSS Grid with `auto-fill` and `minmax()` for fluid responsive behavior without JavaScript-based breakpoint detection.

---

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/your-feature`)
3. Commit your changes (`git commit -m "Add your feature"`)
4. Push to the branch (`git push origin feature/your-feature`)
5. Open a Pull Request

Please ensure all existing functionality remains intact when submitting contributions.

---

## License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

---

## Acknowledgements

- [Paystack](https://paystack.com) for payment gateway services
- Product imagery sourced from project asset pack

---

Built as part of a frontend development capstone project.
