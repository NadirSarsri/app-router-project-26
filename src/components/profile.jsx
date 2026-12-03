import { useAuth } from "../utils/auth";
import { jwtDecode } from "jwt-decode";
const Profile = () => {
  const { token } = useAuth();
  const user = jwtDecode(token);
  // console.log(user);

  return (
    <>
      <h1>Welcome {user.name}</h1>
    </>
  );
};

export default Profile;
