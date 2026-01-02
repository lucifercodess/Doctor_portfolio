
Portfolio website for Doctor.

## Setup Environment Variables

Before running the project, you need to set up environment variables. Copy the `env.example` file to `.env.local`:

```bash
cp env.example .env.local
```

Then edit `.env.local` and update all the values with your doctor's information:
- Doctor name and qualification
- Contact information (phone, email, location)
- Years of experience
- Site title and description

## How to Run Locally

First, make sure you have Node.js installed on your computer. If you don't have it, download it from nodejs.org.

Then open your terminal in this project folder and run:

```bash
npm install
```

This will install all the required packages. Once that's done, start the development server:

```bash
npm run dev
```

The website will be available at http://localhost:3000. Open that in your browser to see it.

To stop the server, press Ctrl+C in the terminal.

## Building for Production

When you're ready to deploy, build the project:

```bash
npm run build
```

This creates an optimized version of the site in the `.next` folder.

## Hosting

The easiest way to host this is through Vercel. Just push your code to GitHub and connect it to Vercel - it handles everything automatically.

For detailed hosting instructions, check the HOSTING.md file.

## What's Included

- 3D animated background with floating particles
- Responsive design that works on phones, tablets, and computers
- Contact information section
- Sections for about, conditions treated, and contact details
- Smooth animations and transitions throughout

## Notes

All doctor information, contact details, and site metadata are configured through environment variables in `.env.local`. Update those values to customize the site for different doctors.
