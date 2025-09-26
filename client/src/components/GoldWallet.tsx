import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Coins, TrendingUp, ArrowUpCircle, ArrowDownCircle, Wallet, RefreshCw } from "lucide-react";

interface Transaction {
  id: string;
  type: "buy" | "sell";
  amount: number;
  goldGrams: number;
  pricePerGram: number;
  date: string;
}

interface GoldWalletProps {
  balance?: number;
  currentGoldPrice?: number;
  transactions?: Transaction[];
  onBuyGold?: (amount: number) => void;
  onSellGold?: (grams: number) => void;
}

export function GoldWallet({ 
  balance = 125.5, 
  currentGoldPrice = 6500,
  transactions = [],
  onBuyGold,
  onSellGold 
}: GoldWalletProps) {
  const [buyAmount, setBuyAmount] = useState("");
  const [sellGrams, setSellGrams] = useState("");

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const walletValue = balance * currentGoldPrice;
  const buyAmountNum = parseFloat(buyAmount) || 0;
  const goldGramsFromAmount = buyAmountNum / currentGoldPrice;
  const sellGramsNum = parseFloat(sellGrams) || 0;
  const sellValue = sellGramsNum * currentGoldPrice;

  const handleBuyGold = () => {
    if (buyAmountNum > 0) {
      console.log('Buy gold:', { amount: buyAmountNum, grams: goldGramsFromAmount });
      onBuyGold?.(buyAmountNum);
      setBuyAmount("");
    }
  };

  const handleSellGold = () => {
    if (sellGramsNum > 0 && sellGramsNum <= balance) {
      console.log('Sell gold:', { grams: sellGramsNum, value: sellValue });
      onSellGold?.(sellGramsNum);
      setSellGrams("");
    }
  };

  // Mock transactions if none provided
  const mockTransactions: Transaction[] = [
    {
      id: "TXN001",
      type: "buy",
      amount: 65000,
      goldGrams: 10,
      pricePerGram: 6500,
      date: "2024-01-20"
    },
    {
      id: "TXN002",
      type: "sell",
      amount: 32500,
      goldGrams: 5,
      pricePerGram: 6500,
      date: "2024-01-18"
    }
  ];

  const displayTransactions = transactions.length > 0 ? transactions : mockTransactions;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wallet className="w-5 h-5 text-primary" />
            Digital Gold Wallet
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-primary/10 rounded-lg">
              <Coins className="w-8 h-8 text-primary mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">Gold Balance</p>
              <p className="text-2xl font-bold">{balance}g</p>
            </div>
            <div className="text-center p-4 bg-green-100 dark:bg-green-900/20 rounded-lg">
              <TrendingUp className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">Current Price</p>
              <p className="text-2xl font-bold text-green-600">{formatCurrency(currentGoldPrice)}/g</p>
            </div>
            <div className="text-center p-4 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
              <Wallet className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <p className="text-sm text-muted-foreground">Wallet Value</p>
              <p className="text-2xl font-bold text-blue-600">{formatCurrency(walletValue)}</p>
            </div>
          </div>

          <Separator />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="font-semibold text-lg flex items-center gap-2">
                <ArrowUpCircle className="w-5 h-5 text-green-600" />
                Buy Gold
              </h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="buyAmount">Investment Amount</Label>
                  <Input
                    id="buyAmount"
                    data-testid="input-buy-amount"
                    type="number"
                    placeholder="Enter amount"
                    value={buyAmount}
                    onChange={(e) => setBuyAmount(e.target.value)}
                  />
                  {buyAmountNum > 0 && (
                    <p className="text-sm text-muted-foreground">
                      You'll get: <span className="font-semibold">{goldGramsFromAmount.toFixed(3)}g</span>
                    </p>
                  )}
                </div>
                <Button 
                  onClick={handleBuyGold}
                  data-testid="button-buy-gold"
                  disabled={buyAmountNum <= 0}
                  className="w-full"
                >
                  Buy Gold
                </Button>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="font-semibold text-lg flex items-center gap-2">
                <ArrowDownCircle className="w-5 h-5 text-red-600" />
                Sell Gold
              </h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="sellGrams">Gold Amount (grams)</Label>
                  <Input
                    id="sellGrams"
                    data-testid="input-sell-grams"
                    type="number"
                    placeholder="Enter grams"
                    value={sellGrams}
                    onChange={(e) => setSellGrams(e.target.value)}
                    max={balance}
                  />
                  {sellGramsNum > 0 && (
                    <p className="text-sm text-muted-foreground">
                      You'll receive: <span className="font-semibold">{formatCurrency(sellValue)}</span>
                    </p>
                  )}
                </div>
                <Button 
                  onClick={handleSellGold}
                  data-testid="button-sell-gold"
                  disabled={sellGramsNum <= 0 || sellGramsNum > balance}
                  variant="outline"
                  className="w-full"
                >
                  Sell Gold
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            Recent Transactions
            <Button variant="ghost" size="icon" data-testid="button-refresh-transactions">
              <RefreshCw className="w-4 h-4" />
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {displayTransactions.map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  {transaction.type === "buy" ? (
                    <ArrowUpCircle className="w-5 h-5 text-green-600" />
                  ) : (
                    <ArrowDownCircle className="w-5 h-5 text-red-600" />
                  )}
                  <div>
                    <p className="font-semibold">
                      {transaction.type === "buy" ? "Bought" : "Sold"} {transaction.goldGrams}g
                    </p>
                    <p className="text-sm text-muted-foreground">{transaction.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold font-mono">
                    {transaction.type === "buy" ? "-" : "+"}{formatCurrency(transaction.amount)}
                  </p>
                  <Badge variant="outline" className="text-xs">
                    {formatCurrency(transaction.pricePerGram)}/g
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}