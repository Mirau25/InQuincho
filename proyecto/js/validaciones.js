// Muestra error en un campo
export function mostrarError(input, mensaje) {
  input.classList.add('error');
  input.classList.remove('success');
  const errorEl = input.parentElement.querySelector('.form-error');
  if (errorEl) {
    errorEl.textContent = mensaje;
    errorEl.classList.add('visible');
  }
}

// Muestra éxito en un campo
export function mostrarExito(input) {
  input.classList.remove('error');
  input.classList.add('success');
  const errorEl = input.parentElement.querySelector('.form-error');
  if (errorEl) errorEl.classList.remove('visible');
}

// Limpia estado de un campo
export function limpiarEstado(input) {
  input.classList.remove('error', 'success');
  const errorEl = input.parentElement.querySelector('.form-error');
  if (errorEl) errorEl.classList.remove('visible');
}

// Reglas de validación
export const reglas = {
  requerido(valor) {
    return valor.trim() !== '' ? null : 'Este campo es obligatorio.';
  },
  email(valor) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor) ? null : 'Ingresá un email válido.';
  },
  minLength(min) {
    return (valor) =>
      valor.length >= min ? null : `Mínimo ${min} caracteres.`;
  },
  soloLetras(valor) {
    return /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(valor.trim()) ? null : 'Solo se permiten letras.';
  },
  confirmarPassword(original) {
    return (valor) =>
      valor === original ? null : 'Las contraseñas no coinciden.';
  },
};

// Valida un campo con múltiples reglas
export function validarCampo(input, reglasArr) {
  const valor = input.value;
  for (const regla of reglasArr) {
    const error = regla(valor);
    if (error) {
      mostrarError(input, error);
      return false;
    }
  }
  mostrarExito(input);
  return true;
}

// Valida todo un formulario dado un mapa campo -> reglas
export function validarFormulario(mapa) {
  let valido = true;
  for (const [input, reglasArr] of mapa) {
    if (!validarCampo(input, reglasArr)) valido = false;
  }
  return valido;
}
