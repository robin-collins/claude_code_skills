#!/usr/bin/env node

/**
 * Cover Letter Generator Template
 *
 * This script provides a template for generating professional cover letters
 * using the docx library with proper formatting and structure.
 *
 * Usage: Customize the content sections below with job-specific information
 */

const { Document, Packer, Paragraph, TextRun, AlignmentType, BorderStyle } = require('docx');
const fs = require('fs');

// Brand color - Navy blue
const BRAND_COLOR = '11217B';

// Applicant Information
const APPLICANT_NAME = 'Robin Collins';
const APPLICANT_EMAIL = 'robin.f.collins@outlook.com';
const APPLICANT_PHONE = '0475 795 732';
const APPLICANT_LOCATION = 'Adelaide SA';

// Job-specific configuration - CUSTOMIZE THESE
const POSITION_TITLE = '[Position Title]';
const COMPANY_NAME = '[Company Name]';
const COMPANY_LOCATION = '[City, State]';
const HIRING_MANAGER = '[Hiring Manager Name or "Hiring Manager"]';
const REFERENCE_NUMBER = ''; // Optional: job reference number

const { generateCoverLetterFilename } = require('./filename_helpers');
const OUTPUT_FILE = generateCoverLetterFilename(APPLICANT_NAME, POSITION_TITLE, COMPANY_NAME);
const DATE = new Date().toLocaleDateString('en-AU', { year: 'numeric', month: 'long', day: 'numeric' });

/**
 * Content sections - CUSTOMIZE WITH JOB-SPECIFIC CONTENT
 */
const OPENING_PARAGRAPH = `I am writing to express my strong interest in the ${POSITION_TITLE} position at ${COMPANY_NAME}. [Add 1-2 sentences about your unique value proposition and why you're an excellent fit for this specific role.]`;

// Selection criteria sections - each has a title and content
const SELECTION_CRITERIA = [
  {
    title: '[First Selection Criterion Title]',
    content: '[Address first key selection criterion or requirement. Lead with the criterion, provide specific evidence from your experience with quantifiable results, and connect to the organizational need.]'
  },
  {
    title: '[Second Selection Criterion Title]',
    content: '[Address second key selection criterion. Include specific achievements, metrics, and demonstrate how your experience directly applies to role requirements.]'
  },
  {
    title: '[Third Selection Criterion Title]',
    content: '[Optional: Address additional selection criteria or provide compelling examples that differentiate you as a candidate.]'
  }
];

// Additional capabilities section (optional)
const ADDITIONAL_CAPABILITIES = [
  {
    title: '[Additional Capability Title]',
    content: '[Describe additional relevant skills or experience that strengthen your application.]'
  }
];

const CLOSING_PARAGRAPH = `I am excited about the opportunity to bring my [key skills/experience] to ${COMPANY_NAME} and contribute to [specific organizational goal or initiative]. I would welcome the opportunity to discuss how my background aligns with your needs in greater detail. Thank you for considering my application.`;

/**
 * Style definitions matching brand standards
 */
const styles = {
  default: {
    document: {
      run: { font: 'Calibri', size: 22 } // 11pt
    }
  },
  paragraphStyles: [
    {
      id: 'Name',
      name: 'Name',
      basedOn: 'Normal',
      run: { font: 'Calibri', size: 44, bold: true, color: BRAND_COLOR },
      paragraph: { spacing: { after: 60 }, alignment: AlignmentType.LEFT }
    },
    {
      id: 'ContactInfo',
      name: 'Contact Info',
      basedOn: 'Normal',
      run: { font: 'Calibri', size: 22 },
      paragraph: { spacing: { after: 240 }, alignment: AlignmentType.LEFT }
    },
    {
      id: 'Date',
      name: 'Date',
      basedOn: 'Normal',
      run: { font: 'Calibri', size: 22 },
      paragraph: { spacing: { after: 120 }, alignment: AlignmentType.LEFT }
    },
    {
      id: 'Body',
      name: 'Body',
      basedOn: 'Normal',
      run: { font: 'Calibri', size: 22 },
      paragraph: { spacing: { after: 120 }, alignment: AlignmentType.JUSTIFIED }
    },
    {
      id: 'SectionHeading',
      name: 'Section Heading',
      basedOn: 'Normal',
      run: { font: 'Calibri', size: 24, bold: true, color: BRAND_COLOR },
      paragraph: {
        spacing: { before: 180, after: 120 },
        border: {
          bottom: {
            color: BRAND_COLOR,
            space: 1,
            style: BorderStyle.SINGLE,
            size: 12
          }
        }
      }
    },
    {
      id: 'Closing',
      name: 'Closing',
      basedOn: 'Normal',
      run: { font: 'Calibri', size: 22 },
      paragraph: { spacing: { before: 180, after: 60 }, alignment: AlignmentType.LEFT }
    }
  ]
};

/**
 * Generate cover letter document
 */
function generateCoverLetter() {
  const children = [];

  // Header - Name in large navy blue
  children.push(new Paragraph({
    style: 'Name',
    children: [new TextRun(APPLICANT_NAME.toUpperCase())]
  }));

  // Contact info
  children.push(new Paragraph({
    style: 'ContactInfo',
    children: [
      new TextRun(`${APPLICANT_EMAIL} | ${APPLICANT_PHONE} | ${APPLICANT_LOCATION}`)
    ]
  }));

  // Date
  children.push(new Paragraph({
    style: 'Date',
    children: [new TextRun(DATE)]
  }));

  // Recipient
  children.push(new Paragraph({
    style: 'Body',
    children: [new TextRun({ text: HIRING_MANAGER, bold: true })]
  }));
  children.push(new Paragraph({
    style: 'Body',
    children: [new TextRun(COMPANY_NAME)]
  }));
  children.push(new Paragraph({
    style: 'Body',
    children: [new TextRun(COMPANY_LOCATION)]
  }));

  // Subject line with reference number if provided
  const subjectLine = REFERENCE_NUMBER
    ? `RE: ${POSITION_TITLE} (Reference: ${REFERENCE_NUMBER})`
    : `RE: ${POSITION_TITLE}`;
  children.push(new Paragraph({
    style: 'Body',
    children: [new TextRun({ text: subjectLine, bold: true })]
  }));

  // Salutation
  children.push(new Paragraph({
    style: 'Body',
    children: [new TextRun(`Dear ${HIRING_MANAGER},`)]
  }));

  // Opening paragraph
  children.push(new Paragraph({
    style: 'Body',
    children: [new TextRun(OPENING_PARAGRAPH)]
  }));

  // Key Selection Criteria heading
  children.push(new Paragraph({
    style: 'SectionHeading',
    children: [new TextRun('ADDRESSING KEY SELECTION CRITERIA')]
  }));

  // Selection criteria sections
  SELECTION_CRITERIA.forEach(criterion => {
    // Criterion title (bold)
    children.push(new Paragraph({
      style: 'Body',
      children: [new TextRun({ text: criterion.title, bold: true })]
    }));
    // Criterion content
    children.push(new Paragraph({
      style: 'Body',
      children: [new TextRun(criterion.content)]
    }));
  });

  // Additional Capabilities section (if any)
  if (ADDITIONAL_CAPABILITIES.length > 0) {
    children.push(new Paragraph({
      style: 'SectionHeading',
      children: [new TextRun('ADDITIONAL CAPABILITIES')]
    }));

    ADDITIONAL_CAPABILITIES.forEach(capability => {
      // Capability title (bold)
      children.push(new Paragraph({
        style: 'Body',
        children: [new TextRun({ text: capability.title, bold: true })]
      }));
      // Capability content
      children.push(new Paragraph({
        style: 'Body',
        children: [new TextRun(capability.content)]
      }));
    });
  }

  // Closing paragraph
  children.push(new Paragraph({
    style: 'Body',
    children: [new TextRun(CLOSING_PARAGRAPH)]
  }));

  // Closing salutation
  children.push(new Paragraph({
    style: 'Closing',
    children: [new TextRun('Yours sincerely,')]
  }));

  children.push(new Paragraph({
    style: 'Closing',
    children: [new TextRun({ text: APPLICANT_NAME, bold: true })]
  }));

  const doc = new Document({
    styles: styles,
    sections: [{
      properties: {
        page: {
          margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } // 1 inch margins
        }
      },
      children: children
    }]
  });

  return doc;
}

/**
 * Save document to file
 */
async function main() {
  try {
    const doc = generateCoverLetter();
    const buffer = await Packer.toBuffer(doc);
    fs.writeFileSync(OUTPUT_FILE, buffer);
    console.log(`✅ Cover letter created successfully: ${OUTPUT_FILE}`);
  } catch (error) {
    console.error('❌ Error generating cover letter:', error);
    process.exit(1);
  }
}

// Run if called directly
if (require.main === module) {
  main();
}

module.exports = { generateCoverLetter };
