import { useEffect } from "react";
import { currencies } from "../data/data";
import { useCrypto } from "../hooks/useCrypto";
import { useForm } from "react-hook-form";
import type { SearchCrypto } from "../types";

export default function SearchForm() {
  const { fetchCriptos, crpytoNames, fetchCryptoDetails } = useCrypto();

  useEffect(() => {
    fetchCriptos();
  }, [fetchCriptos]);

  const {
    register,
    formState: { errors },
    handleSubmit,
  } = useForm<SearchCrypto>();

  const onSubmit = (data: SearchCrypto) => {
    fetchCryptoDetails(data);
  };

  return (
    <div
      className="w-xl flex justify-center items-center flex-col bg-amber-50 m-auto rounded-xl"
      onSubmit={handleSubmit(onSubmit)}
    >
      <form className="p-8 bg-gray-200 rounded-lg w-full space-y-8">
        {(errors.crypto || errors.currency) && (
          <p className="bg-red-600 text-white font-bold text-center p-1 rounded-sm">
            Todos los campos son obligatorios
          </p>
        )}
        <div className="grid grid-cols-1 space-y-2">
          <label htmlFor="currency" className="text-lg font-bold">
            Moneda
          </label>
          <select
            id="currency"
            className="text-lg outline-none bg-gray-400 p-2 rounded-sm"
            {...register("currency", { required: true })}
          >
            <option value="">-- Seleccione una moneda --</option>
            {currencies.map((c) => (
              <option key={c.code} value={c.code}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div className="grid grid-cols-1 space-y-2">
          <label htmlFor="crypto" className="text-lg font-bold">
            Criptomoneda:
          </label>
          <select
            id="crypto"
            className="text-lg outline-none bg-gray-400 p-2 rounded-sm"
            {...register("crypto", { required: true })}
          >
            <option value="">-- Seleccione una criptomoneda --</option>
            {crpytoNames.map((c) => (
              <option key={c.Internal} value={c.Internal}>
                {c.FullName}
              </option>
            ))}
          </select>
        </div>
        <input
          type="submit"
          value="cotizar"
          className="uppercase w-full text-center bg-orange-600 font-bold text-white p-2 rounded-sm hover:bg-orange-700 cursor-pointer transition-all"
        />
      </form>
    </div>
  );
}
