# SWAY Adventures — Website

> Personal Getaways | Group Retreats | Luxury Safaris
> Stress Free | Expert Guided

**Trusted by 1000+ | 5 Star Rated**
☎️ 0708915683 / 0710243762 | #tembeanasway

---

## Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 14 + TypeScript + Tailwind CSS |
| Backend | Next.js Route Handlers |
| Database | PostgreSQL + Prisma ORM |
| Payments (Local) | M-Pesa (Safaricom Daraja STK Push) |
| Payments (International) | Stripe + PayPal + Flutterwave |
| Media | Cloudinary |
| Deployment | Vercel + Neon/Supabase Postgres |

---

## Getting started

```bash
# Clone and install
git clone https://github.com/NicholasKibiwot/sway-adventures.git
cd sway-adventures
npm install

# Configure environment
cp .env.example .env
# Fill in all values in .env

# Run database migrations
npm run db:push

# Start development server
npm run dev
```

---

## API Endpoints

### Tours
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tours` | List all active tours |
| GET | `/api/tours?category=BEACH` | Filter tours by category |
| GET | `/api/tours?featured=true` | Get featured tours |
| GET | `/api/tours/:slug` | Get tour details + itinerary + partner hotels |

### Hotels
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/hotels` | List all partner hotels |
| GET | `/api/hotels/:slug` | Get hotel + rooms |

### Bookings
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/bookings` | Create tour/hotel/combined booking |
| GET | `/api/bookings/:id` | Get booking status |

### Payments
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/payments/initiate` | Start M-Pesa STK push, Stripe intent, or PayPal order |
| POST | `/api/payments/mpesa/callback` | M-Pesa webhook |
| POST | `/api/payments/stripe/webhook` | Stripe webhook |

### Other
| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/inquiries` | Submit contact inquiry |
| GET | `/api/testimonials` | Get testimonials |

---

## Payment Gateways

### Local (Kenya)
- **M-Pesa** — STK Push via Safaricom Daraja API. Customer enters phone, gets a payment prompt. Till: `5678278`.
- **PesaPal** — Multi-method East Africa gateway.

### International
- **Stripe** — Visa, Mastercard, Apple Pay, Google Pay.
- **PayPal** — Worldwide PayPal wallet and cards.
- **Flutterwave** — Pan-Africa + international card support.

---

## Database entities

- `Tour` — trip packages with itinerary, images, inclusions
- `Hotel` — partner hotels with rooms and images
- `TourHotel` — many-to-many linking tours to partner hotels
- `Customer` — traveler profiles
- `Booking` — tour/hotel/combined bookings with status
- `Payment` — payment records linked per booking
- `Inquiry` — contact and lead capture
- `Testimonial` — social proof content
