import { Link } from "react-router-dom";

function Index() {
  return (
    <div>
      <h1>หน้าแรก index</h1>
      <Link to="/home">ไปหน้า Home</Link>
    </div>
  );
}

export default Index;