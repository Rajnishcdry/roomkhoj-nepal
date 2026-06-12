import API from "./api";

export const createInquiry = async (inquiryData) => {
  const response = await API.post("/inquiries", inquiryData);
  return response.data;
};

export const getMyInquiries = async () => {
  const response = await API.get("/inquiries/my-inquiries");
  return response.data;
};

export const getLandlordInquiries = async () => {
  const response = await API.get("/inquiries/landlord");
  return response.data;
};

export const updateInquiryStatus = async (inquiryId, status) => {
  const response = await API.patch(`/inquiries/${inquiryId}/status`, {
    status,
  });

  return response.data;
};
