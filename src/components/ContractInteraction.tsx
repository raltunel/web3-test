import { useState } from 'react'
import { useReadContract, useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { parseEther, formatEther } from 'viem'

const ERC20_ABI = [
  {
    name: 'balanceOf',
    type: 'function',
    stateMutability: 'view',
    inputs: [{ name: 'account', type: 'address' }],
    outputs: [{ name: '', type: 'uint256' }],
  },
  {
    name: 'transfer',
    type: 'function',
    stateMutability: 'nonpayable',
    inputs: [
      { name: 'to', type: 'address' },
      { name: 'amount', type: 'uint256' },
    ],
    outputs: [{ name: '', type: 'bool' }],
  },
] as const

const USDC_ADDRESS = '0xA0b86a33E6417C00B2516B0B3B50C9D7C72bb40b' // Sepolia USDC

interface ContractInteractionProps {
  userAddress: string
}

export function ContractInteraction({ userAddress }: ContractInteractionProps) {
  const [transferTo, setTransferTo] = useState('')
  const [transferAmount, setTransferAmount] = useState('')

  const { data: balance, refetch: refetchBalance } = useReadContract({
    address: USDC_ADDRESS,
    abi: ERC20_ABI,
    functionName: 'balanceOf',
    args: [userAddress as `0x${string}`],
  })

  const { writeContract, data: hash, isPending } = useWriteContract()

  const { isLoading: isConfirming, isSuccess: isConfirmed } =
    useWaitForTransactionReceipt({
      hash,
    })

  const handleTransfer = async () => {
    if (!transferTo || !transferAmount) return

    try {
      writeContract({
        address: USDC_ADDRESS,
        abi: ERC20_ABI,
        functionName: 'transfer',
        args: [transferTo as `0x${string}`, parseEther(transferAmount)],
      })
    } catch (error) {
      console.error('Transfer failed:', error)
    }
  }

  return (
    <div className="contract-interaction">
      <h3>Contract Interaction Example</h3>
      
      <div className="balance-section">
        <h4>USDC Balance (Sepolia)</h4>
        <p>{balance ? formatEther(balance) : '0'} USDC</p>
        <button onClick={() => refetchBalance()}>Refresh Balance</button>
      </div>

      <div className="transfer-section">
        <h4>Transfer USDC</h4>
        <div className="form-group">
          <label>
            To Address:
            <input
              type="text"
              value={transferTo}
              onChange={(e) => setTransferTo(e.target.value)}
              placeholder="0x..."
            />
          </label>
        </div>
        <div className="form-group">
          <label>
            Amount:
            <input
              type="number"
              value={transferAmount}
              onChange={(e) => setTransferAmount(e.target.value)}
              placeholder="0.0"
              step="0.000001"
            />
          </label>
        </div>
        <button
          onClick={handleTransfer}
          disabled={isPending || isConfirming || !transferTo || !transferAmount}
        >
          {isPending ? 'Confirming...' : isConfirming ? 'Processing...' : 'Transfer'}
        </button>
      </div>

      {hash && (
        <div className="transaction-status">
          <p>Transaction Hash: {hash}</p>
          {isConfirmed && (
            <p style={{ color: 'green' }}>Transaction confirmed!</p>
          )}
        </div>
      )}
    </div>
  )
}