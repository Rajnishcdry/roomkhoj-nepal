import API from "./api";

export const getApprovedRooms = async () => {
  const response = await API.get("/rooms");
  return response.data;
};

export const getRoomById = async (roomId) => {
  const response = await API.get(`/rooms/${roomId}`);
  return response.data;
};

export const createRoom = async (roomData) => {
  const response = await API.post("/rooms", roomData);
  return response.data;
};

export const getMyRooms = async () => {
  const response = await API.get("/rooms/my-rooms");
  return response.data;
};
