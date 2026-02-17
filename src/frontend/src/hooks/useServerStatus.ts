import { useQuery } from '@tanstack/react-query';

interface ServerStatusResponse {
  online: boolean;
  ip: string;
  port: number;
  hostname?: string;
  players?: {
    online: number;
    max: number;
    list?: string[];
  };
  version?: string;
  motd?: {
    raw?: string[];
    clean?: string[];
    html?: string[];
  };
  protocol?: number;
  software?: string;
}

export function useServerStatus() {
  return useQuery<ServerStatusResponse>({
    queryKey: ['serverStatus'],
    queryFn: async () => {
      const response = await fetch('https://api.mcsrvstat.us/2/lylaex.pikz.online:25246');
      if (!response.ok) {
        throw new Error('Failed to fetch server status');
      }
      return response.json();
    },
    refetchInterval: 45000, // Refresh every 45 seconds
    staleTime: 30000, // Consider data stale after 30 seconds
    retry: 3,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 10000),
  });
}
