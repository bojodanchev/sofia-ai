/**
 * Utility functions for safe date handling in the chat system
 */

/**
 * Safely converts a value to a Date object
 * @param value - The value to convert (Date, string, or number)
 * @returns A valid Date object or current date as fallback
 */
export const safeToDate = (value: any): Date => {
  if (value instanceof Date) {
    return value;
  }
  
  if (typeof value === "string" || typeof value === "number") {
    const date = new Date(value);
    if (!isNaN(date.getTime())) {
      return date;
    }
  }
  
  // Fallback to current date if conversion fails
  return new Date();
};

/**
 * Safely formats a timestamp for display
 * @param timestamp - The timestamp to format (Date, string, or number)
 * @param locale - The locale to use for formatting (default: "bg-BG")
 * @param options - Intl.DateTimeFormatOptions
 * @returns Formatted time string
 */
export const safeFormatTime = (
  timestamp: any,
  locale: string = "bg-BG",
  options: Intl.DateTimeFormatOptions = {
    hour: "2-digit",
    minute: "2-digit",
  }
): string => {
  try {
    const date = safeToDate(timestamp);
    return date.toLocaleTimeString(locale, options);
  } catch (error) {
    console.warn("Error formatting timestamp:", error);
    // Fallback to simple time format
    const date = safeToDate(timestamp);
    const hours = date.getHours().toString().padStart(2, "0");
    const minutes = date.getMinutes().toString().padStart(2, "0");
    return `${hours}:${minutes}`;
  }
};

/**
 * Safely formats a timestamp for full date display
 * @param timestamp - The timestamp to format
 * @param locale - The locale to use for formatting (default: "bg-BG")
 * @returns Formatted date string
 */
export const safeFormatDate = (
  timestamp: any,
  locale: string = "bg-BG"
): string => {
  try {
    const date = safeToDate(timestamp);
    return date.toLocaleDateString(locale);
  } catch (error) {
    console.warn("Error formatting date:", error);
    const date = safeToDate(timestamp);
    return date.toISOString().split("T")[0];
  }
};

/**
 * Converts a Date object to ISO string for storage
 * @param date - The Date object to convert
 * @returns ISO string representation
 */
export const dateToStorageString = (date: Date): string => {
  return date.toISOString();
};

/**
 * Converts an ISO string back to a Date object
 * @param isoString - The ISO string to convert
 * @returns Date object
 */
export const storageStringToDate = (isoString: string): Date => {
  return new Date(isoString);
};