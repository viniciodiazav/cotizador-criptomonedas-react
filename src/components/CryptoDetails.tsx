import { useCrypto } from "../hooks/useCrypto";

export default function CryptoDetails() {
  const { cryptoDetails } = useCrypto();

  const { HIGHDAY, IMAGEURL, LASTUPDATE, LOWDAY, PRICE } = cryptoDetails;

  return (
    <div className="bg-white w-xl m-auto my-10 rounded-xl flex relative gap-5">
      <div className="w-1/3 p-2 flex justify-center items-center">
        <img src={`https://www.cryptocompare.com${IMAGEURL}`} alt="" />
      </div>
      <div className="flex justify-center flex-col py-10 space-y-2">
        <p className="font-bold">Precio: <span className="font-normal">{PRICE}</span></p>
        <p className="font-bold">Precio mas alto del dia: <span className="font-normal">{HIGHDAY}</span></p>
        <p className="font-bold">Precio mas bajo del dia: <span className="font-normal">{LOWDAY}</span></p>
        <p className="font-bold">Ultima actualizacion: <span className="font-normal">{LASTUPDATE}</span></p>
      </div>
    </div>
  );
}
