import { useQuery } from "@tanstack/react-query";
import { fetcher } from "../helper/api";
import type { CryptoApiData } from "../models/crypto";

const API_URL = "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1";


export default function fetchCryptoData() {
  const { data, isLoading } = useQuery<CryptoApiData[]>({
    queryKey: ['cryptoData'],
    queryFn: () => fetcher(API_URL)
  });

    return {
        users: data || [],
        isLoading: isLoading,
    }  
}