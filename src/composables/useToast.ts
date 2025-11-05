import { ref } from 'vue'
import type { Toast, ToastType } from '@/types'

/**
 * Toast notification management
 */
const toasts = ref<Toast[]>([])
let toastId = 0

export function useToast() {
  function show(
    type: ToastType,
    title: string,
    message?: string,
    duration: number = 5000
  ): string {
    const id = `toast-${++toastId}`

    const toast: Toast = {
      id,
      type,
      title,
      message,
      duration
    }

    toasts.value.push(toast)

    if (duration > 0) {
      setTimeout(() => {
        dismiss(id)
      }, duration)
    }

    return id
  }

  function success(title: string, message?: string, duration?: number): string {
    return show('success', title, message, duration)
  }

  function error(title: string, message?: string, duration?: number): string {
    return show('error', title, message, duration)
  }

  function warning(title: string, message?: string, duration?: number): string {
    return show('warning', title, message, duration)
  }

  function info(title: string, message?: string, duration?: number): string {
    return show('info', title, message, duration)
  }

  function dismiss(id: string): void {
    const index = toasts.value.findIndex((t) => t.id === id)
    if (index !== -1) {
      toasts.value.splice(index, 1)
    }
  }

  function clear(): void {
    toasts.value = []
  }

  return {
    toasts,
    show,
    success,
    error,
    warning,
    info,
    dismiss,
    clear
  }
}
