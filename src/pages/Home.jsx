import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div>
      <h1>Home</h1>
      <button onClick={() => navigate("/user/5")}>
        Перейти к пользователю 5
      </button>
    </div>
  );
}

export default Home;