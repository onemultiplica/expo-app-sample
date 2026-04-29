export function devLog(message: string, data?: unknown) {
  if (!__DEV__) return;
  if (data === undefined) {
    console.log(`[dev] ${message}`);
    return;
  }

  console.log(`[dev] ${message}`, data);
}
