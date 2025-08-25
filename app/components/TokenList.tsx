"use client"
import { api_profile } from "@/core/request"
import { useWallet } from "@solana/wallet-adapter-react"
import { PublicKey } from "@solana/web3.js"
import { useEffect, useState } from "react"
const metaDatas = [
{
"mint": "EeQeUT7sNY1chPsXHmMRX18czy6Prt7ZJHndef1cpump",
"name": "assumptions",
"symbol": "🕺🏻",
"description": "👕 Blue shirt guy viral tiktok dance  🕺🏻",
"image_uri": "https://ipfs.io/ipfs/bafybeicp3dvopywtplalj5wfe2omfdommd3vi26xwlwxvlxxeh6jxnwlci",
"video_uri": null,
"metadata_uri": "https://ipfs.io/ipfs/bafkreifyqboii75borp73kb5wjcscuz34vxv6h4tpltjwmfnj73yvragna",
"twitter": null,
"telegram": null,
"bonding_curve": "CiF3ZG9X9mdN1xMSG9VZK3ffRuufAoTnwd2NmPnPumLH",
"associated_bonding_curve": "4Xm8dLS9FAPxETj1V24idG5DCuUQnzZQH8oD6w6uweiD",
"creator": "Bt9jAvwbXhmLrNZfp54Y8nPHA2wqN4oPxppE7yA5xJv6",
"created_timestamp": 1749803232416,
"raydium_pool": null,
"complete": false,
"virtual_sol_reserves": 30005774143,
"virtual_token_reserves": 1072793521582315,
"total_supply": 1000000000000000,
"website": null,
"show_name": true,
"king_of_the_hill_timestamp": null,
"market_cap": 27.96975703,
"reply_count": 0,
"last_reply": null,
"last_trade_timestamp": 1750923358000,
"nsfw": false,
"market_id": null,
"inverted": null,
"is_currently_live": false,
"username": "perrito",
"profile_image": "https://cf-ipfs.com/ipfs/QmPYvTxZWt2BmwA5aiegmfFxj2pmWYhkKUa5rkzUy6iH9R",
"usd_market_cap": 5306.7020013019
}
]
export function TokenList() {
  const { connected ,publicKey } = useWallet()

  const [tokens, setTokens] = useState(metaDatas);

  const updateProfile = async (pk:PublicKey)=>
  {
        console.log("publick key ::",pk)
        const coins = await api_profile(pk.toBase58());
        console.log("coins",coins)
        if(coins?.coins && coins.coins?.length > 0)
        {
          setTokens(coins.coins)
        }
  }
  useEffect(() => {
    if (publicKey) {
      setTokens([])
      updateProfile(publicKey)
    }
  }, [publicKey]);
  
  if (!connected) {
    return (
      <div className="text-center py-12">
        <div className="pixel-card p-8 max-w-md mx-auto">
          <h3 className="text-xl font-bold text-muted-foreground mb-4 font-mono">WALLET NOT CONNECTED</h3>
          <p className="text-muted-foreground font-mono">Connect your wallet to view your token portfolio</p>
        </div>
      </div>
    )
  }

  return (
    <div>
      <h2 className="text-2xl font-bold text-accent mb-6 font-mono text-center">YOUR TOKENS</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tokens.map((token, index) => (
          <div key={index} className="pixel-card p-6" onClick={
            ()=>
            {
              window.open("https://pump.fun/coin/"+token.mint)
            }
          }>
            {/* Token header */}
            <div className="flex items-center space-x-3 mb-4">
              <span className="text-2xl"><img src={token.image_uri} style={{maxWidth:"50px",maxHeight:"50px"}}/></span>
              <div>
                <h3 className="font-bold text-primary font-mono">{token.name}</h3>
                <p className="text-sm text-muted-foreground font-mono">{token.symbol}</p>
              </div>
            </div>

            {/* Market cap */}
            <div className="mb-4">
              <p className="text-sm text-muted-foreground font-mono mb-1">MARKET CAP</p>
              <p className="text-lg font-bold text-accent font-mono">{token.usd_market_cap} $</p>
            </div>

            {/* Progress bar */}
            <div className="mb-2">
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm text-muted-foreground font-mono">PROGRESS</span>
                <span className="text-sm font-bold text-primary font-mono">{
                  token.complete ? 100 : ((1073000000000000-token.virtual_token_reserves)/10730000000000).toFixed(3)
                  }%</span>
              </div>
              <div className="pixel-progress">
                <div
                  className="pixel-progress-fill transition-all duration-300"
                  style={{ width: `${ token.complete ? 100 : ((1073000000000000-token.virtual_token_reserves)/10730000000000).toFixed(3)}%` }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
