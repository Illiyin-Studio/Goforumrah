import React, { useState, useEffect } from "react";

export const UseCurrencyConverter = () => {
  const [currencySymbol, setCurrencySymbol] = useState(null);
  const [localRate, setLocalRate] = useState({ code: "USD", symbol: "$", rate: "1" });

  const roundAndFormat = (number, decimalPlaces) => {
    let roundedNumber = parseFloat(number.toFixed(decimalPlaces));
    return roundedNumber.toLocaleString("en-US");
  };

  const changePrice = (price) => {
    let finalRate = Number(localRate.rate) * Number(price);
    return roundAndFormat(finalRate, 2);
  };

  useEffect(() => {
    const handleCurrencyChange = (event) => {
      const localCurrency = JSON.parse(localStorage.getItem("currency"));
      setLocalRate(localCurrency);
    };

    window.addEventListener("click", handleCurrencyChange);
    setLocalRate(JSON.parse(localStorage.getItem("currency")));

    return () => {
      window.removeEventListener("click", handleCurrencyChange);
    };
  }, []);

  useEffect(() => {
    if (localRate) {
      setCurrencySymbol(localRate.symbol);
    }
  }, [localRate]);

  return { changePrice, currencySymbol };
};
