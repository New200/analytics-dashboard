import { useQuery } from '@tanstack/react-query'
import axios from 'axios'

export function useCryptoPrices(ids = ['bitcoin','ethereum']) {
  return useQuery(['crypto', ids], async () => {
    const res = await axios.get('https://api.coingecko.com/api/v3/simple/price', {
      params: { ids: ids.join(','), vs_currencies: 'usd', include_24hr_change: 'true' }
    })
    return res.data
  }, { refetchInterval: 15_000 })
}
