import React, { createContext, useContext, useState } from "react";


const LanguageContext = createContext("en");


const Greeting = () => {
  const language = useContext(LanguageContext);

  const messages = {
    en: "Hello ",
    es: "Hola ",
  };

  return <h2>{messages[language]}</h2>;
};


const Language = () => {
  const [language, setLanguage] = useState("en");

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "en" ? "es" : "en"));
  };

  return (
    <LanguageContext.Provider value={language}>
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h1>Language Selector</h1>

        <Greeting />

        <button onClick={toggleLanguage}>
          Switch to {language === "en" ? "Spanish" : "English"}
        </button>
      </div>
    </LanguageContext.Provider>
  );
};

export default Language;