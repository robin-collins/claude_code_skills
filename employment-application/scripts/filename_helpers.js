/**
 * Filename Helper Utilities
 *
 * Shared utilities for generating standardized filenames
 * for CV and cover letter documents.
 */

/**
 * Convert a string to snake_case
 * @param {string} str - The string to convert
 * @returns {string} The snake_case version
 */
function toSnakeCase(str) {
  return str
    .trim()
    .replace(/\s+/g, '_')
    .replace(/[^a-zA-Z0-9_]/g, '');
}

/**
 * Generate output filename in format: CV_Surname_Firstname-Job_Title-Company_Name.docx
 * @param {string} applicantName - Full name (e.g., 'Robin Collins')
 * @param {string} jobTitle - Job title
 * @param {string} companyName - Company name
 * @returns {string} Formatted filename
 */
function generateCVFilename(applicantName, jobTitle, companyName) {
  const nameParts = applicantName.trim().split(/\s+/);
  const reversedName = [...nameParts].reverse().join('_');
  const snakeCaseJobTitle = toSnakeCase(jobTitle);
  const snakeCaseCompanyName = toSnakeCase(companyName);
  return `CV_${reversedName}-${snakeCaseJobTitle}-${snakeCaseCompanyName}.docx`;
}

/**
 * Generate output filename in format: CoverLetter_Surname_Firstname-Job_Title-Company_Name.docx
 * @param {string} applicantName - Full name (e.g., 'Robin Collins')
 * @param {string} jobTitle - Job title
 * @param {string} companyName - Company name
 * @returns {string} Formatted filename
 */
function generateCoverLetterFilename(applicantName, jobTitle, companyName) {
  const nameParts = applicantName.trim().split(/\s+/);
  const reversedName = [...nameParts].reverse().join('_');
  const snakeCaseJobTitle = toSnakeCase(jobTitle);
  const snakeCaseCompanyName = toSnakeCase(companyName);
  return `CoverLetter_${reversedName}-${snakeCaseJobTitle}-${snakeCaseCompanyName}.docx`;
}

module.exports = {
  toSnakeCase,
  generateCVFilename,
  generateCoverLetterFilename
};
