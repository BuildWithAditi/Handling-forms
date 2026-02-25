import { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    gender: "",
    dob: "",
    age: "",
    skills: [],
    address: "",
    state: ""
  });

  // Calculate Age
  const calculateAge = (dob) => {
    const today = new Date();
    const birthDate = new Date(dob);

    if (birthDate > today) {
      return -1; // Future DOB
    }

    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }

    return age;
  };

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    if (type === "checkbox") {
      if (checked) {
        setFormData({
          ...formData,
          skills: [...formData.skills, value]
        });
      } else {
        setFormData({
          ...formData,
          skills: formData.skills.filter((skill) => skill !== value)
        });
      }
    } 
    else if (name === "dob") {
      const age = calculateAge(value);

      if (age < 0) {
        alert("DOB cannot be a future date ❌");
        return;
      }

      setFormData({
        ...formData,
        dob: value,
        age: age
      });
    } 
    else {
      setFormData({
        ...formData,
        [name]: value
      });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    alert(
`----- Registration Details -----

First Name: ${formData.firstName}
Last Name: ${formData.lastName}
Gender: ${formData.gender}
DOB: ${formData.dob}
Age: ${formData.age}
Skills: ${formData.skills.join(", ")}
Address: ${formData.address}
State: ${formData.state}`
    );
  };

  return (
    <div className="container">
      <h2>Registration Form</h2>

      <form onSubmit={handleSubmit}>

        <label>First Name:</label>
        <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} />

        <label>Last Name:</label>
        <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} />

        <label>Gender:</label>
        <div className="radio-group">
          <label>
            <input type="radio" name="gender" value="Male" onChange={handleChange} /> Male
          </label>
          <label>
            <input type="radio" name="gender" value="Female" onChange={handleChange} /> Female
          </label>
        </div>

        <label>DOB:</label>
        <input type="date" name="dob" value={formData.dob} onChange={handleChange} />

        <label>Age:</label>
        <input type="number" name="age" value={formData.age} readOnly />

        <label>Skills:</label>
        <div className="checkbox-group">
          <label>
            <input type="checkbox" value="Java" onChange={handleChange} /> Java
          </label>
          <label>
            <input type="checkbox" value="Python" onChange={handleChange} /> Python
          </label>
          <label>
            <input type="checkbox" value="React" onChange={handleChange} /> React
          </label>
        </div>

        <label>Address:</label>
        <textarea name="address" value={formData.address} onChange={handleChange}></textarea>

        <label>State:</label>
        <select name="state" value={formData.state} onChange={handleChange}>
          <option value="">Select State</option>
          <option value="Punjab">Punjab</option>
          <option value="Haryana">Haryana</option>
          <option value="Delhi">Delhi</option>
          <option value="Rajasthan">Rajasthan</option>
        </select>

        <button type="submit">Submit</button>

      </form>
    </div>
  );
}

export default App;