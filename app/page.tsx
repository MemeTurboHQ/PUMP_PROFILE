"use client"

import { WalletProvider } from "./components/WalletProvider"
import { WalletConnection } from "./components/WalletConnection"
import { TokenList } from "./components/TokenList"

export default function Home() {
  return (
    <WalletProvider>
      <div className="min-h-screen bg-background text-foreground p-4">
        <div className="max-w-6xl mx-auto">
          <header className="text-center mb-8">
            <h1 className="text-4xl font-bold text-primary mb-2 font-mono tracking-wider">PUMP TOKENS</h1>
            <div className="w-full h-1 bg-accent mb-4"></div>
            <p className="text-muted-foreground font-mono">Connect your wallet to view your pump token portfolio</p>
          </header>

          <div className="mb-8">
            <WalletConnection />
          </div>

          <div>
            <TokenList />
          </div>
        </div>
      </div>
    </WalletProvider>
  )
}
