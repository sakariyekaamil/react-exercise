import { useState } from "react";

const Formdata =()=> {

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    course: "",
    agree: false
  });

  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedData(formData);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-6 rounded-xl shadow w-96">

        <h2 className="text-xl font-bold mb-4">Student Registration</h2>

        <form onSubmit={handleSubmit} className="space-y-4">

         
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />

        
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />

          
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />

          
          <select
            name="course"
            value={formData.course}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          >
            <option value="">Select Course</option>
            <option value="React">React</option>
            <option value="JavaScript">JavaScript</option>
            <option value="UI/UX">UI/UX Design</option>
          </select>

         
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              name="agree"
              checked={formData.agree}
              onChange={handleChange}
            />
            Accept Terms
          </label>

        
          <button
            type="submit"
            className="w-full bg-blue-500 text-white p-2 rounded"
          >
            Submit
          </button>

        </form>

       
        {submittedData && (
          <div className="mt-6 p-3 bg-gray-100 rounded">
            <h3 className="font-bold mb-2">Submitted Data:</h3>
            <p>Username: {submittedData.username}</p>
            <p>Email: {submittedData.email}</p>
            <p>Password: {submittedData.password}</p>
            <p>Course: {submittedData.course}</p>
            <p>Accepted Terms: {submittedData.agree ? "Yes" : "No"}</p>
          </div>
        )}

      </div>

    </div>
  );
}
export  default Formdata;