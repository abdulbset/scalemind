# ScaleMind - AI-Powered Digital Growth Agency

A production-ready bilingual (AR/EN) website for an AI-powered digital growth agency built with Next.js, TypeScript, Tailwind CSS, PostgreSQL, and Prisma.

## Features

- Bilingual support: Arabic (RTL) and English (LTR)
- Language switcher in navbar
- Dark futuristic AI/neural network design
- Responsive mobile-first layout
- SEO-optimized structure
- Floating WhatsApp button
- Contact form with database storage
- Payment request form
- Admin dashboard for managing leads, payments, blog, services, case studies

## Tech Stack

- **Frontend:** Next.js 15, TypeScript, Tailwind CSS v4
- **Database:** PostgreSQL (local)
- **ORM:** Prisma
- **Database GUI:** DBeaver (optional)
- **Icons:** react-icons

## Prerequisites

- Node.js 18+ 
- PostgreSQL installed locally
- npm or yarn

## Setup Instructions

### 1. Install PostgreSQL Locally (Windows)

1. Download PostgreSQL from https://www.postgresql.org/download/windows/
2. Run the installer
3. Set password to: `postgres` (or your preferred password)
4. Use default port: `5432`
5. Complete installation

### 2. Install DBeaver (Optional - GUI Tool)

1. Download from https://dbeaver.io/download/
2. Install and launch DBeaver
3. Click "New Database Connection"
4. Select PostgreSQL
5. Enter:
   - Host: localhost
   - Port: 5432
   - Database: postgres
   - Username: postgres
   - Password: postgres
6. Click "Test Connection" and then "Finish"

### 3. Create Database

Open PowerShell or DBeaver and run:

```sql
CREATE DATABASE scalemind;
```

Or via command line:
```bash
psql -U postgres -c "CREATE DATABASE scalemind;"
```

### 4. Setup Project

```bash
# Navigate to project
cd scalemind

# Install dependencies
npm install

# Create .env file (already provided, but verify contents)
# DATABASE_URL="postgresql://postgres:postgres@localhost:5432/scalemind"

# Generate Prisma client
npx prisma generate

# Run migrations
npx prisma migrate dev --name init

# Seed database with sample data
npx prisma db seed
```

### 5. Run the Website

```bash
npm run dev
```

Visit:
- Arabic: http://localhost:3000/ar
- English: http://localhost:3000/en
- Admin: http://localhost:3000/ar/admin (login: admin@scalemind.ai / admin123)

### Database Management

To view/edit data using Prisma Studio:
```bash
npx prisma studio
```

To reset database:
```bash
npx prisma migrate reset --force
```

### Default Admin Credentials

- Email: admin@scalemind.ai
- Password: admin123

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| DATABASE_URL | PostgreSQL connection string | postgresql://postgres:postgres@localhost:5432/scalemind |
| ADMIN_EMAIL | Admin login email | admin@scalemind.ai |
| ADMIN_PASSWORD | Admin login password | admin123 |
| NEXT_PUBLIC_WHATSAPP_NUMBER | WhatsApp number | 966500000000 |

## Troubleshooting

### PostgreSQL service not running
```bash
# Check status
Get-Service postgresql*

# Start service
Start-Service postgresql*
# Or via GUI: Services > PostgreSQL > Start
```

### Wrong PostgreSQL password
1. Run: `psql -U postgres`
2. Enter password: `postgres`
3. If it fails, reset password:
   ```bash
   psql -U postgres -c "ALTER USER postgres PASSWORD 'postgres';"
   ```

### Port 5432 already in use
```bash
# Find what's using the port
netstat -ano | findstr :5432

# Kill the process or change PostgreSQL config
```

### DATABASE_URL connection error
- Verify PostgreSQL is running
- Check password in .env file
- Ensure database `scalemind` exists

### DBeaver connection failed
- Check PostgreSQL service is running
- Verify host, port, username, password
- Try connecting via `psql -U postgres -d scalemind` first

### Prisma migration failed
```bash
# Reset and retry
npx prisma migrate reset --force
npx prisma migrate dev --name init
npx prisma db seed
```

### Contact form not saving data
- Check DATABASE_URL in .env
- Run `npx prisma generate`
- Check PostgreSQL is running
- Check browser console for errors

### Payment request not saving data
- Same as contact form troubleshooting
- Ensure all required fields are filled

## Project Structure

```
scalemind/
├── prisma/
│   ├── schema.prisma      # Database schema
│   └── seed.ts            # Seed data
├── public/
│   ├── favicon.svg
│   └── images/
├── src/
│   ├── app/
│   │   ├── globals.css    # Global styles
│   │   ├── layout.tsx     # Root layout
│   │   └── [locale]/
│   │       ├── layout.tsx # Locale layout
│   │       ├── page.tsx   # Home page
│   │       ├── about/
│   │       ├── blog/
│   │       ├── contact/
│   │       ├── payment/
│   │       ├── portfolio/
│   │       ├── pricing/
│   │       ├── services/
│   │       └── admin/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── WhatsAppButton.tsx
│   └── lib/
│       ├── actions.ts     # Server actions
│       ├── i18n.ts        # Translations
│       └── prisma.ts      # Prisma client
├── .env
├── .env.example
├── next.config.ts
├── package.json
├── postcss.config.mjs
└── tsconfig.json
```

## Future Enhancements

- Real payment gateway integration (Moyasar, HyperPay, Tap, etc.)
- Advanced authentication
- Image upload for blog and case studies
- Email notifications
- Analytics dashboard
