import { useState } from "react";
import "../components/Form.css";

function ControlledForm() {
  // Form State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [course, setCourse] = useState("");
  const [gender, setGender] = useState("");
  const [city, setCity] = useState("");

  // Error State
  const [errors, setErrors] = useState({});

  // Validation Function
  const validate = () => {
    let newErrors = {};

    // Name
    if (!name.trim()) {
      newErrors.name = "Name is required";
    }

    // Email
    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Enter a valid email";
    }

    // Mobile
    if (!mobile.trim()) {
      newErrors.mobile = "Mobile Number is required";
    } else if (!/^[6-9]\d{9}$/.test(mobile)) {
      newErrors.mobile = "Enter a valid 10-digit mobile number";
    } else if (mobile === "0000000000") {
      newErrors.mobile = "0000000000 is not a valid mobile number";
    }

    // Course
    if (!course) {
      newErrors.course = "Please select a course";
    }

    // Gender
    if (!gender) {
      newErrors.gender = "Please select gender";
    }

    // City
    if (!city.trim()) {
      newErrors.city = "City is required";
    } else if (!/^[A-Za-z\s]{3,20}$/.test(city)) {
      newErrors.city =
        "City name must contain only letters and be 3 to 20 characters long";
    } else if (/(.)\1{4,}/.test(city)) {
      newErrors.city = "Repeated characters are not allowed";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    console.log("Student Details");
    console.log("Name :", name);
    console.log("Email :", email);
    console.log("Mobile :", mobile);
    console.log("Course :", course);
    console.log("Gender :", gender);
    console.log("City :", city);

    alert("Student Registered Successfully");

    // Reset Form
    setName("");
    setEmail("");
    setMobile("");
    setCourse("");
    setGender("");
    setCity("");
    setErrors({});
  };

  return (
    <div className="container mt-5 mb-5">
      <div className="row justify-content-center">
        <div className="col-lg-7">
          <div className="card shadow">
            <div className="card-header bg-primary text-white text-center">
              <h3>Controlled Student Registration Form</h3>
            </div>

            <div className="card-body">
              <form onSubmit={handleSubmit}>
                {/* Name */}
                <div className="mb-3">
                  <label className="form-label">Full Name</label>

                  <input
                    type="text"
                    className={`form-control ${errors.name && "is-invalid"}`}
                    placeholder="Enter Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />

                  <small className="text-danger">{errors.name}</small>
                </div>

                {/* Email */}

                <div className="mb-3">
                  <label className="form-label">Email</label>

                  <input
                    type="email"
                    className={`form-control ${errors.email && "is-invalid"}`}
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />

                  <small className="text-danger">{errors.email}</small>
                </div>

                {/* Mobile */}

                <div className="mb-3">
                  <label className="form-label">Mobile Number</label>

                  <input
                    type="text"
                    className={`form-control ${errors.mobile && "is-invalid"}`}
                    placeholder="Enter Mobile Number"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                  />

                  <small className="text-danger">{errors.mobile}</small>
                </div>

                {/* Course */}

                <div className="mb-3">
                  <label className="form-label">Course</label>

                  <select
                    className={`form-select ${errors.course && "is-invalid"}`}
                    value={course}
                    onChange={(e) => setCourse(e.target.value)}
                  >
                    <option value="">Select Course</option>
                    <option>Java</option>
                    <option>Python</option>
                    <option>Data Science</option>
                  </select>

                  <small className="text-danger">{errors.course}</small>
                </div>

                {/* Gender */}

                <div className="mb-3">
                  <label className="form-label d-block">Gender</label>

                  <div className="form-check form-check-inline">
                    <input
                      className="form-check-input"
                      type="radio"
                      name="gender"
                      value="Male"
                      checked={gender === "Male"}
                      onChange={(e) => setGender(e.target.value)}
                    />

                    <label className="form-check-label">Male</label>
                  </div>

                  <div className="form-check form-check-inline">
                    <input
                      className="form-check-input"
                      type="radio"
                      name="gender"
                      value="Female"
                      checked={gender === "Female"}
                      onChange={(e) => setGender(e.target.value)}
                    />

                    <label className="form-check-label">Female</label>
                  </div>

                  <br />

                  <small className="text-danger">{errors.gender}</small>
                </div>

                {/* City */}

                <div className="mb-3">
                  <label className="form-label">City</label>

                  <input
                    type="text"
                    className={`form-control ${errors.city && "is-invalid"}`}
                    placeholder="Enter City"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  />

                  <small className="text-danger">{errors.city}</small>
                </div>

                <div className="text-center">
                  <button type="submit" className="btn btn-primary">
                    Register
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ControlledForm;
