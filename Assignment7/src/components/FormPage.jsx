import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import useFormValidation from "../hooks/useFormValidation";

export default function FormPage() {
  const navigate = useNavigate();

  // form state
  const [form, setForm] = useState({
    name: "",
    email: "",
    age: "",
    message: ""
  });

  // touched controls to show errors only after touched
  const [touched, setTouched] = useState({});

  // validation logic in custom hook
  const { errors, validateField, isValid } = useFormValidation(form);

  // keep submitEnabled in sync with isValid
  const [submitEnabled, setSubmitEnabled] = useState(false);
  useEffect(() => {
    setSubmitEnabled(isValid());
  }, [isValid, errors]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    // live-validate one field
    validateField(name, value);
  }

  function handleBlur(e) {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    validateField(name, value);
  }

  function handleSubmit(e) {
    e.preventDefault();
    // mark all touched to show all errors if any
    setTouched({ name: true, email: true, age: true, message: true });

    if (!isValid()) {
      return;
    }

    // Save to localStorage as fallback and navigate with state
    localStorage.setItem("latestSubmission", JSON.stringify(form));
    navigate("/display", { state: form });
  }

  return (
    <div className="card">
      <h1>Student Details Form</h1>
      <form onSubmit={handleSubmit} noValidate>
        <label>
          Name <span className="required">*</span>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Full name"
          />
          {touched.name && errors.name && <div className="error">{errors.name}</div>}
        </label>

        <label>
          Email <span className="required">*</span>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="name@example.com"
          />
          {touched.email && errors.email && <div className="error">{errors.email}</div>}
        </label>

        <label>
          Age
          <input
            type="number"
            name="age"
            value={form.age}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="e.g. 21"
            min="1"
            max="120"
          />
          {touched.age && errors.age && <div className="error">{errors.age}</div>}
        </label>

        <label>
          Message
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Short message (max 250 chars)"
            rows={4}
            maxLength={250}
          />
          {touched.message && errors.message && <div className="error">{errors.message}</div>}
        </label>

        <div className="actions">
          <button type="submit" disabled={!submitEnabled} className="btn">
            Submit
          </button>
        </div>
      </form>
    </div>
  );
}
