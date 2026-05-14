import "./globals.css";

export const metadata = {
  title: "Grandeur Builders",
  description:
    "Professional construction services - from concept to realization, we deliver professional, timely, and high-quality construction services.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-surface text-on-surface font-inter antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
