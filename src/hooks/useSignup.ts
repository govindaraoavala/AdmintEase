import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../services/axiosInstance';
import { api } from '../services/api';
import type { SignupRequest, SignupResponse } from '../types';

export function useSignup() {
  const navigate = useNavigate();

  return useMutation<SignupResponse, Error, SignupRequest>({
    mutationFn: (payload) => {
      const { adminName, ...rest } = payload;
      const apiPayload = {
        ...rest,
        name: adminName,
      };
      return axiosInstance.post('/auth/register', apiPayload);
    },
    onSuccess: (data) => {
      api.setAuthToken(data.token, data.schoolId, data.role);
      navigate('/dashboard');
    },
  });
}
