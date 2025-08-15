import { ConnectButton } from '@rainbow-me/rainbowkit'
import { useAccount, useBalance, useDisconnect } from 'wagmi'
import './App.css'
import MyConnector from './MyConnector'

function App() {
  const { address, isConnected } = useAccount()
  const { data: balance } = useBalance({
    address: address,
  })
  const { disconnect } = useDisconnect()

  const networks = ['Avalanch', 'Solana', 'Ethereum', 'Polygon', 'BSC', 'Fantom', 'Arbitrum', 'Optimism', 'Base', 'ZkSync', 'Starknet', 'Avalanch', 'Solana', 'Ethereum', 'Polygon', 'BSC', 'Fantom', 'Arbitrum', 'Optimism', 'Base', 'ZkSync', 'Starknet']

  return (
    <div className="app">
      <header className="app-header">
        <h1>Web3 Starter</h1>
        <ConnectButton />
      </header>


{
  networks.map((element, index) => {
    return (
      <MyConnector key={index} network={element} />
    )
  })
}


      {isConnected && (
        <main className="wallet-info">
          <div className="card">
            <h2>Wallet Connected</h2>
            <p><strong>Address:</strong> {address}</p>
            {balance && (
              <p><strong>Balance:</strong> {balance.formatted} {balance.symbol}</p>
            )}
            <button onClick={() => disconnect()} className="disconnect-btn">
              Disconnect Wallet
            </button>
          </div>
        </main>
      )}

      {!isConnected && (
        <main className="welcome">
          <div className="card">
            <h2>Welcome to Web3 Starter</h2>
            <p>Connect your wallet to get started with Web3 development.</p>
            <ul>
              <li>✓ React + Vite setup</li>
              <li>✓ RainbowKit wallet connection</li>
              <li>✓ Wagmi hooks for blockchain interaction</li>
              <li>✓ TypeScript support</li>
            </ul>
          </div>
        </main>
      )}
    </div>
  )
}

export default App
