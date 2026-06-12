import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiArrowLeft,
  FiCheck,
  FiHome,
  FiImage,
  FiMapPin,
  FiPhone,
} from "react-icons/fi";
import { createRoom } from "../services/roomService";

const facilityOptions = [
  "WiFi",
  "Water",
  "Parking",
  "Kitchen",
  "Attached Bathroom",
  "Balcony",
  "Furnished",
  "Security",
  "Bike Parking",
  "Laundry",
];

const AddRoom = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    roomType: "single-room",
    rent: "",
    deposit: "",
    area: "",
    city: "Kathmandu",
    address: "",
    nearbyLandmark: "",
    facilities: [],
    preferredTenant: "anyone",
    availableFrom: "",
    images: "",
    contactPhone: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((previousData) => ({
      ...previousData,
      [e.target.name]: e.target.value,
    }));
  };

  const handleFacilityChange = (facility) => {
    setFormData((previousData) => {
      const alreadySelected = previousData.facilities.includes(facility);

      return {
        ...previousData,
        facilities: alreadySelected
          ? previousData.facilities.filter((item) => item !== facility)
          : [...previousData.facilities, facility],
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (
      !formData.title ||
      !formData.description ||
      !formData.rent ||
      !formData.area ||
      !formData.address ||
      !formData.availableFrom ||
      !formData.contactPhone
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    if (formData.description.length < 20) {
      setError("Description must be at least 20 characters.");
      return;
    }

    try {
      setLoading(true);

      const imagesArray = formData.images
        ? formData.images
            .split(",")
            .map((image) => image.trim())
            .filter(Boolean)
        : [];

      const payload = {
        ...formData,
        rent: Number(formData.rent),
        deposit: Number(formData.deposit) || 0,
        images: imagesArray,
      };

      await createRoom(payload);

      setSuccess(
        "Room listing submitted successfully. It will be visible after admin approval.",
      );

      setTimeout(() => {
        navigate("/landlord/dashboard");
      }, 1200);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Unable to create room listing. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-slate-50">
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-8 md:px-8">
          <Link
            to="/landlord/dashboard"
            className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-200"
          >
            <FiArrowLeft />
            Back to Dashboard
          </Link>

          <div className="mt-6">
            <p className="text-sm font-bold uppercase tracking-wider text-emerald-600">
              Add Room
            </p>
            <h1 className="mt-2 text-3xl font-extrabold text-slate-950 md:text-4xl">
              Submit a new room or flat listing.
            </h1>
            <p className="mt-3 text-slate-600">
              Your listing will be reviewed by admin before becoming public.
            </p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-8 md:px-8">
        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8"
        >
          {error && (
            <div className="mb-6 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">
              {error}
            </div>
          )}

          {success && (
            <div className="mb-6 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
              {success}
            </div>
          )}

          <SectionTitle icon={FiHome} title="Basic Information" />

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <InputField
              label="Listing Title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Spacious room in Baneshwor"
              required
            />

            <SelectField
              label="Room Type"
              name="roomType"
              value={formData.roomType}
              onChange={handleChange}
              options={[
                { value: "single-room", label: "Single Room" },
                { value: "shared-room", label: "Shared Room" },
                { value: "flat", label: "Flat" },
                { value: "apartment", label: "Apartment" },
                { value: "hostel-room", label: "Hostel Room" },
              ]}
            />

            <InputField
              label="Monthly Rent"
              name="rent"
              type="number"
              value={formData.rent}
              onChange={handleChange}
              placeholder="12000"
              required
            />

            <InputField
              label="Deposit"
              name="deposit"
              type="number"
              value={formData.deposit}
              onChange={handleChange}
              placeholder="12000"
            />

            <SelectField
              label="Preferred Tenant"
              name="preferredTenant"
              value={formData.preferredTenant}
              onChange={handleChange}
              options={[
                { value: "anyone", label: "Anyone" },
                { value: "student", label: "Student" },
                { value: "family", label: "Family" },
                {
                  value: "working-professional",
                  label: "Working Professional",
                },
                { value: "female-only", label: "Female Only" },
                { value: "male-only", label: "Male Only" },
              ]}
            />

            <InputField
              label="Available From"
              name="availableFrom"
              type="date"
              value={formData.availableFrom}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mt-5">
            <label className="text-sm font-semibold text-slate-700">
              Description <span className="text-rose-500">*</span>
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="5"
              placeholder="Describe the room, sunlight, water supply, nearby road, suitable tenant, etc."
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-emerald-400 focus:bg-white"
            />
          </div>

          <div className="my-8 h-px bg-slate-200" />

          <SectionTitle icon={FiMapPin} title="Location Details" />

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <InputField
              label="Area"
              name="area"
              value={formData.area}
              onChange={handleChange}
              placeholder="Baneshwor"
              required
            />

            <InputField
              label="City"
              name="city"
              value={formData.city}
              onChange={handleChange}
              placeholder="Kathmandu"
            />

            <InputField
              label="Full Address"
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="New Baneshwor, near main road"
              required
            />

            <InputField
              label="Nearby Landmark"
              name="nearbyLandmark"
              value={formData.nearbyLandmark}
              onChange={handleChange}
              placeholder="Near Baneshwor Chowk"
            />
          </div>

          <div className="my-8 h-px bg-slate-200" />

          <SectionTitle icon={FiCheck} title="Facilities" />

          <div className="mt-5 flex flex-wrap gap-3">
            {facilityOptions.map((facility) => {
              const selected = formData.facilities.includes(facility);

              return (
                <button
                  type="button"
                  key={facility}
                  onClick={() => handleFacilityChange(facility)}
                  className={`rounded-full border px-4 py-2 text-sm font-bold ${
                    selected
                      ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                      : "border-slate-200 bg-slate-50 text-slate-600 hover:border-emerald-300"
                  }`}
                >
                  {facility}
                </button>
              );
            })}
          </div>

          <div className="my-8 h-px bg-slate-200" />

          <SectionTitle icon={FiImage} title="Images and Contact" />

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <InputField
              label="Image URLs"
              name="images"
              value={formData.images}
              onChange={handleChange}
              placeholder="Paste image URLs separated by comma"
            />

            <InputField
              label="Contact Phone"
              name="contactPhone"
              value={formData.contactPhone}
              onChange={handleChange}
              placeholder="9811111111"
              icon={FiPhone}
              required
            />
          </div>

          <div className="mt-8 rounded-3xl bg-amber-50 p-5 text-sm leading-6 text-amber-800">
            <strong>Note:</strong> For now, use image URLs. In a later step, we
            will add Cloudinary image upload so landlords can upload images
            directly from their device.
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-end">
            <Link
              to="/landlord/dashboard"
              className="rounded-2xl border border-slate-200 bg-white px-6 py-3 text-center text-sm font-bold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </Link>

            <button
              type="submit"
              disabled={loading}
              className="rounded-2xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-600/20 hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? "Submitting..." : "Submit Listing"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

const SectionTitle = ({ icon: Icon, title }) => {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
        <Icon />
      </div>
      <h2 className="text-xl font-extrabold text-slate-950">{title}</h2>
    </div>
  );
};

const InputField = ({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
}) => {
  return (
    <div>
      <label className="text-sm font-semibold text-slate-700">
        {label} {required && <span className="text-rose-500">*</span>}
      </label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-emerald-400 focus:bg-white"
      />
    </div>
  );
};

const SelectField = ({ label, name, value, onChange, options }) => {
  return (
    <div>
      <label className="text-sm font-semibold text-slate-700">{label}</label>
      <select
        name={name}
        value={value}
        onChange={onChange}
        className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-emerald-400 focus:bg-white"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default AddRoom;
