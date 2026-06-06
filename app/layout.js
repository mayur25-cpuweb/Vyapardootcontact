import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import CssBaseline from '@mui/material/CssBaseline';
import { Box } from "@mui/material";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});
export const metadata = {
  title: "Vyapar Doot Spice Exim | Premium Indian Spices",
  description: "Your complete spice brokerage partner sourcing premium Indian spices for the global market.",
  icons: {
    icon: [
      { url: '/logotab.png' }, // Default
      { url: '/logotab.png', sizes: '64x64', type: 'image/png' },
    ],
    apple: [
      { url: '/logotab.png' }, // For iPhone home screens
    ],
  },
};
export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${playfair.variable} antialiased`}>
            {/* CssBaseline resets CSS and applies the background color from your theme */}
            <CssBaseline />
            
            <Box sx={{ 
              display: 'flex', 
              flexDirection: 'column', 
              minHeight: '100vh' 
            }}>              
              <Box component="main" sx={{ flexGrow: 1 }}>
                {children}
              </Box>
            </Box>
      </body>
    </html>
  );
}