export const metadata = {
  title: "Bovada Mini App",
  description: "Telegram Mini App",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
