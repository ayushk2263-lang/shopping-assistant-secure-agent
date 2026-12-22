
<div align="center">

# 🛒 SecureCart AI

### Security-First Agentic AI Shopping Assistant

**Intelligent Shopping. Secure Transactions. Responsible AI.**

A full-stack, security-focused AI shopping assistant combining conversational commerce, intelligent tool orchestration, real-time streaming, and security-driven software engineering.

[![Live Demo](https://img.shields.io/badge/Live_Demo-Explore_SecureCart_AI-2563EB?style=for-the-badge&logo=vercel)](https://securecart-ai.vercel.app/)
[![GitHub](https://img.shields.io/badge/GitHub-Source_Code-181717?style=for-the-badge&logo=github)](https://github.com/ayushk2263-lang/shopping-assistant-secure-agent)

![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)
![Google ADK](https://img.shields.io/badge/Google_ADK_2.0-4285F4?style=flat-square&logo=google&logoColor=white)
![Gemini](https://img.shields.io/badge/Gemini_AI-886FBF?style=flat-square&logo=google&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=flat-square&logo=docker&logoColor=white)
![Semgrep](https://img.shields.io/badge/Semgrep-00A86B?style=flat-square&logo=semgrep&logoColor=white)
![Pytest](https://img.shields.io/badge/Pytest-0A9EDC?style=flat-square&logo=pytest&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white)
![Render](https://img.shields.io/badge/Render-46E3B7?style=flat-square&logo=render&logoColor=black)

</div>

---

## 📖 Overview

SecureCart AI is a full-stack agentic AI application designed to demonstrate how intelligent shopping assistants can be developed with security considerations embedded throughout the software development lifecycle.

Built using Google Agent Development Kit (ADK) 2.0 and Gemini, the platform enables users to interact with shopping workflows through natural-language conversations while delegating supported operations to specialized agent tools.

The application combines a modern Next.js frontend with a Python-based FastAPI backend, real-time response streaming, structured tool execution, and security-oriented development practices.

Unlike a conventional shopping chatbot, SecureCart AI emphasizes the relationship between AI-generated decisions, deterministic business logic, input validation, and secure application design.

---

## 🚀 Live Deployment

| Resource | Link |
|---|---|
| Live Application | [Launch SecureCart AI](https://securecart-ai.vercel.app/) |
| Source Code | [GitHub Repository](https://github.com/ayushk2263-lang/shopping-assistant-secure-agent) |
| Frontend Hosting | Vercel |
| Backend Hosting | Render |
| Developer Portfolio | [Ayush Kumar](https://ayush-portfolio-silk-ten.vercel.app/) |

> The backend is hosted on Render. Initial requests may experience a cold-start delay when the service has been inactive.

---

## ✨ Key Highlights

| Capability | Description |
|---|---|
| Agentic AI | Google ADK-powered intelligent workflows |
| Conversational Commerce | Natural-language shopping interactions |
| Tool Orchestration | Specialized tools for supported shopping operations |
| Cart Management | Conversational cart interactions |
| Discount Redemption | Single-use discount redemption workflow |
| Checkout | Validated checkout operations |
| Real-Time Streaming | Server-Sent Events (SSE) |
| Input Validation | Structured validation using Pydantic |
| Threat Modeling | STRIDE-based security analysis |
| Static Security Analysis | Custom Semgrep rules |
| Automated Testing | Outcome-based Pytest security tests |
| Development Security | Pre-commit hooks and TDD planning gates |
| Cloud Deployment | Separate frontend and backend services |

---

## 🎯 Problem Statement

Traditional AI assistants primarily generate conversational responses. However, applications that perform shopping operations require additional engineering considerations because their actions can affect application state and transaction-related workflows.

Potential challenges include:

- Invalid or manipulated tool inputs.
- Unauthorized or unintended operations.
- Repeated discount redemption.
- Inconsistent application state.
- Unreliable AI-generated decisions.
- Exposure of sensitive configuration.
- Security regressions during development.

SecureCart AI explores these challenges through structured agent tools, validation mechanisms, threat modeling, and automated security testing.

---

## 🧩 Core Features

### 💬 1. Conversational Shopping Assistant

Users interact with the application through natural-language requests rather than relying exclusively on traditional shopping interfaces.

Supported interactions include:

- Product discovery.
- Shopping-related queries.
- Product selection.
- Cart interactions.
- Discount redemption.
- Checkout-related requests.

Google Gemini provides language understanding, while Google ADK coordinates supported agent operations.

### 🤖 2. Intelligent Agent Orchestration

The application uses Google ADK to coordinate interactions between the language model and specialized shopping tools.

The agent interprets user requests, determines relevant supported operations, and returns the resulting information through the conversational interface.

This approach separates natural-language reasoning from application-specific execution logic.

### 🛒 3. Shopping Cart Management

The shopping workflow supports conversational interactions with cart-related operations.

The architecture demonstrates how an AI interface can interact with application state through controlled tools instead of relying solely on generated text.

### 🏷️ 4. Single-Use Discount Redemption

SecureCart AI includes a discount redemption workflow designed to prevent repeated use of a single-use discount.

This demonstrates the importance of enforcing business rules within application logic rather than relying exclusively on instructions provided to a language model.

### 🔐 5. Secure Checkout Workflow

Checkout-related operations are designed around structured tool execution and validation.

The workflow demonstrates:

- Controlled transaction-related operations.
- Validation of supported inputs.
- Enforcement of application-specific business rules.
- Separation of AI reasoning from execution logic.

The application is an educational shopping system and should not be interpreted as a certified payment-processing platform.

### ⚡ 6. Real-Time Response Streaming

Server-Sent Events (SSE) enable incremental communication between the backend and frontend.

This supports a more responsive conversational experience by allowing the interface to receive updates without waiting for the complete agent response.

### 🛡️ 7. Security-Driven Development

Security considerations are incorporated into both application design and the development workflow.

The project includes threat analysis, static security scanning, automated tests, validation hooks, and development-time security checks.

---

## 🛠️ Technology Stack

### 🎨 Frontend

| Technology | Purpose |
|---|---|
| Next.js | React-based web application framework |
| React | Component-based user interface |
| TypeScript | Type-safe frontend development |
| Server-Sent Events | Incremental response streaming |

### ⚙️ Backend and AI

| Technology | Purpose |
|---|---|
| Python | Backend application development |
| FastAPI | API and streaming service |
| Google ADK 2.0 | Agent development and orchestration |
| Google Gemini | Natural-language understanding and reasoning |
| Pydantic | Structured data and input validation |
| uv | Python dependency and environment management |

### 🔒 Security and Testing

| Technology | Purpose |
|---|---|
| STRIDE | Structured threat modeling |
| Semgrep | Static application security analysis |
| Pytest | Automated functional and security testing |
| pytest-asyncio | Asynchronous test support |
| Pre-commit | Development-time validation hooks |
| Ruff | Python linting and code quality |
| TDD | Test-driven development methodology |

### ☁️ Deployment and Development

| Technology | Purpose |
|---|---|
| Docker | Backend containerization |
| Vercel | Frontend deployment |
| Render | Backend deployment |
| Git | Version control |
| GitHub | Source code management |
| Antigravity IDE | AI-assisted development |

---

## 🏗️ System Architecture

The following diagram represents the high-level logical architecture of SecureCart AI.

```mermaid
flowchart TD
    U[User] --> F[Next.js Frontend]

    F -->|HTTP Request| B[FastAPI Backend]

    B --> A[Google ADK Agent]

    A <--> G[Google Gemini]

    A --> V[Tool Validation Layer]

    V --> T1[Shopping Tools]
    V --> T2[Discount Redemption Tool]
    V --> T3[Checkout Tool]

    T1 --> R[Application Results]
    T2 --> R
    T3 --> R

    R --> A

    A --> B

    B -->|Server-Sent Events| F

    F --> U
```

### 🧱 Architectural Principles

- Separation of frontend and backend services.
- Modular agent and tool responsibilities.
- Structured tool input validation.
- Explicit application-level business rules.
- Real-time communication.
- Environment-based credential management.
- Security-oriented development practices.
- Independently deployable application components.

---

## 🔄 Agent Execution Workflow

```mermaid
flowchart TD
    A[User Shopping Request] --> B[Frontend Interface]

    B --> C[FastAPI Backend]

    C --> D[Google ADK Agent]

    D --> E[Gemini Reasoning]

    E --> F{Tool Required?}

    F -->|No| G[Generate Conversational Response]

    F -->|Yes| H[Select Supported Tool]

    H --> I[Validate Tool Input]

    I --> J{Input Valid?}

    J -->|No| K[Return Validation Error]

    J -->|Yes| L[Execute Shopping Operation]

    L --> M[Return Tool Result]

    M --> G
    K --> G

    G --> N[Stream Response to Frontend]

    N --> O[Display Result to User]
```

The agent is responsible for interpreting requests and coordinating supported tools. Application logic remains responsible for enforcing the relevant business constraints.

---

## 🛡️ Security Architecture

Security is a central engineering focus of SecureCart AI.

The project combines application-level validation with development-time security practices.

```mermaid
flowchart TD
    A[Security Requirements] --> B[STRIDE Threat Modeling]

    B --> C[Security Test Planning]

    C --> D[Application Implementation]

    D --> E[Input and Tool Validation]

    D --> F[Semgrep Static Analysis]

    D --> G[Pytest Security Tests]

    E --> H[Development Security Gates]
    F --> H
    G --> H

    H --> I{Checks Satisfied?}

    I -->|No| J[Review and Remediate]

    J --> D

    I -->|Yes| K[Deployment Candidate]
```

### 🔐 Security Controls

| Control | Purpose |
|---|---|
| Pydantic Validation | Validate structured application inputs |
| Agent Tool Hooks | Support validation of tool operations |
| Single-Use Discounts | Enforce discount-related business constraints |
| STRIDE Threat Modeling | Identify potential security risks |
| Custom Semgrep Rules | Detect selected insecure coding patterns |
| Pre-commit Hooks | Run configured checks during development |
| Pytest Security Tests | Verify expected security-related behavior |
| TDD Planning Gate | Incorporate testing into implementation planning |
| Environment Variables | Keep credentials outside application source code |

These mechanisms demonstrate security-conscious engineering practices. They do not constitute an independent security certification or guarantee that the application is free from vulnerabilities.

---

## 🚨 STRIDE Threat Modeling

SecureCart AI incorporates STRIDE as a framework for identifying and evaluating potential application threats.

| Threat Category | Security Consideration |
|---|---|
| Spoofing | Untrusted identities and requests |
| Tampering | Manipulation of inputs or application state |
| Repudiation | Accountability for application operations |
| Information Disclosure | Exposure of credentials or sensitive information |
| Denial of Service | Excessive or disruptive application requests |
| Elevation of Privilege | Unauthorized access to restricted operations |

The repository contains a dedicated threat model:

[View Threat Model](threat_model.md)

Threat modeling provides a structured foundation for evaluating application risks and designing appropriate controls.

---

## 🔍 Static Application Security Testing

SecureCart AI incorporates Semgrep into its development workflow.

Custom security rules are maintained within the `.semgrep/` directory.

Static analysis helps identify selected insecure implementation patterns before they become part of a deployed application.

Run the configured Semgrep rules:

```bash
uv run semgrep scan --config .semgrep/
```

Static analysis complements, rather than replaces, runtime validation, automated testing, and manual security review.

---

## 🧪 Test-Driven Development

The project explores a test-driven development workflow in which expected behavior is defined and validated alongside implementation.

```mermaid
flowchart LR
    A[Define Expected Behavior] --> B[Write Test]
    B --> C[Implement Functionality]
    C --> D[Run Tests]
    D --> E{Tests Pass?}
    E -->|No| C
    E -->|Yes| F[Refactor]
    F --> G[Security Review]
```

Security-related tests focus on observable application outcomes rather than relying exclusively on the wording of AI-generated responses.

---

## 🤖 AI-Assisted Security Remediation

SecureCart AI explores AI-assisted remediation as part of the development process.

The intended workflow includes:

1. Identify a potential security issue.
2. Analyze the affected implementation.
3. Generate or propose a corrective change.
4. Execute relevant security and functional tests.
5. Review the resulting implementation.

AI-generated changes should be reviewed and validated before deployment.

This capability concerns the software development workflow and should not be interpreted as a guarantee of autonomous runtime protection.

---

## 📁 Project Structure

```text
shopping-assistant-secure-agent/
│
├── .agents/
│   └── Agent development configurations
│
├── .semgrep/
│   └── Custom security scanning rules
│
├── app/
│   └── Backend and agent implementation
│
├── frontend/
│   └── Next.js web application
│
├── scratch/
│   └── Development experiments
│
├── tests/
│   └── Automated functional and security tests
│
├── .gitignore
├── .pre-commit-config.yaml
├── Dockerfile
├── GEMINI.md
├── agents-cli-manifest.yaml
├── pyproject.toml
├── threat_model.md
├── uv.lock
└── README.md
```

### 🗂️ Directory Responsibilities

| Directory / File | Responsibility |
|---|---|
| `app/` | Backend and agent application logic |
| `frontend/` | Web interface and frontend integration |
| `tests/` | Automated application tests |
| `.semgrep/` | Custom static security analysis rules |
| `.agents/` | Agent development configurations |
| `threat_model.md` | Security threat analysis |
| `Dockerfile` | Containerized deployment configuration |
| `pyproject.toml` | Python dependencies and tooling |
| `uv.lock` | Reproducible dependency resolution |
| `GEMINI.md` | AI-assisted development instructions |

---

## 🚀 Getting Started

### 📋 Prerequisites

Ensure the following tools are installed:

- Python 3.11–3.13
- uv
- Node.js
- npm
- Git
- Google Gemini API key
- Docker (optional)

A recent Node.js LTS release is recommended.

### 📥 1. Clone the Repository

```bash
git clone https://github.com/ayushk2263-lang/shopping-assistant-secure-agent.git
```

Navigate to the project directory:

```bash
cd shopping-assistant-secure-agent
```

### 📦 2. Install Backend Dependencies

```bash
uv sync
```

The project uses `uv.lock` to support reproducible Python dependency management.

### 🔑 3. Configure Environment Variables

Create a `.env` file in the project root.

```env
GEMINI_API_KEY=your_gemini_api_key
GOOGLE_GENAI_USE_VERTEXAI=False
```

Obtain a Gemini API key from:

https://aistudio.google.com/

Never commit actual API keys or sensitive configuration to GitHub.

### 🤖 4. Run the Google ADK Playground

```bash
uv run adk web . --port 8081
```

Open:

```text
http://127.0.0.1:8081
```

The ADK Playground provides an environment for exploring and testing agent interactions.

### 📦 5. Install Frontend Dependencies

Open a separate terminal:

```bash
cd frontend
npm install
```

### ▶️ 6. Start the Frontend

```bash
npm run dev
```

The Next.js development server typically runs at:

```text
http://localhost:3000
```

Configure the frontend to communicate with the appropriate backend service using the application's existing configuration.

The ADK Playground is intended for agent development and is not necessarily interchangeable with the application's FastAPI streaming backend.

---

## 🧪 Testing and Code Quality

### ✅ Run Automated Tests

From the repository root:

```bash
uv run pytest
```

For verbose test output:

```bash
uv run pytest -v
```

### 🔍 Run Security Analysis

```bash
uv run semgrep scan --config .semgrep/
```

### ⚙️ Install Pre-Commit Hooks

```bash
uv run pre-commit install
```

### ✅ Run Configured Pre-Commit Checks

```bash
uv run pre-commit run --all-files
```

### 🧹 Agent Development Linting

If Agents CLI is installed:

```bash
agents-cli lint
```

### 📋 Recommended Functional Test Scenarios

- Valid shopping-related requests.
- Unsupported conversational requests.
- Invalid tool parameters.
- Cart-related operations.
- Valid discount redemption.
- Repeated discount redemption.
- Checkout input validation.
- Backend communication failures.
- Streaming response handling.
- Missing environment configuration.

---

## 🐳 Docker

The repository includes a Dockerfile for backend containerization.

Build the container image:

```bash
docker build -t securecart-ai-backend .
```

Use the Dockerfile's configured startup command, required environment variables, and exposed application port when running the container.

Containerization supports consistent dependency installation and backend deployment across compatible environments.

---

## ☁️ Cloud Deployment Architecture

SecureCart AI uses independently hosted frontend and backend services.

```mermaid
flowchart LR
    U[User Browser] --> V[Vercel Frontend]

    V -->|HTTPS Requests| R[Render Backend]

    R --> A[Google ADK Agent]

    A <--> G[Google Gemini API]

    R -->|Streaming Responses| V
```

### 🌐 Frontend Deployment

| Configuration | Value |
|---|---|
| Platform | Vercel |
| Framework | Next.js |
| Application Directory | `frontend/` |
| Public URL | securecart-ai.vercel.app |

### ⚙️ Backend Deployment

| Configuration | Value |
|---|---|
| Platform | Render |
| Application | FastAPI |
| Runtime | Python |
| Container Configuration | Dockerfile |
| AI Integration | Google ADK and Gemini |

### 📋 Deployment Considerations

- Configure sensitive credentials on the backend hosting platform.
- Ensure the frontend references the correct backend endpoint.
- Configure appropriate cross-origin access.
- Verify streaming compatibility across deployment services.
- Account for possible backend cold starts.
- Review security and environment configuration before deployment.

---

## 💡 Engineering Highlights

SecureCart AI demonstrates practical experience across several software engineering disciplines.

### 💻 Software Engineering

- Full-stack application development.
- Modular application architecture.
- API integration.
- Structured input validation.
- Asynchronous application workflows.
- Real-time frontend and backend communication.
- Cloud deployment.
- Containerization.

### 🤖 Agentic AI

- Google ADK-based agent development.
- Gemini integration.
- Natural-language request interpretation.
- Tool selection and orchestration.
- Structured application operations.
- Separation of reasoning and execution.

### 🛡️ Security Engineering

- STRIDE threat modeling.
- Static application security analysis.
- Security-focused business logic.
- Automated security testing.
- Development-time security gates.
- AI-assisted remediation workflows.

### ✅ Software Quality

- Test-driven development.
- Outcome-based testing.
- Dependency management.
- Version control.
- Automated development checks.
- Maintainable application organization.

---

## 📸 Screenshots

<!--
Create a screenshots/ directory in the repository root.
Upload the images and uncomment the sections below.

### 🏠 Shopping Dashboard

![SecureCart AI Dashboard](screenshots/dashboard.png)

### 💬 Conversational Shopping Assistant

![Shopping Assistant](screenshots/shopping-assistant.png)

### 🛒 Shopping Cart

![Shopping Cart](screenshots/cart.png)

### 🏷️ Discount Redemption

![Discount Redemption](screenshots/discount-redemption.png)

### 🔐 Checkout Workflow

![Checkout Workflow](screenshots/checkout.png)

### 🧪 Security Test Results

![Security Tests](screenshots/security-tests.png)

### 🤖 Google ADK Playground

![ADK Playground](screenshots/adk-playground.png)
-->

---

## 💬 Example Interactions

The following examples illustrate the intended conversational shopping experience.

| User Request | Intended Operation |
|---|---|
| Show me available products | Product discovery |
| Help me choose a product | Conversational assistance |
| Add this product to my cart | Cart interaction |
| Apply my discount code | Discount redemption |
| Apply the same discount again | Business-rule validation |
| Proceed to checkout | Checkout workflow |

Actual responses depend on the available tools, application state, and model behavior.

---

## 🗺️ Roadmap

### ✅ Existing Capabilities

- [x] Conversational AI shopping assistant
- [x] Google ADK agent integration
- [x] Gemini-powered reasoning
- [x] Shopping-related tool orchestration
- [x] Single-use discount redemption
- [x] Checkout workflow
- [x] Structured input validation
- [x] Real-time response streaming
- [x] STRIDE threat modeling
- [x] Custom Semgrep rules
- [x] Automated Pytest testing
- [x] Pre-commit security checks
- [x] Docker configuration
- [x] Vercel frontend deployment
- [x] Render backend deployment

### 🔮 Future Enhancements

- [ ] Persistent database-backed shopping sessions
- [ ] User authentication and authorization
- [ ] Role-based access control
- [ ] Expanded product catalog
- [ ] Personalized product recommendations
- [ ] Real inventory service integration
- [ ] Payment gateway sandbox integration
- [ ] Order history and tracking
- [ ] Expanded prompt-injection testing
- [ ] API rate limiting and abuse prevention
- [ ] Automated CI/CD security pipelines
- [ ] Performance and observability dashboards
- [ ] Comprehensive end-to-end testing
- [ ] Independent application security assessment

---

## 🔐 Security and Privacy

SecureCart AI is developed as an educational and portfolio-oriented application demonstrating security-conscious agentic AI engineering.

Users and contributors should:

- Keep API credentials private.
- Avoid committing secrets to version control.
- Avoid entering real payment credentials.
- Validate AI-generated changes before deployment.
- Review dependencies and security advisories.
- Apply appropriate access controls before commercial use.

The project has not been independently certified for payment processing, regulatory compliance, or commercial transaction security.

---

## ⚠️ Limitations

- AI-generated responses may be inaccurate or inconsistent.
- The application depends on external AI service availability.
- Backend cold starts may affect initial response times.
- Security checks do not guarantee complete vulnerability prevention.
- Demonstration shopping workflows are not equivalent to a commercial e-commerce infrastructure.
- Production use would require additional security, reliability, persistence, and compliance controls.

---

## 🎓 Learning Outcomes

Through the development of SecureCart AI, the project explores:

- Building full-stack agentic AI applications.
- Developing specialized tools using Google ADK.
- Integrating Gemini with application workflows.
- Designing secure application-level business rules.
- Applying STRIDE threat modeling.
- Implementing automated static security checks.
- Developing outcome-based security tests.
- Using test-driven development practices.
- Streaming AI responses through Server-Sent Events.
- Deploying independently hosted frontend and backend services.

---

## 🤝 Contributing

Contributions, suggestions, and constructive feedback are welcome.

1. Fork the repository.
2. Create a feature branch.

```bash
git checkout -b feature/your-feature
```

3. Implement and test your changes.
4. Run relevant security and quality checks.
5. Commit your changes.

```bash
git commit -m "feat: add new functionality"
```

6. Push your branch.

```bash
git push origin feature/your-feature
```

7. Open a pull request.

Security-related contributions should include relevant validation or test evidence whenever possible.

---

## 🙏 Acknowledgements

SecureCart AI originated from hands-on learning associated with the Google and Kaggle 5-Day AI Agents Intensive Vibe Coding course.

The project extends these concepts into a deployed full-stack application emphasizing agent orchestration, software engineering, security-oriented development, and modern web technologies.

### 🔗 Resources

- [Google Agent Development Kit](https://google.github.io/adk-docs/)
- [Google Gemini API](https://ai.google.dev/)
- [FastAPI](https://fastapi.tiangolo.com/)
- [Next.js](https://nextjs.org/)
- [Semgrep](https://semgrep.dev/)
- [Pytest](https://docs.pytest.org/)
- [OWASP Foundation](https://owasp.org/)

---

## 📄 License and Usage

This project was developed for educational and portfolio purposes.

Refer to the repository's applicable licensing terms before redistributing or commercially using its source code.

---

## 👨‍💻 Author

### Ayush Kumar

B.Tech Information Technology  
SASTRA Deemed to be University

Interested in software engineering, full-stack development, agentic AI, backend systems, and security-conscious application development.

[![GitHub](https://img.shields.io/badge/GitHub-Ayush_Kumar-181717?style=for-the-badge&logo=github)](https://github.com/ayushk2263-lang)

[![Portfolio](https://img.shields.io/badge/Portfolio-Visit_Website-2563EB?style=for-the-badge&logo=vercel)](https://ayush-portfolio-silk-ten.vercel.app/)

---

<div align="center">

# 🛒 SecureCart AI

### Where Intelligent Commerce Meets Security Engineering.

Built with a focus on intelligent automation, responsible AI, and maintainable software engineering.

If you find this project interesting, consider giving the repository a star.

[Live Demo](https://securecart-ai.vercel.app/) · [Source Code](https://github.com/ayushk2263-lang/shopping-assistant-secure-agent) · [Portfolio](https://ayush-portfolio-silk-ten.vercel.app/)

**Developed by Ayush Kumar**

</div>
