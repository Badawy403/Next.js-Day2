import Link from "next/link";
import { useEffect, useState } from "react";

const UserProfile = () => {
    const [user, setUser] = useState(null);

    const fetchUser = async () => {
        const res = await fetch("https://dummyjson.com/users");
        const data = await res.json();
        return data;
    };

    useEffect(() => {
        const getUsers = async () => {
            const data = await fetchUser();
            console.log(data);
            setUser(data);
        };
        getUsers();
    }, []);
    return (
        <div className="max-w-5xl mx-auto mt-10 px-4">
            <h1 className="text-3xl font-bold text-blue-600 mb-4">
                Profile Page
            </h1>

            <div className="space-y-2 mb-6">
                <p className="text-gray-600">
                    Name: mohamed badawy
                </p>
                <p className="text-gray-600">
                    Email: mohamed.badawy@gmail.com
                </p>
            </div>

            <Link href="/profile/update">
                <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition">
                    Update Profile
                </button>
            </Link>

            <div className="mt-8">
                <h2 className="text-xl font-semibold mb-3">
                    My Friends
                </h2>

                <div className="flex flex-wrap gap-4">
                    {user &&
                        user.users.map((friend) => (
                            <div
                                key={friend.id}
                                className="border border-gray-200 p-4 rounded-lg shadow-sm"
                            >
                                <p className="text-gray-600">
                                    Name: {friend.firstName} {friend.lastName}
                                </p>
                                <p className="text-gray-600">
                                    Email: {friend.email}
                                </p>
                            </div>
                        ))}
                </div>
            </div>
        </div>
    );
}

export default UserProfile
