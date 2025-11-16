import { useCallback } from "react";

export default function useFormValidation(form) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const validateField = useCallback((name, value) => {
    return computeErrors({ ...form, [name]: value })[name];
  }, [form]);

  const computeErrors = (f) => {
    const errors = {};

    // Name: required, min 2 chars
    if (!f.name || f.name.trim() === "") {
      errors.name = "Name is required.";
    } else if (f.name.trim().length < 2) {
      errors.name = "Name must be at least 2 characters.";
    }

    // Email: required + format
    if (!f.email || f.email.trim() === "") {
      errors.email = "Email is required.";
    } else if (!emailRegex.test(f.email.trim())) {
      errors.email = "Enter a valid email address.";
    }

    // Age: optional, but if present must be 1-120
    if (f.age) {
      const n = Number(f.age);
      if (!Number.isInteger(n) || n <= 0 || n > 120) {
        errors.age = "Enter a valid age between 1 and 120.";
      }
    }

    // Message: optional but max 250 chars
    if (f.message && f.message.length > 250) {
      errors.message = "Message must be 250 characters or less.";
    }

    return errors;
  };

  const errors = computeErrors(form);

  const isValid = useCallback(() => {
    const e = computeErrors(form);
    // valid when all required fields have no error
    return Object.keys(e).length === 0;
  }, [form]);

  return {
    errors,
    validateField,
    isValid
  };
}
