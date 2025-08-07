import React from "react";
import { api, fetcher } from "../helper/api";
import type { User } from "../models/user";

export default function useUser() {
    const [user, setUser] = React.useState<User | null>(null);
    const [requestStatus, setRequestStatus] = React.useState<"idle" | "loading" | "saving">('idle');

    const getUser = React.useCallback(async (username: string) => {
        try{
            setRequestStatus("loading");

            const data = await fetcher(`/users/${username}`);

            setUser(data)
        } catch (error) {
            console.error("Error fetching user:", error);
            alert("Error fetching user data. Please try again later.");
        } finally {
            setRequestStatus("idle");
        }
    }, []);

    async function createUser(payload : User) {
        try {
            setRequestStatus("saving");
            await api('/users',{method: 'POST', body: JSON.stringify(payload)});
            alert("User created successfully!");

        } catch (error) {
            console.error("Error creating user:", error);
            alert("Error creating user. Please try again later.");
        }finally {
            setRequestStatus("idle");
        }
    }
        

    return {
        user,
        userRequestStatus: requestStatus,
        getUser,
        createUser
    };
}