import dayjs from "dayjs";

export const formatDate = (date) => {
  return dayjs(date).format("DD/MM/YYYY");
};
export const formatTime = (date) => {
  return dayjs(date).format("hh:mm A");
};
