# Notis Health

**Technology for Human Performance, Mental Well-Being, and Health Optimization**

Notis Health is an emerging health technology company focused on helping individuals strengthen their well-being, improve positive mental health, and perform at their best.

Our mission is to develop accessible, evidence-informed digital experiences that help people better understand themselves, reflect on their well-being, and take meaningful steps toward personal growth.

## Our Mission

At Notis Health, we believe technology should empower people to understand and improve their well-being.

We aim to bridge the gap between human performance, mental wellness, and technology by creating tools that are intuitive, engaging, and actionable.

Our approach emphasizes:

- **Human Performance:** Helping individuals develop awareness of their well-being and personal potential.
- **Positive Mental Health:** Encouraging reflection, emotional awareness, and healthy development.
- **Technology-Driven Solutions:** Building accessible digital experiences that support informed decisions.
- **User-Centered Design:** Making complex health and wellness concepts easier to understand and navigate.

## Website

**Official Website:** [notishealth.com](https://www.notishealth.com/)

The Notis Health website serves as the company's digital presence and an entry point to its health and human-performance experiences.

The website is designed to answer four essential questions:

1. What does Notis Health do?
2. Why does it matter?
3. Why should visitors trust us?
4. What should visitors do next?

Our goal is to provide a welcoming, professional, and intuitive experience that communicates our purpose while guiding visitors toward meaningful engagement.

## Featured Product — Alignment Check

The **Notis Health Alignment Check** is an assessment experience designed to help users reflect on their mental well-being.

The current implementation is based on the Mental Health Continuum–Short Form (MHC-SF), using a 14-question assessment structure.

### Assessment Experience

The intended user journey includes:

1. **Introduction:** Understand the purpose of the assessment.
2. **Demographics and Consent:** Provide requested information and review consent.
3. **Assessment:** Complete 14 questions related to well-being.
4. **Personalized Results:** Receive a calculated well-being summary.
5. **Reflection:** Consider the results and their personal relevance.
6. **Submission:** Submit assessment information when the production submission workflow is enabled.
7. **Next Steps:** Explore relevant follow-up actions.

The Alignment Check is intended as an educational and reflective experience, not a clinical diagnosis or substitute for professional mental health care.

## Technology and Infrastructure

Notis Health uses a combination of web technologies, serverless services, and cloud-based data tools to support its digital experiences.

| Technology | Purpose |
|---|---|
| Webflow | Website development, hosting, and user experience |
| HTML5 | Assessment structure and embedded interfaces |
| CSS3 | Responsive styling and visual design |
| JavaScript | Assessment logic, scoring, and interactions |
| Cloudflare Workers | Serverless request handling |
| Google Apps Script | Backend data processing and integration |
| Google Sheets | Structured assessment data storage |
| Git and GitHub | Version control and development collaboration |

Additional technologies may be incorporated as the platform evolves.

## System Architecture

The assessment data integration follows this architecture:

```text
User
  |
  v
Notis Health Website (Webflow)
  |
  v
Alignment Check Assessment
  |
  v
Cloudflare Worker
  |
  v
Google Apps Script
  |
  v
Google Sheets Database
  |
  +-- Participants
  |
  +-- Assessment Responses
```

The system is designed to separate the user-facing experience from backend data processing and storage.

### Database Integration

The current database implementation includes:

- Participant records
- Assessment response records
- Unique participant and response identifiers
- Data validation and integrity checks
- Linked participant and assessment information
- Assessment scores and classification data

The database connection and integrity checks have been validated in development. Public submission readiness and production release controls remain separate milestones.

### Analytics

The assessment has a defined set of interaction events, including assessment starts, question interactions, completion, and results-related actions.

Analytics reporting and dashboard population remain areas for further implementation and validation.

## Development Priorities

Our current technology strategy focuses on three priorities.

### 1. Website Experience

Develop a clean, responsive, welcoming website that clearly communicates Notis Health's value and encourages visitors to engage with the platform.

### 2. Product Experience

Deliver an intuitive Alignment Check assessment that provides meaningful, understandable results and a positive user experience.

### 3. Data Reliability

Maintain a dependable connection between the website, backend services, and database while protecting the integrity of participant information.

## Security and Privacy

Because Notis Health works with information related to personal well-being, privacy and responsible data handling are important development considerations.

Our engineering priorities include:

- Validating incoming assessment data
- Restricting access to backend credentials
- Avoiding exposure of private API keys in client-side code
- Maintaining consistent participant and response identifiers
- Limiting unnecessary collection of personal information
- Testing data integrations before enabling public submissions
- Reviewing production readiness before release

Security, privacy, and data handling practices must be reviewed as the platform develops.

## Development Roadmap

### Current Development

- [x] Establish the Notis Health website
- [x] Develop the Alignment Check assessment experience
- [x] Implement assessment scoring logic
- [x] Establish the Google Sheets database structure
- [x] Connect the assessment backend through Cloudflare and Google Apps Script
- [x] Complete initial database integrity validation
- [ ] Complete production submission readiness
- [ ] Validate analytics reporting
- [ ] Refine website UI/UX and mobile responsiveness
- [ ] Conduct additional end-to-end user testing

### Future Development

- Enhanced user-facing insights
- Expanded analytics and reporting
- Additional health and human-performance tools
- Improved accessibility and user engagement
- Scalable backend infrastructure
- Continued security and privacy improvements

Roadmap items are subject to product validation, technical feasibility, and company priorities.

## Development and Collaboration

The Notis Health development process emphasizes maintainable code, iterative improvements, and reliable integrations.

Changes should be tested before production release, particularly when they affect assessment scoring, data collection, or backend connectivity.

Developers and collaborators should avoid committing credentials, private configuration values, or sensitive participant information to version control.

## Team

**Notis Health**

Technology leadership and development focus on the website experience, product functionality, backend integrations, and platform reliability.

**Chief Technology Officer:** Samariy Howard

## Disclaimer

Notis Health's digital wellness tools are intended to support education, self-reflection, and well-being awareness. They are not intended to diagnose, treat, or replace professional medical or mental health services.

---

**Notis Health — Strengthening Well-Being. Optimizing Human Performance.**

© 2026 Notis Health. All rights reserved.