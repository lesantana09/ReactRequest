import { useQuery } from "@tanstack/react-query";
import type { User } from "../models/user";
import { fetcher } from "../helper/api";

export default function UserUsers(){
    const queryKey = '/users';
    const {data, isLoading} = useQuery<User[]>({
        queryKey: queryKey.split('/'),
        queryFn: () => fetcher(queryKey),
    });

    return {
        users: data || [],
        isLoading: isLoading,
    }
}