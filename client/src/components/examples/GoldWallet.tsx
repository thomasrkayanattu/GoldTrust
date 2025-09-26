import { GoldWallet } from '../GoldWallet';

export default function GoldWalletExample() {
  const handleBuyGold = (amount: number) => {
    console.log('Buy gold:', amount);
  };

  const handleSellGold = (grams: number) => {
    console.log('Sell gold:', grams);
  };

  return (
    <div className="p-8 bg-background">
      <div className="max-w-4xl mx-auto">
        <GoldWallet 
          balance={125.5}
          currentGoldPrice={6500}
          onBuyGold={handleBuyGold}
          onSellGold={handleSellGold}
        />
      </div>
    </div>
  );
}