import { useState, useCallback } from 'react';
import { validateForm } from '../utils/validators';

const useForm = (initialState, onSubmit, validationRules = {}) => {
  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [touched, setTouched] = useState({});

  const handleChange = useCallback((e) => {
    const { name, value, type, checked } = e.target;
    const fieldValue = type === 'checkbox' ? checked : value;
    
    setFormData((prev) => ({
      ...prev,
      [name]: fieldValue,
    }));

    if (touched[name] && validationRules[name]) {
      const error = validationRules[name](fieldValue, formData);
      setErrors((prev) => ({
        ...prev,
        [name]: error,
      }));
    }
  }, [touched, validationRules, formData]);

  const handleBlur = useCallback((e) => {
    const { name } = e.target;
    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));

    if (validationRules[name]) {
      const error = validationRules[name](formData[name], formData);
      setErrors((prev) => ({
        ...prev,
        [name]: error,
      }));
    }
  }, [formData, validationRules]);

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      
      const newErrors = validateForm(formData, validationRules);
      setErrors(newErrors);

      if (Object.keys(newErrors).length === 0) {
        setLoading(true);
        try {
          await onSubmit(formData);
        } finally {
          setLoading(false);
        }
      }
    },
    [formData, onSubmit, validationRules]
  );

  const resetForm = useCallback(() => {
    setFormData(initialState);
    setErrors({});
    setTouched({});
  }, [initialState]);

  const setFieldValue = useCallback((name, value) => {
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }, []);

  return {
    formData,
    errors,
    loading,
    touched,
    handleChange,
    handleBlur,
    handleSubmit,
    resetForm,
    setFieldValue,
  };
};

export default useForm;

