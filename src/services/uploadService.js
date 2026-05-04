/**
 * Mock Upload Service
 * Simulates uploading a file by reading it as a Data URL (Base64).
 * Enforces a mock size limit (e.g. 5MB) so localStorage doesn't crash.
 */

const MAX_FILE_SIZE_MB = 5;

export const uploadFile = (file) => {
  return new Promise((resolve, reject) => {
    if (!file) {
      return reject(new Error("No file provided"));
    }

    // Only allow PDFs and Images for our mock service
    if (!file.type.startsWith('image/') && file.type !== 'application/pdf') {
      return reject(new Error("Invalid file type. Only images and PDFs are allowed."));
    }

    const fileSizeMB = file.size / (1024 * 1024);
    if (fileSizeMB > MAX_FILE_SIZE_MB) {
      return reject(new Error(`File is too large. Maximum size is ${MAX_FILE_SIZE_MB}MB.`));
    }

    const reader = new FileReader();
    
    reader.onload = (event) => {
      // Simulate network delay
      setTimeout(() => {
        resolve(event.target.result); // Base64 string
      }, 1000);
    };

    reader.onerror = (error) => {
      reject(new Error("Error reading file: " + error));
    };

    reader.readAsDataURL(file);
  });
};
