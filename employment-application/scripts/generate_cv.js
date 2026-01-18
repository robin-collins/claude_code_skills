#!/usr/bin/env node

/**
 * CV Generator Template
 *
 * This script provides a template for generating professional CVs
 * using the docx library with proper formatting and structure.
 *
 * Usage: Customize the content sections below with job-specific information
 */

const {
  Document,
  Packer,
  Paragraph,
  TextRun,
  AlignmentType,
  LevelFormat,
  BorderStyle,
  ExternalHyperlink
} = require('docx');
const fs = require('fs');

// Applicant Information
const APPLICANT_NAME = 'Robin Collins';
const APPLICANT_EMAIL = 'robin.f.collins@outlook.com';
const APPLICANT_PHONE = '0475 795 732';
const APPLICANT_GITHUB = 'github.com/robin-collins';

// ============================================================================
// CONFIGURATION - Customize these for each application
// ============================================================================

const POSITION_TITLE = 'Full Job Title';
const COMPANY_NAME = 'Your Company Name';

const { generateCVFilename } = require('./filename_helpers');
const OUTPUT_FILE = generateCVFilename(APPLICANT_NAME, POSITION_TITLE, COMPANY_NAME);


// ============================================================================
// CONTENT SECTIONS - Customize with job-specific content
// ============================================================================

/**
 * Profile/Summary - Tailor to target role
 */
const PROFILE = `[Write a compelling 3-4 sentence professional summary highlighting your most relevant experience, key skills, and unique value proposition for this specific role. Include years of experience, primary expertise areas, and notable achievements.]`;

/**
 * Core Competencies - Key skill areas with descriptions
 * Format: { title: "Skill Area", description: "Detailed description" }
 */
const CORE_COMPETENCIES = [
  {
    title: "[Competency 1]",
    description: "[Description of expertise and experience in this area]"
  },
  {
    title: "[Competency 2]",
    description: "[Description of expertise and experience in this area]"
  },
  {
    title: "[Competency 3]",
    description: "[Description of expertise and experience in this area]"
  }
];

/**
 * Technical Skills - Categorized skill listings
 * Format: { category: "Category Name", skills: "Comma-separated skills" }
 */
const TECHNICAL_SKILLS = [
  { category: "[Category 1]", skills: "[Skill 1, Skill 2, Skill 3]" },
  { category: "[Category 2]", skills: "[Skill 1, Skill 2, Skill 3]" },
  { category: "[Category 3]", skills: "[Skill 1, Skill 2, Skill 3]" }
];

/**
 * Certifications & Education
 * Format: { title: "Certification/Degree", description: "Details" }
 */
const CERTIFICATIONS = [
  {
    title: "[Certification/Degree Title]",
    description: "[Institution, year, or relevant details]"
  }
];

/**
 * Professional Experience
 * Format: {
 *   title: "Job Title",
 *   company: "Company Name" (optional),
 *   location: "City, State" (optional),
 *   dates: "Start - End",
 *   summary: "Brief role description" (optional),
 *   achievements: ["Achievement 1", "Achievement 2", ...]
 * }
 */
const EXPERIENCE = [
  {
    title: "[Job Title]",
    company: "[Company Name]",
    location: "[Location]",
    dates: "[Date Range]",
    summary: "[Optional: Brief description of role]",
    achievements: [
      "[Achievement with quantifiable impact]",
      "[Achievement with quantifiable impact]"
    ]
  }
];

/**
 * Key Projects (Optional)
 * Format: {
 *   title: "Project Title",
 *   organization: "Organization Name",
 *   dates: "Date Range",
 *   achievements: ["Achievement 1", "Achievement 2", ...]
 * }
 */
const KEY_PROJECTS = [
  {
    title: "[Project Title]",
    organization: "[Organization]",
    dates: "[Date Range]",
    achievements: [
      "[Project achievement or outcome]"
    ]
  }
];

/**
 * Key Strengths (Optional)
 * Format: { title: "Strength Title", description: "Description" }
 */
const KEY_STRENGTHS = [
  {
    title: "[Strength 1]",
    description: "[Description of this strength with evidence]"
  }
];

// ============================================================================
// STYLE DEFINITIONS - Per CV_Styling_Guide.md specifications
// ============================================================================

const BRAND_COLOR = "11217B"; // Navy blue

const styles = {
  default: {
    document: {
      run: { font: "Calibri", size: 22 }
    }
  },
  paragraphStyles: [
    {
      id: "Name",
      name: "Name",
      basedOn: "Normal",
      run: {
        font: "Calibri",
        size: 66,           // 33pt
        bold: true,
        color: BRAND_COLOR
      },
      paragraph: {
        spacing: { after: 60 },
        alignment: AlignmentType.LEFT
      }
    },
    {
      id: "ContactInfo",
      name: "Contact Info",
      basedOn: "Normal",
      run: {
        font: "Calibri",
        size: 22            // 11pt
      },
      paragraph: {
        spacing: { after: 120 },
        alignment: AlignmentType.LEFT
      }
    },
    {
      id: "SectionHeading",
      name: "Section Heading",
      basedOn: "Normal",
      run: {
        font: "Calibri",
        size: 28,           // 14pt
        bold: true,
        color: BRAND_COLOR
      },
      paragraph: {
        spacing: {
          before: 200,
          after: 120
        },
        border: {
          bottom: {
            color: BRAND_COLOR,
            space: 1,
            style: BorderStyle.SINGLE,
            size: 18
          }
        }
      }
    },
    {
      id: "JobTitle",
      name: "Job Title",
      basedOn: "Normal",
      run: {
        font: "Calibri",
        size: 22,           // 11pt
        bold: true,
        color: BRAND_COLOR
      },
      paragraph: {
        spacing: {
          before: 120,
          after: 60
        }
      }
    },
    {
      id: "Body",
      name: "Body",
      basedOn: "Normal",
      run: {
        font: "Calibri",
        size: 21            // 10.5pt
      },
      paragraph: {
        spacing: { after: 100 },
        alignment: AlignmentType.JUSTIFIED
      }
    }
  ]
};

const numbering = {
  config: [
    {
      reference: "bullet-list",
      levels: [{
        level: 0,
        format: LevelFormat.BULLET,
        text: "•",
        alignment: AlignmentType.LEFT,
        style: {
          paragraph: {
            indent: { left: 720, hanging: 360 }
          }
        }
      }]
    }
  ]
};

// ============================================================================
// DOCUMENT GENERATION FUNCTIONS
// ============================================================================

/**
 * Create header section with name and contact info
 */
function createHeader() {
  return [
    new Paragraph({
      style: "Name",
      children: [new TextRun(APPLICANT_NAME)]
    }),
    new Paragraph({
      style: "ContactInfo",
      children: [
        new ExternalHyperlink({
          children: [new TextRun({ text: APPLICANT_EMAIL, style: "Hyperlink" })],
          link: `mailto:${APPLICANT_EMAIL}`
        }),
        new TextRun(` | ${APPLICANT_PHONE} | `),
        new ExternalHyperlink({
          children: [new TextRun({ text: APPLICANT_GITHUB, style: "Hyperlink" })],
          link: `https://${APPLICANT_GITHUB}`
        })
      ]
    })
  ];
}

/**
 * Create a section heading
 */
function createSectionHeading(text) {
  return new Paragraph({
    style: "SectionHeading",
    children: [new TextRun(text)]
  });
}

/**
 * Create a bullet point paragraph
 */
function createBullet(content) {
  if (typeof content === 'string') {
    return new Paragraph({
      numbering: { reference: "bullet-list", level: 0 },
      children: [new TextRun(content)]
    });
  }
  // Allow TextRun array for formatted content
  return new Paragraph({
    numbering: { reference: "bullet-list", level: 0 },
    children: content
  });
}

/**
 * Create competency bullet with bold title
 */
function createCompetencyBullet(title, description) {
  return new Paragraph({
    numbering: { reference: "bullet-list", level: 0 },
    children: [
      new TextRun({ text: `${title}: `, bold: true }),
      new TextRun(description)
    ]
  });
}

/**
 * Create job title line with proper formatting
 * Format: Bold Blue Title | Bold Black Company | Italic Black Location | Regular Black Dates
 */
function createJobTitle(job) {
  const children = [
    new TextRun({ text: job.title, bold: true, color: BRAND_COLOR })
  ];

  if (job.company) {
    children.push(
      new TextRun({ text: " | ", color: "000000" }),
      new TextRun({ text: job.company, bold: true, color: "000000" })
    );
  }

  if (job.location) {
    children.push(
      new TextRun({ text: " | ", color: "000000" }),
      new TextRun({ text: job.location, italics: true, color: "000000" })
    );
  }

  if (job.dates) {
    children.push(
      new TextRun({ text: " | ", color: "000000" }),
      new TextRun({ text: job.dates, color: "000000" })
    );
  }

  return new Paragraph({
    style: "JobTitle",
    children: children
  });
}

/**
 * Create profile section
 */
function createProfileSection() {
  return [
    createSectionHeading("PROFILE"),
    new Paragraph({
      style: "Body",
      children: [new TextRun(PROFILE)]
    })
  ];
}

/**
 * Create core competencies section
 */
function createCoreCompetenciesSection() {
  const paragraphs = [createSectionHeading("CORE COMPETENCIES")];
  CORE_COMPETENCIES.forEach(comp => {
    paragraphs.push(createCompetencyBullet(comp.title, comp.description));
  });
  return paragraphs;
}

/**
 * Create technical skills section
 */
function createTechnicalSkillsSection() {
  const paragraphs = [createSectionHeading("TECHNICAL SKILLS")];
  TECHNICAL_SKILLS.forEach(skill => {
    paragraphs.push(createCompetencyBullet(skill.category, skill.skills));
  });
  return paragraphs;
}

/**
 * Create certifications section
 */
function createCertificationsSection() {
  const paragraphs = [createSectionHeading("CERTIFICATIONS & EDUCATION")];
  CERTIFICATIONS.forEach(cert => {
    paragraphs.push(new Paragraph({
      numbering: { reference: "bullet-list", level: 0 },
      children: [
        new TextRun({ text: cert.title, bold: true }),
        new TextRun(cert.description ? ` - ${cert.description}` : "")
      ]
    }));
  });
  return paragraphs;
}

/**
 * Create experience section
 */
function createExperienceSection() {
  const paragraphs = [createSectionHeading("PROFESSIONAL EXPERIENCE")];

  EXPERIENCE.forEach(job => {
    paragraphs.push(createJobTitle(job));

    if (job.summary) {
      paragraphs.push(new Paragraph({
        style: "Body",
        children: [new TextRun(job.summary)]
      }));
    }

    job.achievements.forEach(achievement => {
      paragraphs.push(createBullet(achievement));
    });
  });

  return paragraphs;
}

/**
 * Create key projects section (optional)
 */
function createKeyProjectsSection() {
  if (!KEY_PROJECTS || KEY_PROJECTS.length === 0) return [];

  const paragraphs = [createSectionHeading("KEY PROJECTS")];

  KEY_PROJECTS.forEach(project => {
    paragraphs.push(new Paragraph({
      style: "JobTitle",
      children: [
        new TextRun({ text: project.title, bold: true, color: BRAND_COLOR }),
        new TextRun({ text: " | ", color: "000000" }),
        new TextRun({ text: project.organization, bold: true, color: "000000" }),
        new TextRun({ text: " | ", color: "000000" }),
        new TextRun({ text: project.dates, italics: true, color: "000000" })
      ]
    }));

    project.achievements.forEach(achievement => {
      paragraphs.push(createBullet(achievement));
    });
  });

  return paragraphs;
}

/**
 * Create key strengths section (optional)
 */
function createKeyStrengthsSection() {
  if (!KEY_STRENGTHS || KEY_STRENGTHS.length === 0) return [];

  const paragraphs = [createSectionHeading("KEY STRENGTHS")];
  KEY_STRENGTHS.forEach(strength => {
    paragraphs.push(createCompetencyBullet(strength.title, strength.description));
  });
  return paragraphs;
}

/**
 * Generate complete CV document
 */
function generateCV() {
  const doc = new Document({
    styles: styles,
    numbering: numbering,
    sections: [{
      properties: {
        page: {
          margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } // 1 inch margins
        }
      },
      children: [
        ...createHeader(),
        ...createProfileSection(),
        ...createCoreCompetenciesSection(),
        ...createTechnicalSkillsSection(),
        ...createCertificationsSection(),
        ...createExperienceSection(),
        ...createKeyProjectsSection(),
        ...createKeyStrengthsSection()
      ]
    }]
  });

  return doc;
}

/**
 * Save document to file
 */
async function main() {
  try {
    const doc = generateCV();
    const buffer = await Packer.toBuffer(doc);
    fs.writeFileSync(OUTPUT_FILE, buffer);
    console.log(`✅ CV created successfully: ${OUTPUT_FILE}`);
  } catch (error) {
    console.error('❌ Error generating CV:', error);
    process.exit(1);
  }
}

// Run if called directly
if (require.main === module) {
  main();
}

module.exports = { generateCV };
