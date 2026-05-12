export function getErrorMessage(err) {
  return err instanceof Error && err.message ? err.message : "Something went wrong";
}

