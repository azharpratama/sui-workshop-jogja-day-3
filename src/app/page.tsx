"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { WalletConnection } from "@/components/wallet-connection";
import { NFTGallery } from "@/components/nft-gallery";
import Balance from "@/components/balance";
import Escrow from "@/components/transaction/escrow";
import Faucet from "@/components/transaction/faucet";
import ListMyEscrow from "@/components/list-my-escrow";

export default function page() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-4xl font-bold">Workshop SUI - Frontend</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        <span>Start Here!</span>
        <WalletConnection />
        <Balance />
        <Escrow />
        <ListMyEscrow />
        <Faucet />
        <NFTGallery />
      </CardContent>
    </Card>
  )
};
