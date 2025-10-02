import React, { useState, useEffect } from "react";
import { createPatient, updatePatient, getPatientById } from '../../../Api/patient';
import { useNavigate, useParams } from "react-router-dom";

const PatientForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "",
    phone: "",
    email: "",
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (id) {
      getPatientById(id).then((patient) => {
        if (patient) {
          setForm({
            name: patient.data.name || "",
            age: patient.data.age || "",
            gender: patient.data.gender || "",
            phone: patient.data.phone || "",
            email: patient.data.email || "",
          });
        }
      });
    }
  }, [id]);

  const validate = () => {
    const newErrors = {};
    if (!form.name) newErrors.name = "Name is required";
    if (!form.age || isNaN(form.age) || form.age <= 0) newErrors.age = "Valid age required";
    if (!form.gender) newErrors.gender = "Gender is required";

    if (!form.phone) {
      newErrors.phone = "Phone is required";
    } else if (!/^[0-9]{10,15}$/.test(form.phone)) {
      newErrors.phone = "Phone must be 10–15 digits";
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

    if (id) {
      await updatePatient(id, form);
    } else {
      await createPatient(form);
    }
    navigate("/patients");
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div>
      <h2>{id ? "Edit Patient" : "Add Patient"}</h2>
<form onSubmit={handleSubmit}>
  <div>
     <label>Name:</label><br />
    <input name="name" value={form.name} onChange={handleChange} />
    {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
  </div>

  <div>
     <label>Age:</label><br />
    <input name="age" value={form.age} onChange={handleChange} />
    {errors.age && <p style={{ color: "red" }}>{errors.age}</p>}
  </div>

    <div>
           <label>Gender:</label>
           <select name="gender" value={form.gender} onChange={handleChange}>
             <option value="male">Male</option>
             <option value="female">Female</option>
             <option value="other">Other</option>
           </select>
         </div>

  <div>
     <label>Phone:</label><br />
    <input name="phone" value={form.phone} onChange={handleChange} />
    {errors.phone && <p style={{ color: "red" }}>{errors.phone}</p>}
  </div>

  <div>
     <label>Email:</label><br />
    <input name="email"  value={form.email} onChange={handleChange} />
    {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
  </div>

  <button type="submit">{id ? "Update" : "Create"}</button>
</form>

    </div>
  );
};

export default PatientForm;
