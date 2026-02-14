import "./globals.css";

export const metadata = {
  title: "Vartlaap | Chat App",
  description: "Vartlaap - A modern chat application",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-slate-900 text-white">
        {children}
      </body>
    </html>
  );
}
