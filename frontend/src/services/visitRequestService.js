import API from "./api";

export const createVisitRequest = async (visitData) => {
  const response = await API.post("/visit-requests", visitData);
  return response.data;
};

export const getMyVisitRequests = async () => {
  const response = await API.get("/visit-requests/my-requests");
  return response.data;
};

export const getLandlordVisitRequests = async () => {
  const response = await API.get("/visit-requests/landlord");
  return response.data;
};

export const updateVisitRequestStatus = async (
  visitRequestId,
  status,
  landlordNote = "",
) => {
  const response = await API.patch(`/visit-requests/${visitRequestId}/status`, {
    status,
    landlordNote,
  });

  return response.data;
};
