import { useState } from "react";
import styles from "./WordForm.module.css";

const WordForm = () => {
  const [formData, setFormData] = useState ({
    first:"",
    last:"",
    email:"",
    phone:"",
    address:"",
    birthday:"",
    message:""
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
        ...formData,
        [e.target.name]: e.target.value
    });
  };
   
  const validate = () => {
    const newErrors = {};

    if (!formData.first.trim()) {
      newErrors.first = "First name is required";
    }

    if (!formData.last.trim()) {
      newErrors.last = "Last name is required";
    }

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (formData.phone && !/^\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}$/.test(formData.phone)) {
      newErrors.phone = "Enter a valid phone number";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    console.log("Form submitted:", formData);

    // TODO: Send to WordPress / API
  };

    return (
    <div className={styles.wordForm}>
      <form onSubmit={handleSubmit} noValidate>
        <fieldset>
          <legend>Contact Information</legend>

          {/* Name */}
          <div className={styles.row}>
            <div className={styles.field}>
              <label htmlFor="first">First Name</label>
              <input 
                name="first" 
                placeholder="First" 
                value={formData.first}
                onChange={handleChange}
              />
              {errors.first && <span className={styles.error}>{errors.first}</span>}
            </div>

            <div className={styles.field}>
              <label htmlFor="last">Last Name</label>
              <input 
                name="last" 
                placeholder="Last" 
                value={formData.last}
                onChange={handleChange}
              />
              {errors.last && <span className={styles.error}>{errors.last}</span>}
            </div>
          </div>

          {/* Email */}
          <div className={styles.field}>
            <label htmlFor="email">Email</label>
            <input
              name="email"
              type="email"
              placeholder="example@email.com"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && <span className={styles.error}>{errors.email}</span>}
          </div>

          {/* Phone */}
          <div className={styles.field}>
            <label htmlFor="phone">Phone</label>
            <input
              name="phone"
              type="tel"
              placeholder="(555) 000-0000"
              value={formData.phone}
              onChange={handleChange}
            />
            {errors.phone && <span className={styles.error}>{errors.phone}</span>}
          </div>

          {/* Address */}
          <div className={styles.field}>
            <label htmlFor="address">Address</label>
            <input 
                name="address" 
                placeholder="000 Any Street" 
                value={formData.address}
                onChange={handleChange}
            />
          </div>

          {/* Birthday */}
          <div className={styles.field}>
            <label htmlFor="birthday">Birthday</label>
            <input 
                name="birthday" 
                type="date" 
                value={formData.birthday}
                onChange={handleChange}
            />
          </div>

          {/* Message */}
          <div className={styles.field}>
            <label htmlFor="message">Message</label>
            <textarea 
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows="4" 
            />
          </div>

          <button type="submit">Submit</button>
        </fieldset>
      </form>
    </div>
  );
};

export default WordForm;
