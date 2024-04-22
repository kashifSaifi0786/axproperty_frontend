import { useSelector } from "react-redux";

const UserLable = () => {
  const { auth } = useSelector((state) => state.auth);

  return (
    <div>
      Welcome {auth?.name} {auth?.lastName}
    </div>
  );
};

export default UserLable;
