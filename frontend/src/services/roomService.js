import API from "./api";

export const getApprovedRooms = async () => {
  const response = await API.get("/rooms");
  return response.data;
};

export const getRoomById = async (roomId) => {
  const response = await API.get(`/rooms/${roomId}`);
  return response.data;
};
