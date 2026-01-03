import z from "zod";

export type Currency = {
  code: string;
  name: string;
};

export const CryptoData = z.object({
  Data: z.array(
    z.object({
      CoinInfo: z.object({
        FullName: z.string(),
        Internal: z.string(),
      }),
    })
  ),
});

type CryptoData = z.infer<typeof CryptoData>;

export type Crypto = {
  FullName: string;
  Internal: string;
};

export type SearchCrypto = {
  currency: string;
  crypto: string;
};

export const CryptoDetails = z.object({
  PRICE: z.string(),
  HIGHDAY: z.string(),
  LOWDAY: z.string(),
  IMAGEURL: z.string(),
  LASTUPDATE: z.string(),
});

export type CryptoDetails = z.infer<typeof CryptoDetails>;
