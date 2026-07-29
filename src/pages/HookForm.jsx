import { useForm } from "react-hook-form";
import "../components/Form.css";

function HookForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("Student Details");
    console.table(data);

    alert("Student Registered Successfully");

    reset();
  };

  return (
    <div className="container mt-5 mb-5">
      <div className="row justify-content-center">

        <div className="col-lg-7">

          <div className="card shadow">

            <div className="card-header bg-danger text-white text-center">
              <h3>React Hook Form</h3>
            </div>

            <div className="card-body">

              <form onSubmit={handleSubmit(onSubmit)}>

                {/* Name */}

                <div className="mb-3">

                  <label className="form-label">
                    Full Name
                  </label>

                  <input
                    type="text"
                    className={`form-control ${errors.name ? "is-invalid" : ""}`}
                    placeholder="Enter Full Name"
                    {...register("name", {
                      required: "Name is required",
                    })}
                  />

                  <small className="text-danger">
                    {errors.name?.message}
                  </small>

                </div>

                {/* Email */}

                <div className="mb-3">

                  <label className="form-label">
                    Email
                  </label>

                  <input
                    type="email"
                    className={`form-control ${errors.email ? "is-invalid" : ""}`}
                    placeholder="Enter Email"
                    {...register("email", {
                      required: "Email is required",
                      pattern: {
                        value: /^\S+@\S+\.\S+$/,
                        message: "Enter a valid Email",
                      },
                    })}
                  />

                  <small className="text-danger">
                    {errors.email?.message}
                  </small>

                </div>

                {/* Mobile */}

                <div className="mb-3">

                  <label className="form-label">
                    Mobile Number
                  </label>

                  <input
                    type="text"
                    className={`form-control ${errors.mobile ? "is-invalid" : ""}`}
                    placeholder="Enter Mobile Number"
                    {...register("mobile", {
                      required: "Mobile Number is required",
                      pattern: {
                        value: /^[0-9]{10}$/,
                        message: "Mobile Number must be exactly 10 digits",
                      },
                    })}
                  />

                  <small className="text-danger">
                    {errors.mobile?.message}
                  </small>

                </div>

                {/* Course */}

                <div className="mb-3">

                  <label className="form-label">
                    Course
                  </label>

                  <select
                    className={`form-select ${errors.course ? "is-invalid" : ""}`}
                    {...register("course", {
                      required: "Course is required",
                    })}
                  >
                    <option value="">Select Course</option>
                    <option>Java</option>
                    <option>Python</option>
                    <option>Data Science</option>
                  </select>

                  <small className="text-danger">
                    {errors.course?.message}
                  </small>

                </div>

                {/* Gender */}

                <div className="mb-3">

                  <label className="form-label d-block">
                    Gender
                  </label>

                  <div className="form-check form-check-inline">

                    <input
                      className="form-check-input"
                      type="radio"
                      value="Male"
                      {...register("gender", {
                        required: "Gender is required",
                      })}
                    />

                    <label className="form-check-label">
                      Male
                    </label>

                  </div>

                  <div className="form-check form-check-inline">

                    <input
                      className="form-check-input"
                      type="radio"
                      value="Female"
                      {...register("gender", {
                        required: "Gender is required",
                      })}
                    />

                    <label className="form-check-label">
                      Female
                    </label>

                  </div>

                  <br />

                  <small className="text-danger">
                    {errors.gender?.message}
                  </small>

                </div>

                {/* City */}

                <div className="mb-3">

                  <label className="form-label">
                    City
                  </label>

                  <input
                    type="text"
                    className={`form-control ${errors.city ? "is-invalid" : ""}`}
                    placeholder="Enter City"
                    {...register("city", {
                      required: "City is required",
                    })}
                  />

                  <small className="text-danger">
                    {errors.city?.message}
                  </small>

                </div>

                {/* Terms */}

                <div className="mb-3 form-check">

                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="terms"
                    {...register("terms", {
                      required: "You must accept Terms & Conditions",
                    })}
                  />

                  <label
                    className="form-check-label"
                    htmlFor="terms"
                  >
                    I accept Terms & Conditions
                  </label>

                  <br />

                  <small className="text-danger">
                    {errors.terms?.message}
                  </small>

                </div>

                <div className="text-center">

                  <button type="submit" className="btn btn-danger">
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

export default HookForm;