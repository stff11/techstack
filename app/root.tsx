import { Outlet, Link } from "react-router-dom";
import { MemoriesProvider } from "./context/MemoriesContext";

export default function Root() {

  return (
    <MemoriesProvider>
        <h1>Welcome to your knowledge base!</h1>

        <nav>
          <Link to="/" className="btn">Home</Link> |{" "}
          <Link to="/add" className="btn">+ Add memory</Link>
        </nav>

        <Outlet />
    </MemoriesProvider>
  );
}