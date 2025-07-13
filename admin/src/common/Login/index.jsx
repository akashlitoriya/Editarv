import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Button } from '@/components/ui/button'
import { AiOutlineEye, AiOutlineEyeInvisible } from 'react-icons/ai'
import useLogin from '@common/Login/hooks/useLogin';

const EmailField = ({ register, error }) => (
  <div>
    <label className='block mb-1 font-medium'>Email</label>
    <input
      type='email'
      {...register('email', { required: 'Email is required' })}
      className='w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-primary'
      placeholder='Enter your email'
    />
    {error && <span className='text-red-500 text-sm'>{error.message}</span>}
  </div>
);

const PasswordVisibilityToggle = ({ showPassword, setShowPassword }) => (
  <span
    className='absolute right-3 top-9 cursor-pointer text-xl text-gray-500'
    onClick={() => setShowPassword((prev) => !prev)}
    tabIndex={0}
    aria-label={showPassword ? 'Hide password' : 'Show password'}
  >
    {showPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
  </span>
);

const PasswordError = ({ error }) =>
  error ? <span className='text-red-500 text-sm'>{error.message}</span> : null;

const PasswordField = ({ register, error, showPassword, setShowPassword }) => (
  <div className='relative'>
    <label className='block mb-1 font-medium'>Password</label>
    <input
      type={showPassword ? 'text' : 'password'}
      {...register('password', { required: 'Password is required' })}
      className='w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-primary pr-10'
      placeholder='Enter your password'
    />
    <PasswordVisibilityToggle showPassword={showPassword} setShowPassword={setShowPassword} />
    <PasswordError error={error} />
  </div>
);

const Login = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { loading, errMessage, handleSubmit: handleSubmitHandler } = useLogin();
  const [showPassword, setShowPassword] = useState(false);

  const onSubmit = (data) => {
    handleSubmitHandler(data);
  };

  return (
    <div className='p-8 rounded bg-accent max-w-md'>
      <h2 className='text-2xl font-bold mb-6 text-center'>Login</h2>
      <form onSubmit={handleSubmit(onSubmit)} className='flex flex-col gap-4'>
        <EmailField register={register} error={errors.email} />
        <PasswordField
          register={register}
          error={errors.password}
          showPassword={showPassword}
          setShowPassword={setShowPassword}
        />
        <Button type='submit' className='w-full' disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </Button>
        {errMessage && <span className='text-red-500 text-center mt-2'>{errMessage}</span>}
      </form>
    </div>
  )
}

export default Login