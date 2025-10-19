import { Transaction } from "@mysten/sui/transactions";

export const listHero = (
  packageId: string,
  heroId: string,
  priceInSui: string,
) => {
  const tx = new Transaction();


  
  // 1️⃣ SUI → MIST dönüşümü (1 SUI = 1,000,000,000 MIST)
  const priceInMist = BigInt(priceInSui) * 1_000_000_000n;

  // 2️⃣ Move call ile kahramanı listele
  tx.moveCall({
    target: `${packageId}::marketplace::list_hero`,
    arguments: [
      tx.object(heroId),           // NFT objesi
      tx.pure.u64(priceInMist),    // fiyat (MIST cinsinden)
    ],
  });

 
  return tx;
};