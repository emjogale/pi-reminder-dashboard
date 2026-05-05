export const timeInMinutes = (time) => {
  const timeArray = time.split(":").map((item) => parseInt(item));
  return timeArray[0] * 60 + timeArray[1];
};
