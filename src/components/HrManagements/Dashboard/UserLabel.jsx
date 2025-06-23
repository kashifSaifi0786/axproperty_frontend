import { useSelector } from "react-redux";

const UserLable = () => {
  const { auth } = useSelector((state) => state.auth);

  return (
    <>
      Welcome {auth?.name} {auth?.lastName}
    </>
  );
};

export default UserLable;
