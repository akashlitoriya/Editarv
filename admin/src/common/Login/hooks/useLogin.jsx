import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getUserError, getUserLoading } from '@common/Login/slices/selectors'
import { loginCall } from '@common/Login/slices'
import { useNavigate } from 'react-router'
import { toast } from 'react-hot-toast'

const useLogin = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate()
  const loading = useSelector(getUserLoading);
  const errMessage = useSelector(getUserError);

  const handleSubmit = (data) => {
    dispatch(loginCall(data)).unwrap().then(()=> {
      navigate("/");
    }).catch((err) => {
      toast.error("Invalid Credentials")
    });
  };

  return { loading, errMessage, handleSubmit };
}

export default useLogin