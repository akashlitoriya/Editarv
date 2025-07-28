import { useMutation } from '@tanstack/react-query';
import React, { useState } from 'react'
import { postContact } from '@api/contact';
import { toast } from 'react-hot-toast';

const useContact = () => {
  const [email, setEmail] = useState('');

  const { mutate, isPending } = useMutation({
    mutationFn: (data) => postContact(data),
    // Global handlers removed as we're handling toasts in the mutate call
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate email before submitting
    if (!email.trim()) {
      toast.error('Please enter your email address');
      return;
    }
    
    // Create loading toast
    const loadingToast = toast.loading('Sending your request...');
    
    // Submit the form data and handle toast updates
    mutate(
      { email },
      {
        onSuccess: () => {
          toast.dismiss(loadingToast);
          toast.success('Thank you for contacting us!');
          setEmail('');
        },
        onError: (error) => {
          toast.dismiss(loadingToast);
          toast.error(error?.response?.data?.message || 'Something went wrong!');
        }
      }
    );
  };
  return {
    email,
    setEmail,
    handleSubmit,
    isLoading: isPending
  }
}

export default useContact
