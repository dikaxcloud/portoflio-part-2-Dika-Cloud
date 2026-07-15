import emailjs from '@emailjs/browser';

// Inisialisasi EmailJS
export const initEmailJS = () => {
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
  if (publicKey && publicKey !== '6AY5Q6Co2gqeyR0Uj') {
    emailjs.init(publicKey);
    console.log('EmailJS initialized successfully');
  } else {
    console.warn('EmailJS Public Key not found or invalid');
  }
};

export const sendContactEmail = async (formData) => {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  // Validasi kredensial
  if (!serviceId || serviceId === 'your_emailjs_service_id') {
    console.error('EmailJS Service ID is missing or invalid');
    return { 
      success: false, 
      error: 'Service ID not configured. Please check your .env file.' 
    };
  }

  if (!templateId || templateId === 'your_emailjs_template_id') {
    console.error('EmailJS Template ID is missing or invalid');
    return { 
      success: false, 
      error: 'Template ID not configured. Please check your .env file.' 
    };
  }

  if (!publicKey || publicKey === 'your_emailjs_public_key') {
    console.error('EmailJS Public Key is missing or invalid');
    return { 
      success: false, 
      error: 'Public Key not configured. Please check your .env file.' 
    };
  }

  try {
    // Inisialisasi EmailJS
    emailjs.init(publicKey);

    const templateParams = {
      from_name: formData.name,
      from_email: formData.email,
      message: formData.message,
      to_name: 'Andhika Pratama Putra',
      reply_to: formData.email,
      subject: `New message from ${formData.name}`,
    };
    
    console.log('Sending email with params:', templateParams);
    console.log('Service ID:', serviceId);
    console.log('Template ID:', templateId);
    
    const response = await emailjs.send(
      serviceId,
      templateId,
      templateParams
    );
    
    console.log('EmailJS Response:', response);
    return { success: true, data: response };
    
  } catch (error) {
    console.error('EmailJS Error Details:', error);
    
    // Handling berbagai error
    if (error.status === 400) {
      return { 
        success: false, 
        error: 'Invalid request. Check your template parameters.' 
      };
    } else if (error.status === 401) {
      return { 
        success: false, 
        error: 'Authentication failed. Check your Public Key.' 
      };
    } else if (error.status === 404) {
      return { 
        success: false, 
        error: 'Service or Template not found. Check your IDs.' 
      };
    } else if (error.text) {
      return { success: false, error: error.text };
    }
    
    return { 
      success: false, 
      error: error.message || 'Failed to send message. Please try again.' 
    };
  }
};

export const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

export const validateForm = (formData) => {
  const errors = {};
  
  if (!formData.name || formData.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters';
  }
  
  if (!formData.email || !validateEmail(formData.email)) {
    errors.email = 'Please enter a valid email address';
  }
  
  if (!formData.message || formData.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};