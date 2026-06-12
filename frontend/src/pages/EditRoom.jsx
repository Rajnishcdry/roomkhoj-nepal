import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { FiArrowLeft, FiCheck, FiHome, FiImage, FiMapPin, FiPhone } from "react-icons/fi";
import { getRoomById, updateMyRoom } from "../services/roomService";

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

const initialForm = {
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
};

const EditRoom = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState(initialForm);
  const [pageLoading, setPageLoading] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const fetchRoom = async () => {
      try {
        setPageLoading(true);
        setError("");
        const data = await getRoomById(id);
        const room = data.room;

        setFormData({
          title: room.title || "",
          description: room.description || "",
          roomType: room.roomType || "single-room",
          rent: room.rent || "",
          deposit: room.deposit || "",
          area: room.area || "",
          city: room.city || "Kathmandu",
          address: room.address || "",
          nearbyLandmark: room.nearbyLandmark || "",
          facilities: room.facilities || [],
          preferredTenant: room.preferredTenant || "anyone",
          availableFrom: room.availableFrom ? room.availableFrom.slice(0, 10) : "",
          images: room.images?.join(", ") || "",
          contactPhone: room.contactPhone || "",
        });
      } catch (error) {
        setError(error.response?.data?.message || "Unable to load room details.");
      } finally {
        setPageLoading(false);
      }
    };

    fetchRoom();
  }, [id]);

  const handleChange = (e) => {
    setFormData((previous) => ({ ...previous, [e.target.name]: e.target.value }));
  };

  const handleFacilityChange = (facility) => {
    setFormData((previous) => {
      const alreadySelected = previous.facilities.includes(facility);
      return {
        ...previous,
        facilities: alreadySelected
          ? previous.facilities.filter((item) => item !== facility)
          : [...previous.facilities, facility],
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!formData.title || !formData.description || !formData.rent || !formData.area || !formData.address || !formData.availableFrom || !formData.contactPhone) {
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
        ? formData.images.split(",").map((image) => image.trim()).filter(Boolean)
        : [];

      await updateMyRoom(id, {
        ...formData,
        rent: Number(formData.rent),
        deposit: Number(formData.deposit) || 0,
        images: imagesArray,
      });

      setSuccess("Room updated successfully. If it was approved, it has been sent for admin review again.");
      setTimeout(() => navigate("/landlord/dashboard"), 1200);
    } catch (error) {
      setError(error.response?.data?.message || "Unable to update room listing.");
    } finally {
      setLoading(false);
    }
  };

  const imagePreview = formData.images
    ? formData.images.split(",").map((image) => image.trim()).filter(Boolean)[0]
    : "";

  if (pageLoading) {
    return (
      <section className="mx-auto max-w-5xl px-4 py-12 md:px-8">
        <div className="h-[600px] animate-pulse rounded-3xl bg-white" />
      </section>
    );
  }

  return (
    <section className="bg-slate-50">
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-8 md:px-8">
          <Link to="/landlord/dashboard" className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-bold text-slate-600 hover:bg-slate-200">
            <FiArrowLeft /> Back to Dashboard
          </Link>
          <div className="mt-6">
            <p className="text-sm font-bold uppercase tracking-wider text-emerald-600">Edit Listing</p>
            <h1 className="mt-2 text-3xl font-extrabold text-slate-950 md:text-4xl">Update your room or flat listing.</h1>
            <p className="mt-3 text-slate-600">Changes to approved listings will be sent for admin review again.</p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-4 py-8 md:px-8">
        <form onSubmit={handleSubmit} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          {error && <Alert type="error" message={error} />}
          {success && <Alert type="success" message={success} />}

          <SectionTitle icon={FiHome} title="Basic Information" />
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <InputField label="Listing Title" name="title" value={formData.title} onChange={handleChange} required />
            <SelectField label="Room Type" name="roomType" value={formData.roomType} onChange={handleChange} options={[
              { value: "single-room", label: "Single Room" },
              { value: "shared-room", label: "Shared Room" },
              { value: "flat", label: "Flat" },
              { value: "apartment", label: "Apartment" },
              { value: "hostel-room", label: "Hostel Room" },
            ]} />
            <InputField label="Monthly Rent" name="rent" type="number" value={formData.rent} onChange={handleChange} required />
            <InputField label="Deposit" name="deposit" type="number" value={formData.deposit} onChange={handleChange} />
            <SelectField label="Preferred Tenant" name="preferredTenant" value={formData.preferredTenant} onChange={handleChange} options={[
              { value: "anyone", label: "Anyone" },
              { value: "student", label: "Student" },
              { value: "family", label: "Family" },
              { value: "working-professional", label: "Working Professional" },
              { value: "female-only", label: "Female Only" },
              { value: "male-only", label: "Male Only" },
            ]} />
            <InputField label="Available From" name="availableFrom" type="date" value={formData.availableFrom} onChange={handleChange} required />
          </div>

          <div className="mt-5">
            <label className="text-sm font-semibold text-slate-700">Description <span className="text-rose-500">*</span></label>
            <textarea name="description" value={formData.description} onChange={handleChange} rows="5" className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-emerald-400 focus:bg-white" />
          </div>

          <div className="my-8 h-px bg-slate-200" />
          <SectionTitle icon={FiMapPin} title="Location Details" />
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <InputField label="Area" name="area" value={formData.area} onChange={handleChange} required />
            <InputField label="City" name="city" value={formData.city} onChange={handleChange} required />
            <InputField label="Full Address" name="address" value={formData.address} onChange={handleChange} required />
            <InputField label="Nearby Landmark" name="nearbyLandmark" value={formData.nearbyLandmark} onChange={handleChange} />
          </div>

          <div className="my-8 h-px bg-slate-200" />
          <SectionTitle icon={FiCheck} title="Facilities" />
          <div className="mt-5 flex flex-wrap gap-3">
            {facilityOptions.map((facility) => (
              <button key={facility} type="button" onClick={() => handleFacilityChange(facility)} className={`rounded-full px-4 py-2 text-sm font-bold ${formData.facilities.includes(facility) ? "bg-emerald-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>
                {facility}
              </button>
            ))}
          </div>

          <div className="my-8 h-px bg-slate-200" />
          <SectionTitle icon={FiImage} title="Images and Contact" />
          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <div>
              <InputField label="Image URLs" name="images" value={formData.images} onChange={handleChange} placeholder="Paste image URLs separated by comma" />
              <p className="mt-2 text-xs text-slate-500">For now, use comma-separated image URLs. This gives image preview without extra upload setup.</p>
            </div>
            <InputField label="Contact Phone" name="contactPhone" value={formData.contactPhone} onChange={handleChange} required icon={FiPhone} />
          </div>

          {imagePreview && <img src={imagePreview} alt="Preview" className="mt-5 h-48 w-full rounded-3xl object-cover" />}

          <button type="submit" disabled={loading} className="mt-8 w-full rounded-2xl bg-emerald-600 px-6 py-4 text-sm font-bold text-white hover:bg-emerald-700 disabled:opacity-60">
            {loading ? "Updating Listing..." : "Update Listing"}
          </button>
        </form>
      </div>
    </section>
  );
};

const Alert = ({ type, message }) => (
  <div className={`mb-6 rounded-2xl border px-4 py-3 text-sm font-semibold ${type === "success" ? "border-emerald-200 bg-emerald-50 text-emerald-700" : "border-rose-200 bg-rose-50 text-rose-700"}`}>{message}</div>
);

const SectionTitle = ({ icon: Icon, title }) => (
  <div className="flex items-center gap-3"><div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700"><Icon /></div><h2 className="text-xl font-extrabold text-slate-950">{title}</h2></div>
);

const InputField = ({ label, required = false, icon: Icon, ...props }) => (
  <div>
    <label className="text-sm font-semibold text-slate-700">{label} {required && <span className="text-rose-500">*</span>}</label>
    <div className="mt-2 flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 focus-within:border-emerald-400 focus-within:bg-white">
      {Icon && <Icon className="text-slate-400" />}
      <input className="w-full bg-transparent text-sm outline-none" {...props} />
    </div>
  </div>
);

const SelectField = ({ label, options, ...props }) => (
  <div>
    <label className="text-sm font-semibold text-slate-700">{label}</label>
    <select className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none focus:border-emerald-400 focus:bg-white" {...props}>
      {options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
    </select>
  </div>
);

export default EditRoom;
