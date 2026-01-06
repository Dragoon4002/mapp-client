import type { Address, WalletClient, PublicClient, Hash } from 'viem';
import { parseUnits, encodeFunctionData, erc20Abi } from 'viem';
import type { SwapParams, SwapResult } from '../types/mantle';

// Uniswap V3 Router ABI (simplified, only swap function)
const UNISWAP_V3_ROUTER_ABI = [
  {
    name: 'exactInputSingle',
    type: 'function',
    stateMutability: 'payable',
    inputs: [
      {
        name: 'params',
        type: 'tuple',
        components: [
          { name: 'tokenIn', type: 'address' },
          { name: 'tokenOut', type: 'address' },
          { name: 'fee', type: 'uint24' },
          { name: 'recipient', type: 'address' },
          { name: 'deadline', type: 'uint256' },
          { name: 'amountIn', type: 'uint256' },
          { name: 'amountOutMinimum', type: 'uint256' },
          { name: 'sqrtPriceLimitX96', type: 'uint160' },
        ],
      },
    ],
    outputs: [{ name: 'amountOut', type: 'uint256' }],
  },
] as const;

// DEX Router Addresses on Mantle
const DEX_ROUTERS: Record<string, Address> = {
  agni: '0x319B69888b0d11cEC22caA5034e25FfFBDc88421' as Address,
  'merchant-moe': '0xeaEE7EE68874218c3558b40063c42B82D3E7232a' as Address,
  uniswap: '0xC1e7dFE73E1598E3910EF4C7845B68A9Ab6F4c83' as Address,
};

/**
 * SwapService - Handles on-chain swap execution
 * This service executes swaps directly using the user's wallet
 */
class SwapService {
  /**
   * Approve token spending for router
   */
  async approveToken(
    walletClient: WalletClient,
    publicClient: PublicClient,
    tokenAddress: Address,
    spenderAddress: Address,
    amount: bigint,
    userAddress: Address
  ): Promise<Hash> {
    // Check current allowance
    const currentAllowance = await publicClient.readContract({
      address: tokenAddress,
      abi: erc20Abi,
      functionName: 'allowance',
      args: [userAddress, spenderAddress],
    });

    // If allowance is sufficient, no need to approve
    if (currentAllowance >= amount) {
      console.log('✅ Token already approved');
      return '0x' as Hash; // Return dummy hash
    }

    // Approve spending
    const hash = await walletClient.writeContract({
      address: tokenAddress,
      abi: erc20Abi,
      functionName: 'approve',
      args: [spenderAddress, amount],
      account: userAddress,
    });

    // Wait for approval transaction
    const receipt = await publicClient.waitForTransactionReceipt({ hash });

    if (receipt.status === 'reverted') {
      throw new Error('Token approval failed');
    }

    console.log('✅ Token approved:', hash);
    return hash;
  }

  /**
   * Execute swap on specified DEX using Uniswap V3 interface
   */
  async executeSwap(
    params: SwapParams & {
      walletClient: WalletClient;
      publicClient: PublicClient;
      userAddress: Address;
      fromTokenDecimals: number;
      toTokenDecimals: number;
      minAmountOut: string;
    }
  ): Promise<SwapResult> {
    const {
      fromToken,
      toToken,
      amount,
      slippage = 0.5,
      protocol = 'agni',
      walletClient,
      publicClient,
      userAddress,
      fromTokenDecimals,
      minAmountOut,
    } = params;

    try {
      // Get router address for selected protocol
      const routerAddress = DEX_ROUTERS[protocol];
      if (!routerAddress) {
        throw new Error(`Unsupported protocol: ${protocol}`);
      }

      // Parse amounts
      const amountIn = parseUnits(amount, fromTokenDecimals);
      const amountOutMin = parseUnits(minAmountOut, fromTokenDecimals);

      // Calculate slippage (reduce min amount out by slippage %)
      const amountOutMinWithSlippage = (amountOutMin * BigInt(Math.floor((100 - slippage) * 100))) / BigInt(10000);

      // Step 1: Approve token spending
      console.log('Approving token spending...');
      await this.approveToken(
        walletClient,
        publicClient,
        fromToken as Address,
        routerAddress,
        amountIn,
        userAddress
      );

      // Step 2: Prepare swap parameters
      const deadline = BigInt(Math.floor(Date.now() / 1000) + 1200); // 20 minutes from now
      const fee = 3000; // 0.3% fee tier (common for most pairs)

      const swapParams = {
        tokenIn: fromToken as Address,
        tokenOut: toToken as Address,
        fee,
        recipient: userAddress,
        deadline,
        amountIn,
        amountOutMinimum: amountOutMinWithSlippage,
        sqrtPriceLimitX96: BigInt(0), // No price limit
      };

      // Step 3: Execute swap
      console.log('Executing swap...');
      const hash = await walletClient.writeContract({
        address: routerAddress,
        abi: UNISWAP_V3_ROUTER_ABI,
        functionName: 'exactInputSingle',
        args: [swapParams],
        account: userAddress,
      });

      console.log('Swap transaction submitted:', hash);

      // Step 4: Wait for transaction confirmation
      const receipt = await publicClient.waitForTransactionReceipt({
        hash,
        confirmations: 1,
      });

      if (receipt.status === 'reverted') {
        throw new Error('Swap transaction reverted');
      }

      console.log('✅ Swap successful!');

      // Parse logs to get actual output amount (in production, you'd parse the event logs)
      // For now, we'll use the estimated amount
      return {
        txHash: hash,
        fromToken,
        toToken,
        fromAmount: amount,
        toAmount: minAmountOut,
        protocol,
      };
    } catch (error) {
      console.error('Swap failed:', error);
      throw error;
    }
  }

  /**
   * Execute swap via 1inch aggregator API
   * This requires calling 1inch API for route and then executing
   */
  async executeSwap1inch(
    params: SwapParams & {
      walletClient: WalletClient;
      publicClient: PublicClient;
      userAddress: Address;
    }
  ): Promise<SwapResult> {
    // TODO: Implement 1inch swap
    // This would require calling 1inch API to get swap data
    // and then executing the transaction
    throw new Error('1inch swap not yet implemented. Use Agni, Merchant Moe, or Uniswap.');
  }
}

export const swapService = new SwapService();
