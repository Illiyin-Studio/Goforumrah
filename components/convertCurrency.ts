import { useState, useEffect } from "react";

export const UseCurrencyConverter = () => {
  const [currencySymbol, setCurrencySymbol] = useState(null);
  const [localRate, setLocalRate] = useState(`{"code":"USD","symbol":"$","rate":"1"}`);

  const roundAndFormat = (number, decimalPlaces) => {
    let roundedNumber = parseFloat(number.toFixed(decimalPlaces));
    return roundedNumber.toLocaleString("en-US");
  };

  const changePrice = (price) => {
    let jsonLocalRate = JSON.parse(localRate);
    let newLocalRate = jsonLocalRate.rate;
    let finalRate = Number(newLocalRate) * Number(price);

    return roundAndFormat(finalRate, 2);
  };

  useEffect(() => {
    window.addEventListener("click", (event) => {
      let localCurrency = localStorage.getItem("currency");
      setLocalRate(localCurrency);
    });
    setLocalRate(localStorage.getItem("currency"));
  }, []);

  useEffect(() => {
    let localCurrency = JSON.parse(localStorage.getItem("currency"));
    setCurrencySymbol(localCurrency.symbol);
  }, [localRate]);

  return { changePrice, currencySymbol };
};
