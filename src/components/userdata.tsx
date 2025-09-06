type User = { 
    id: number; 
    name: string;
}
async function getUsers() {    
    const res = await fetch('https://jsonplaceholder.typicode.com/users', { cache: 'no-store' });
    if (!res.ok) {
        throw new Error('Failed to fetch users');
    }
    const data = await res.json();
    return data;
}
export default async function UserData() {
    const users = await getUsers(); 
    return (
        <ul className="mt-4 items-center">
          {users.map((user: User) => (
            <li key={user.id} className="text-lg">{user.name}</li>
          ))}
        </ul>  
    );
}