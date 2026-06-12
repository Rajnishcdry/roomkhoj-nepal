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

export const adminGetRoomStats = async () => {
  const response = await API.get("/rooms/admin/stats");
  return response.data;
};

export const adminGetAllRooms = async () => {
  const response = await API.get("/rooms/admin/all");
  return response.data;
};

export const adminUpdateRoomStatus = async (roomId, status) => {
  const response = await API.patch(`/rooms/admin/${roomId}/status`, {
    status,
  });

  return response.data;
};

export const saveRoom = async (roomId) => {
  const response = await API.post(`/auth/saved-rooms/${roomId}`);
  return response.data;
};

export const removeSavedRoom = async (roomId) => {
  const response = await API.delete(`/auth/saved-rooms/${roomId}`);
  return response.data;
};

export const getSavedRooms = async () => {
  const response = await API.get("/auth/saved-rooms");
  return response.data;
};


export const updateMyRoom = async (roomId, roomData) => {
  const response = await API.put(`/rooms/my-rooms/${roomId}`, roomData);
  return response.data;
};

export const deleteMyRoom = async (roomId) => {
  const response = await API.delete(`/rooms/my-rooms/${roomId}`);
  return response.data;
};
