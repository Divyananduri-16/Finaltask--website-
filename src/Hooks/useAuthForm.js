import { useState } from "react";

const useAuthForm = (initialState) => {
  const [values, setValues] = useState(initialState);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setValues((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  return {
    values,
    handleChange,
  };
};

export default useAuthForm;