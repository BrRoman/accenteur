import { useState, useEffect } from "react";
import Header from "./components/Header.jsx";
import Wait from "./components/Wait.jsx";
import Body from "./components/Body.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    window.onload = () => {
      console.log("OK");
      setIsLoading(false);
    };
  }, []);

  return (
    <>
      <Header />
      {isLoading ? <Wait /> : <Body />}
      <Footer />
    </>
  );
}
