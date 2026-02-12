import "./globals.css";
import "./styles/font.css";
import AOSInit from "./AOSInit";
import BootstrapLoader from "./bootstrap";


export const dynamic = "force-dynamic";

export const metadata = {
  title: "J❤️J",
  description: "J❤️J",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning={true}>
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
        <BootstrapLoader />
        <AOSInit />
      </head>
      <body className="custom-font">

        {children}

      </body>
    </html >
  );
}
