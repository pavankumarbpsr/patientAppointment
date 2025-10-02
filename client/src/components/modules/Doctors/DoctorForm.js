import React, { useState, useEffect } from "react";
import { createDoctor, updateDoctor, getDoctorById } from '../../../Api/doctor';
import { useNavigate, useParams } from "react-router-dom";

const DoctorForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [form, setForm] = useState({
    name: "",
    specialty: "",
    phone: "",
    email: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (id) {
      setLoading(true);
      getDoctorById(id)
        .then((doctor) => {
          console.log("doctor========>", doctor);
          if (doctor) {
            setForm({
              name: doctor.data.name || "",
              specialty: doctor.data.specialty || "",
              phone: doctor.data.phone || "",
              email: doctor.data.email || "",
            });
          }
        })
        .catch((err) => console.error("Error fetching doctor:", err))
        .finally(() => setLoading(false));
    }
  }, [id]);

  const validate = () => {
    const newErrors = {};
    if (!form.name) newErrors.name = "Name is required";
    if (!form.specialty) newErrors.specialty = "Specialty is required";
    if (!form.phone) {
      newErrors.phone = "Phone is required";
    } else if (!/^[0-9]{10,15}$/.test(form.phone)) {
      newErrors.phone = "Phone must be 10-15 digits only";
    }
    if (!form.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Invalid email format";
    }
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    try {
      if (id) {
        await updateDoctor(id, form);
      } else {
        await createDoctor(form);
      }
      navigate("/doctors");
    } catch (error) {
      console.error(error);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h2>{id ? "Edit Doctor" : "Add Doctor"}</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Name:</label><br />
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
          />
          {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
        </div>

        <div>
          <label>Specialty:</label><br />
          <input
            name="specialty"
            value={form.specialty}
            onChange={handleChange}
          />
          {errors.specialty && <p style={{ color: "red" }}>{errors.specialty}</p>}
        </div>

        <div>
          <label>Phone:</label><br />
          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
          />
          {errors.phone && <p style={{ color: "red" }}>{errors.phone}</p>}
        </div>

        <div>
          <label>Email:</label><br />
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
          />
          {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
        </div>

        <button type="submit">{id ? "Update" : "Create"}</button>
      </form>
    </div>
  );
};

export default DoctorForm;
