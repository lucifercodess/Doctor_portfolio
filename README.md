# Dr. Portfolio - 3D Luxury Medical Portfolio

A stunning 3D portfolio website for a BHMS doctor specializing in Ayurveda and Homeopathy treatments.

## Features

- ✨ **3D Animations** - Beautiful Three.js powered 3D background with floating particles
- 🎨 **Luxury Design** - Premium, world-class UI with smooth animations
- 📱 **Responsive** - Works perfectly on all devices
- 📧 **Contact Form** - Email inquiry form using EmailJS (no backend required)
- 🚀 **Free Hosting Ready** - Optimized for Vercel/Netlify deployment

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure EmailJS

1. Sign up for a free account at [EmailJS](https://www.emailjs.com/)
2. Create an email service (Gmail, Outlook, etc.)
3. Create an email template
4. Get your Service ID, Template ID, and Public Key
5. Update the values in `components/Contact.tsx`:
   - `serviceId`: Your EmailJS Service ID
   - `templateId`: Your EmailJS Template ID
   - `publicKey`: Your EmailJS Public Key

### 3. Update Contact Information

Edit `components/Contact.tsx` to update:
- Phone number
- Email address
- Location/Address

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the portfolio.

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your repository
4. Deploy (it's automatic!)

### Deploy to Netlify

1. Push your code to GitHub
2. Go to [Netlify](https://netlify.com)
3. Import your repository
4. Build command: `npm run build`
5. Publish directory: `.next`
6. Deploy!

## Technologies Used

- **Next.js 14** - React framework
- **Three.js** - 3D graphics
- **React Three Fiber** - React renderer for Three.js
- **Framer Motion** - Smooth animations
- **EmailJS** - Email service (no backend needed)
- **Tailwind CSS** - Styling
- **TypeScript** - Type safety

## Customization

- Update doctor's name in `components/Hero.tsx`
- Modify conditions list in `components/Conditions.tsx`
- Adjust colors in `tailwind.config.ts`
- Change 3D effects in `components/Background3D.tsx`

## License

MIT License - Feel free to use for your portfolio!

