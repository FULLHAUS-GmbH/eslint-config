const maxRetries = 10_000;

function shouldRetry(attempt) {
  return attempt < maxRetries;
}

module.exports = { shouldRetry };
