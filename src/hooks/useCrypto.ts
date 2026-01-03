import axios from "axios";
import { create } from "zustand";
import { devtools } from "zustand/middleware";
import {
  CryptoData,
  CryptoDetails,
  type Crypto,
  type SearchCrypto,
} from "../types";

type UseCrypto = {
  fetchCriptos: () => Promise<void>;
  crpytoNames: Crypto[];
  fetchCryptoDetails: (search: SearchCrypto) => Promise<void>;
  cryptoDetails: CryptoDetails;
  searching: boolean;
};

const initialCryptoDetails: CryptoDetails = {
  HIGHDAY: "",
  IMAGEURL: "",
  LASTUPDATE: "",
  LOWDAY: "",
  PRICE: "",
};

export const useCrypto = create<UseCrypto>()(
  devtools((set) => ({
    fetchCriptos: async () => {
      const cryptoUrl =
        "https://min-api.cryptocompare.com/data/top/mktcapfull?limit=40&tsym=USD";
      try {
        const { data: cryptoData } = await axios.get(cryptoUrl);
        const cryptoResponse = CryptoData.safeParse(cryptoData);
        if (!cryptoResponse.success) {
          return;
        }
        set(() => ({
          crpytoNames: cryptoResponse.data.Data.map((c) => c.CoinInfo),
        }));
      } catch (e) {
        console.log(e);
      }
    },
    fetchCryptoDetails: async (search: SearchCrypto) => {
      set(() => ({
        searching: true,
      }));
      const { crypto, currency } = search;
      const cryptoUrl = `https://min-api.cryptocompare.com/data/pricemultifull?fsyms=${crypto}&tsyms=${currency}`;
      try {
        const {
          data: { DISPLAY: cryptoData },
        } = await axios.get(cryptoUrl);
        console.log(cryptoData[crypto][currency]);
        const detailsResponse = CryptoDetails.safeParse(
          cryptoData[crypto][currency]
        );
        if (!detailsResponse.success) {
          return;
        }
        set(() => ({
          cryptoDetails: detailsResponse.data,
          searching: false,
        }));
      } catch (e) {
        console.log(e);
      }
    },
    crpytoNames: [],
    cryptoDetails: initialCryptoDetails,
    searching: null,
  }))
);
