import { useAuth } from "../utils/auth";
import Login from "./login";

const ProtectedComponent = ({ children }) => {
  const { token } = useAuth();
  if (token) return children;
  return <Login />;
};

export default ProtectedComponent;
