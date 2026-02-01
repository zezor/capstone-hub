import { useState } from "react";
import { convertCurrency } from "../../services/currencyAPI";

export default function CurrencyConverter() {
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("EUR");
  const [amount, setAmount] = useState(1);
  const [result, setResult] = useState(null);

  const handleConvert = async () => {
    const rate = await convertCurrency(from, to);
    if (rate) setResult(amount * rate);
  };

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Currency Converter</h1>

      <div className="flex gap-2 mb-4">
        <input className="border p-2 w-24" value={from} onChange={(e) => setFrom(e.target.value)} />
        <input className="border p-2 w-24" value={to} onChange={(e) => setTo(e.target.value)} />
        <input
          className="border p-2 w-32"
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button className="bg-blue-600 text-white px-4 rounded" onClick={handleConvert}>
          Convert
        </button>
      </div>

      {result && <p className="text-xl font-bold">Result: {result.toFixed(2)}</p>}
    </div>
  );
}
