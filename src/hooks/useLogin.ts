import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../services/axiosInstance';
import { api } from '../services/api';
import type { LoginRequest, LoginResponse } from '../types';

export function useLogin() {
  const navigate = useNavigate();

  return useMutation<LoginResponse, Error, LoginRequest>({
    mutationFn: (credentials) =>
      axiosInstance.post('/auth/login', credentials),
    onSuccess: (data) => {
      api.setAuthToken(data.token, data.schoolId, data.role);
      navigate('/dashboard');
    },
  });
}
