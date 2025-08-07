import React from "react";
import useUser from "../hooks/use-user";


export function UserInfo(){
    const { user, userRequestStatus, getUser } = useUser();

    React.useEffect(() => {
        getUser("charlie789");
    }, [getUser]);

    if (userRequestStatus === "loading") {
        return <p>Loading...</p>;
    }

    return (
        <ul>
            <li>Nome: {user?.name}</li>
            <li>UserName: {user?.id}</li>
        </ul>
    )
}