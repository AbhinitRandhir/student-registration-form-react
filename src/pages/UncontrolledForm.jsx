import { useRef, useState } from "react";
import "../components/Form.css";

function UncontrolledForm() {

  // Refs
  const nameRef = useRef();
  const emailRef = useRef();
  const mobileRef = useRef();
  const courseRef = useRef();
  const maleRef = useRef();
  const femaleRef = useRef();
  const cityRef = useRef();

  // Error State
  const [errors, setErrors] = useState({});

  // Validation
  const validate = () => {
    let newErrors = {};

    const name = nameRef.current.value.trim();
    const email = emailRef.current.value.trim();
    const mobile = mobileRef.current.value.trim();
    const course = courseRef.current.value;
    const gender = maleRef.current.checked
      ? "Male"
      : femaleRef.current.checked
      ? "Female"
      : "";
    const city = cityRef.current.value.trim();

    if (!name) {
      newErrors.name = "Name is required";
    }

    if (!email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Enter a valid email";
    }

    if (!mobile) {
      newErrors.mobile = "Mobile Number is required";
    } else if (!/^[0-9]{10}$/.test(mobile)) {
      newErrors.mobile = "Mobile Number must be 10 digits";
    }

    if (!course) {
      newErrors.course = "Please select a course";
    }

    if (!gender) {
      newErrors.gender = "Please select gender";
    }

    if (!city) {
      newErrors.city = "City is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    console.log("Student Details");
    console.log("Name :", nameRef.current.value);
    console.log("Email :", emailRef.current.value);
    console.log("Mobile :", mobileRef.current.value);
    console.log("Course :", courseRef.current.value);
    console.log(
      "Gender :",
      maleRef.current.checked ? "Male" : "Female"
    );
    console.log("City :", cityRef.current.value);

    alert("Student Registered Successfully");

    // Reset Form
    nameRef.current.value = "";
    emailRef.current.value = "";
    mobileRef.current.value = "";
    courseRef.current.value = "";
    maleRef.current.checked = false;
    femaleRef.current.checked = false;
    cityRef.current.value = "";

    setErrors({});
  };

  return (
    <div className="container mt-5 mb-5">
      <div className="row justify-content-center">
        <div className="col-lg-7">

          <div className="card shadow">

            <div className="card-header bg-success text-white text-center">
              <h3>Uncontrolled Student Registration Form</h3>
            </div>

            <div className="card-body">

              <form onSubmit={handleSubmit}>

                {/* Full Name */}
                <div className="mb-3">
                  <label className="form-label">
                    Full Name
                  </label>

                  <input
                    type="text"
                    className={`form-control ${errors.name && "is-invalid"}`}
                    placeholder="Enter your full name"
                    ref={nameRef}
                  />

                  <small className="text-danger">
                    {errors.name}
                  </small>
                </div>

                {/* Email */}
                <div className="mb-3">
                  <label className="form-label">
                    Email
                  </label>

                  <input
                    type="email"
                    className={`form-control ${errors.email && "is-invalid"}`}
                    placeholder="Enter your email address"
                    ref={emailRef}
                  />

                  <small className="text-danger">
                    {errors.email}
                  </small>
                </div>

                {/* Mobile */}
                <div className="mb-3">
                  <label className="form-label">
                    Mobile Number
                  </label>

                  <input
                    type="text"
                    className={`form-control ${errors.mobile && "is-invalid"}`}
                    placeholder="Enter your 10-digit mobile number"
                    ref={mobileRef}
                  />

                  <small className="text-danger">
                    {errors.mobile}
                  </small>
                </div>

                                {/* Course */}
                <div className="mb-3">
                  <label className="form-label">
                    Course
                  </label>

                  <select
                    className={`form-select ${errors.course && "is-invalid"}`}
                    ref={courseRef}
                  >
                    <option value="">-- Select Course --</option>
                    <option value="Java">Java</option>
                    <option value="Python">Python</option>
                    <option value="Data Science">Data Science</option>
                  </select>

                  <small className="text-danger">
                    {errors.course}
                  </small>
                </div>

                {/* Gender */}
                <div className="mb-3">
                  <label className="form-label d-block">
                    Select Gender
                  </label>

                  <div className="form-check form-check-inline">
                    <input
                      type="radio"
                      className="form-check-input"
                      name="gender"
                      value="Male"
                      ref={maleRef}
                    />

                    <label className="form-check-label">
                      Male
                    </label>
                  </div>

                  <div className="form-check form-check-inline">
                    <input
                      type="radio"
                      className="form-check-input"
                      name="gender"
                      value="Female"
                      ref={femaleRef}
                    />

                    <label className="form-check-label">
                      Female
                    </label>
                  </div>

                  <br />

                  <small className="text-danger">
                    {errors.gender}
                  </small>
                </div>

                {/* City */}
                <div className="mb-3">
                  <label className="form-label">
                    City
                  </label>

                  <input
                    type="text"
                    className={`form-control ${errors.city && "is-invalid"}`}
                    placeholder="Enter your city"
                    ref={cityRef}
                  />

                  <small className="text-danger">
                    {errors.city}
                  </small>
                </div>

                {/* Submit Button */}
                <div className="text-center">
                  <button
                    type="submit"
                    className="btn btn-success"
                  >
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

export default UncontrolledForm;