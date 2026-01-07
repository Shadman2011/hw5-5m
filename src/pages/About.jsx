import { useSearchParams } from "react-router-dom";

const users = ["Alex", "John", "Maria", "Anna"];

function About() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("q") || "";

  const filteredUsers = users.filter(user =>
    user.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <h1>About</h1>

      <input
        type="text"
        placeholder="Поиск по имени"
        value={query}
        onChange={(e) => setSearchParams({ q: e.target.value })}
      />

      <ul>
        {filteredUsers.map((user, index) => (
          <li key={index}>{user}</li>
        ))}
      </ul>
    </div>
  );
}

export default About;