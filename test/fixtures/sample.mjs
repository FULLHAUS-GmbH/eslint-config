const maxRetries = 10_000;

export function shouldRetry(attempt) {
  if (attempt >= maxRetries) {
    return false;
  }

  return true;
}
