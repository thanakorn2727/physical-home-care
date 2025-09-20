import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <h1 className="text-3xl font-bold underline">หน้าแรก</h1>
      <Link to="/about">ไปหน้า About</Link>
    </div>
  );
}

export default Home;