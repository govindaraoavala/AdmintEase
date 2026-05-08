export function isApiError(error: unknown): error is Error {
  return error instanceof Error;
}

export function formatError(error: unknown, fallback = 'Something went wrong'): string {
  if (!isApiError(error)) return fallback;

  const msg = error.message;

  if (msg === 'Network Error') {
    return 'No internet connection. Please check your network.';
  }
  if ((error as { code?: string }).code === 'ECONNABORTED' || msg.includes('timeout')) {
    return 'Request timed out. Please try again.';
  }
  if (msg.includes('401') || msg.toLowerCase().includes('unauthorized') || msg.toLowerCase().includes('session')) {
    return 'Session expired. Please log in again.';
  }
  if (msg.includes('403') || msg.toLowerCase().includes('forbidden') || msg.toLowerCase().includes('permission')) {
    return 'You do not have permission for this action.';
  }
  if (msg.includes('404') || msg.toLowerCase().includes('not found')) {
    return 'The requested record was not found.';
  }
  if (msg.includes('5') && /^5\d\d/.test(msg)) {
    return 'Server error. Please try again later.';
  }

  return msg || fallback;
}
