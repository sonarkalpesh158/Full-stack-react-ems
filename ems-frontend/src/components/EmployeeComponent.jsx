import "react";
import { useEffect, useState } from "react";
import { useNavigate,useParams } from "react-router-dom";
import { createEmployee, getEmployeeById, updateEmployee } from "../service/EmployeeService";


const EmployeeComponent = () => {
  const { id } = useParams();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const [error, setError] = useState({
    firstName: "",
    lastName: "",
    email: "",  
  })

  useEffect(()=>{

    if(id) {
        getEmployeeById(id)
        .then((response) => {
            setFirstName(response.data.firstName);
            setLastName(response.data.lastName);
            setEmail(response.data.email);
        })
        .catch((error) => {
            console.log(error);
        });
    }

  },[id]);

  function pageTitle() {
    if (id) {
      return <h2 className="text-center">Update Employee</h2>;
    } else {
      return <h2 className="text-center">Add Employee</h2>;
    }   
    }

function validateForm() {
    let isValid = true;
    const errorsCopy = { ...error };
    if (!firstName.trim()) {
      errorsCopy.firstName = "First name is required";
      isValid = false;
    } else {
      errorsCopy.firstName = "";
    }

    if (!lastName.trim()) {
      errorsCopy.lastName = "Last name is required";
      isValid = false;
    } else {
      errorsCopy.lastName = "";
    }

    if (!email.trim()) {
      errorsCopy.email = "Email is required";
      isValid = false;
    } else {
      errorsCopy.email = "";
    }

    setError(errorsCopy);
    return isValid;
  }

  function saveOrUpdateEmployee(event) {
    event.preventDefault();
    const employee = { firstName, lastName, email };
   if(validateForm()) {

    if(id) {
        // Update employee logic here
        updateEmployee(id, employee)
          .then((response) => {
            console.log(response.data);
            navigate("/employees");
          })
          .catch((error) => {
            console.error("Error updating employee:", error);
          });
    } else {
createEmployee(employee)
      .then((response) => {
        console.log(response.data);
        navigate("/employees");
      })
      .catch((error) => {
        console.error("Error saving employee:", error);
      });
    console.log("employee => " + JSON.stringify(employee));
    }
     
   }
  }

  return (
    <div className="container">
        <br /><br />
      <div className="row">
        <div className="card col-md-6 offset-md-3 offset-md-3">
          {pageTitle()}

          <div className="card-body">
            <form >
              {/* First Name */}
              <div className="form-group mb-2">
                <label className="form-label">First Name</label>
                <input
                  type="text"
                  placeholder="Enter Employee First Name"
                  name="firstName"
                  className={`form-control ${error.firstName ? "is-invalid" : ""}`}
                  value={firstName}
                  onChange={(event) => setFirstName(event.target.value)}
                />
                {error.firstName && <div className="invalid-feedback">{error.firstName}</div>}
              </div>

              {/* Last Name */}
              <div className="form-group mb-2">
                <label className="form-label">Last Name</label>
                <input
                  type="text"
                  placeholder="Enter Employee Last Name"
                  name="lastName"
                  className={`form-control ${error.lastName ? "is-invalid" : ""}`}
                  value={lastName}
                  onChange={(event) => setLastName(event.target.value)}
                />
                {error.lastName && <div className="invalid-feedback">{error.lastName}</div>}
              </div>

              {/* Email */}
              <div className="form-group mb-2">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  placeholder="Enter Employee Email"
                  name="email"
                  className={`form-control ${error.email ? "is-invalid" : ""}`}
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                />
                {error.email && <div className="invalid-feedback">{error.email}</div>}
              </div>

              {/* Submit Button */}
              <button type="submit" className="btn btn-success" onClick={saveOrUpdateEmployee}>
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeComponent;
