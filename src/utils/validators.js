export const validators = {
  email: (value) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!value) return 'Email is required';
    if (!emailRegex.test(value)) return 'Please enter a valid email address';
    return '';
  },

  password: (value) => {
    if (!value) return 'Password is required';
    if (value.length < 6) return 'Password must be at least 6 characters';
    return '';
  },

  confirmPassword: (value, password) => {
    if (!value) return 'Please confirm your password';
    if (value !== password) return 'Passwords do not match';
    return '';
  },

  name: (value) => {
    if (!value) return 'Name is required';
    if (value.length < 2) return 'Name must be at least 2 characters';
    return '';
  },

  phone: (value) => {
    if (!value) return '';
    const phoneRegex = /^[0-9\-+()\\s]{10,}$/;
    if (!phoneRegex.test(value)) return 'Please enter a valid phone number';
    return '';
  },

  amount: (value) => {
    if (!value) return 'Amount is required';
    if (isNaN(value) || Number(value) <= 0) return 'Please enter a valid amount';
    return '';
  },

  required: (value, fieldName = 'This field') => {
    if (!value || (typeof value === 'string' && !value.trim())) {
      return `${fieldName} is required`;
    }
    return '';
  },
};

export const validateForm = (formData, rules) => {
  const errors = {};
  Object.keys(rules).forEach((field) => {
    const rule = rules[field];
    const error = rule(formData[field], formData);
    if (error) errors[field] = error;
  });
  return errors;
};
