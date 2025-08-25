"use client"
import { useWallet } from "@solana/wallet-adapter-react"
import { WalletMultiButton } from "@solana/wallet-adapter-react-ui"

export function WalletConnection() {
  const { connected, publicKey } = useWallet()

  return (
    <div className="flex flex-col items-center space-y-4">
      <div className="pixel-button">
        <WalletMultiButton className="!bg-transparent !border-none !text-inherit !font-mono !text-lg" />
      </div>

      {connected && publicKey && (
        <div className="pixel-card p-4 max-w-md w-full">
          <h3 className="text-lg font-bold text-accent mb-2 font-mono">WALLET CONNECTED</h3>
          <p className="text-sm text-muted-foreground font-mono break-all">{publicKey.toString()}</p>
        </div>
      )}
    </div>
  )
}
