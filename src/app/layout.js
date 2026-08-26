import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Indus Corporation FZC LLC | Real Estate Dubai",
  description:
    "Indus Corporation FZC LLC - Premium residential, commercial & corporate real estate consultancy in Dubai for Indian, Asian & overseas clients.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-white text-[#0b1f3a]">
        <Navbar />
        <main className="pt-[76px]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}