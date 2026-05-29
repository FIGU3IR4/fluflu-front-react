// Caminho: src/components/ui/Input/Input.jsx
import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import styles from './Input.module.css';

export default function Input({ label, error, hint, mask, type = 'text', onChange, id, ...props }) {
  const [showPassword, setShowPassword] = useState(false);
  const inputId = id || Math.random().toString(36).substring(2, 9);

  const applyMask = (e) => {
    let val = e.target.value;
    if (mask === 'cpf') {
      val = val.replace(/\D/g, '').slice(0, 11);
      val = val.replace(/(\d{3})(\d)/, '$1.$2')
               .replace(/(\d{3})(\d)/, '$1.$2')
               .replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    } else if (mask === 'cnpj') {
      val = val.replace(/\D/g, '').slice(0, 14);
      val = val.replace(/^(\d{2})(\d)/, '$1.$2')
               .replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
               .replace(/\.(\d{3})(\d)/, '.$1/$2')
               .replace(/(\d{4})(\d)/, '$1-$2');
    }
    e.target.value = val;
    if (onChange) onChange(e);
  };

  const isPassword = type === 'password';
  const computedType = isPassword && showPassword ? 'text' : type;

  return (
    <div className={styles.wrapper}>
      {label && <label htmlFor={inputId} className={styles.label}>{label}</label>}
      <div className={styles.inputContainer}>
        <input
          id={inputId}
          type={computedType}
          onChange={mask ? applyMask : onChange}
          className={`${styles.input} ${error ? styles.inputError : ''} ${isPassword ? styles.passPadding : ''}`}
          {...props}
        />
        {isPassword && (
          <button type="button" className={styles.eyeBtn} onClick={() => setShowPassword(!showPassword)} aria-label="Toggle password visibility">
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
      {error && <p className={styles.errorText}>{error}</p>}
      {hint && !error && <p className={styles.hintText}>{hint}</p>}
    </div>
  );
}