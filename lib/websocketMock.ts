import type { PriceUpdate } from "@/types/token";

type SubscriptionCallback = (update: PriceUpdate) => void;

/**
 * Mock WebSocket service for real-time price updates
 */
class WebSocketMock {
  private subscribers: Set<SubscriptionCallback> = new Set();
  private intervalId: NodeJS.Timeout | null = null;
  private isRunning = false;
  private tokenIds: Set<string> = new Set();

  /**
   * Subscribe to price updates
   */
  subscribe(callback: SubscriptionCallback): () => void {
    this.subscribers.add(callback);
    this.start();

    // Return unsubscribe function
    return () => {
      this.subscribers.delete(callback);
      if (this.subscribers.size === 0) {
        this.stop();
      }
    };
  }

  /**
   * Add token IDs to track
   */
  trackTokens(tokenIds: string[]) {
    this.tokenIds = new Set(tokenIds);
  }

  /**
   * Start the mock WebSocket updates
   */
  private start() {
    if (this.isRunning) return;

    this.isRunning = true;
    // Simulate real-time updates every 2 seconds
    this.intervalId = setInterval(() => {
      this.broadcastUpdates();
    }, 2000);

    // Initial broadcast
    this.broadcastUpdates();
  }

  /**
   * Stop the mock WebSocket updates
   */
  private stop() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.isRunning = false;
  }

  /**
   * Broadcast price updates to all subscribers
   */
  private broadcastUpdates() {
    const updates: PriceUpdate[] = Array.from(this.tokenIds).map((tokenId) => {
      // Simulate price changes (±5% max change)
      const priceChange = (Math.random() - 0.5) * 10;
      const basePrice = 0.1 + Math.random() * 1000;
      const newPrice = basePrice * (1 + priceChange / 100);

      return {
        tokenId,
        price: newPrice,
        priceChange24h: (Math.random() - 0.5) * 40,
        volume24h: Math.random() * 10000000,
        timestamp: Date.now(),
      };
    });

    updates.forEach((update) => {
      this.subscribers.forEach((callback) => {
        // Add small delay to simulate network latency
        setTimeout(() => {
          callback(update);
        }, Math.random() * 100);
      });
    });
  }

  /**
   * Cleanup
   */
  destroy() {
    this.stop();
    this.subscribers.clear();
    this.tokenIds.clear();
  }
}

export const websocketMock = new WebSocketMock();


