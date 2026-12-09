export const tryParse = <T>(
  value: string,
  defaultValue: T | any = undefined,
  shouldThrow: boolean = false,
): T => {
  if (!value) return defaultValue;
  try {
    return JSON.parse(value) as T;
  } catch (error) {
    const errMsg = `Error parsing JSON: ${error}`;
    console.error(errMsg);
    if (shouldThrow) throw errMsg;
    return defaultValue;
  }
};

export const tryStringify = (
  value: any,
  defaultValue: string = "",
  shouldThrow: boolean = false,
): string => {
  try {
    return JSON.stringify(value) as string;
  } catch (error) {
    const errMsg = `Error stringifying value: ${error}`;
    console.error(errMsg);
    if (shouldThrow) throw errMsg;
    return defaultValue;
  }
};
