# Data Model

## Entities

### Project
Represents a construction or engineering project completed by Triple Mirrors, such as a cinema, business center, or residential complex. It acts as the core proof of capability.

### Service
Represents a primary business offering (Mechanical, Electrical, Plumbing) and details the specific capabilities within that domain.

### Client
Represents a partner or customer organization that Triple Mirrors has successfully worked with, serving as social proof and credibility.

### Inquiry
Represents a message or lead generated through the website's contact forms, capturing potential business opportunities.

## Relationships

- **Project** belongs to many **Service** (A project can involve Mechanical, Electrical, and Plumbing work)
- **Client** has many **Project** (A client like MUVI Cinemas may have multiple executed projects)
- **Service** has many **Project** (A service category lists all projects where it was applied)
