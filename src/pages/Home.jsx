import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <section className="home">

      <div className="container">

        <div className="text-center">

          <h1 className="home-title">
            Student Registration Forms
          </h1>

          <p className="home-subtitle">
            Learn Student Registration Form using three different React approaches.
          </p>

        </div>

        <div className="row g-4">

          <div className="col-lg-4 col-md-6">

            <div className="card form-card text-center p-4 h-100">

              <h2 className="text-primary">
                Controlled Form
              </h2>

              <p>
                Learn form handling using <strong>useState()</strong>.
              </p>

              <Link
                to="/controlled"
                className="btn btn-primary mx-auto"
              >
                Open Form
              </Link>

            </div>

          </div>

          <div className="col-lg-4 col-md-6">

            <div className="card form-card text-center p-4 h-100">

              <h2 className="text-success">
                Uncontrolled Form
              </h2>

              <p>
                Learn form handling using <strong>useRef()</strong>.
              </p>

              <Link
                to="/uncontrolled"
                className="btn btn-success mx-auto"
              >
                Open Form
              </Link>

            </div>

          </div>

          <div className="col-lg-4 col-md-6">

            <div className="card form-card text-center p-4 h-100">

              <h2 className="text-danger">
                React Hook Form
              </h2>

              <p>
                Learn form handling using <strong>React Hook Form</strong>.
              </p>

              <Link
                to="/hook-form"
                className="btn btn-danger mx-auto"
              >
                Open Form
              </Link>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Home;