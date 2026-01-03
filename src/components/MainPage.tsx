import { useCrypto } from "../hooks/useCrypto";
import Spinner from "../spinner/Spinner";
import CryptoDetails from "./CryptoDetails";
import SearchForm from "./SearchForm";

export default function MainPage() {
  const { searching } = useCrypto();

  return (
    <>
      <main className="bg-blue-900 w-full min-h-screen">
        <div className="m-auto max-w-5xl py-10">
          <p className="text-2xl font-bold text-white">Cotizador de</p>
          <h1 className="text-4xl text-orange-600 font-black">Criptomodenas</h1>
        </div>
        <div className="m-auto max-w-5xl">
          <SearchForm />
          {(!searching && searching !== null) && <CryptoDetails />}
          {(searching && searching !== null) && <Spinner />}
        </div>
      </main>
    </>
  );
}
