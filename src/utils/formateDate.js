import dayjs from "dayjs";

function formateDate(date) {
  return dayjs(date).format("dddd, MMMM D");
}

export default formateDate;