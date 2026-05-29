// Caminho: src/hooks/useToast.js
import { useContext } from 'react';
import { ToastContext } from '../contexts/ToastContext';
export default function useToast() { return useContext(ToastContext); }