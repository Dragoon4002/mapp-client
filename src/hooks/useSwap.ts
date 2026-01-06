import { useState, useCallback } from 'react';
import { mantleSwapService } from '../services/mantleService';
import type { SwapQuote, SwapParams, SwapResult, DEXProtocol } from '../types/mantle';

export const useSwap = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const [quote, setQuote] = useState<SwapQuote | null>(null);
  const [quotes, setQuotes] = useState<SwapQuote[]>([]);

  /**
   * Get a swap quote from a specific protocol
   */
  const getQuote = useCallback(async (params: SwapParams): Promise<SwapQuote | null> => {
    try {
      setLoading(true);
      setError(null);

      const quoteData = await mantleSwapService.getSwapQuote(params);
      setQuote(quoteData);
      return quoteData;
    } catch (err) {
      const error = err as Error;
      setError(error);
      console.error('Failed to get swap quote:', error);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Get quotes from multiple DEX protocols
   */
  const getBestQuote = useCallback(async (
    fromToken: string,
    toToken: string,
    amount: string
  ): Promise<SwapQuote[]> => {
    try {
      setLoading(true);
      setError(null);

      const quotesData = await mantleSwapService.getBestQuote({
        fromToken,
        toToken,
        amount,
      });

      setQuotes(quotesData);

      // Set the best quote as the primary quote
      if (quotesData.length > 0) {
        const bestQuote = quotesData.reduce((best, current) =>
          parseFloat(current.toAmount) > parseFloat(best.toAmount) ? current : best
        );
        setQuote(bestQuote);
      }

      return quotesData;
    } catch (err) {
      const error = err as Error;
      setError(error);
      console.error('Failed to get best quote:', error);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Execute a swap
   * Note: This requires backend implementation
   */
  const executeSwap = useCallback(async (params: SwapParams): Promise<SwapResult | null> => {
    try {
      setLoading(true);
      setError(null);

      const result = await mantleSwapService.executeSwap(params);
      return result;
    } catch (err) {
      const error = err as Error;
      setError(error);
      console.error('Failed to execute swap:', error);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Clear quote data
   */
  const clearQuote = useCallback(() => {
    setQuote(null);
    setQuotes([]);
    setError(null);
  }, []);

  return {
    loading,
    error,
    quote,
    quotes,
    getQuote,
    getBestQuote,
    executeSwap,
    clearQuote,
  };
};

/**
 * Hook to check if Mantle swap service is available
 */
export const useSwapAvailable = () => {
  const [available, setAvailable] = useState(false);

  const checkAvailability = useCallback(async () => {
    try {
      await mantleSwapService.initialize();
      setAvailable(mantleSwapService.isAvailable());
    } catch (err) {
      console.error('Failed to initialize Mantle service:', err);
      setAvailable(false);
    }
  }, []);

  return {
    available,
    checkAvailability,
  };
};
