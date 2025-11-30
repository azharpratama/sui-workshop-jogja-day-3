"use client";

import { useSuiClientContext } from "@mysten/dapp-kit";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function NetworkSwitcher() {
  const ctx = useSuiClientContext();

  return (
    <Select
      value={ctx.network}
      onValueChange={(value) => ctx.selectNetwork(value)}
    >
      <SelectTrigger className="w-[180px]">
        <SelectValue placeholder="Select network" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="mainnet">Mainnet</SelectItem>
        <SelectItem value="testnet">Testnet</SelectItem>
        <SelectItem value="devnet">Devnet</SelectItem>
      </SelectContent>
    </Select>
  );
}
