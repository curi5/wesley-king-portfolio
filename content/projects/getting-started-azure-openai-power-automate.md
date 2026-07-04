---
title: "Getting Started with Azure OpenAI in Power Automate"
date: 2026-02-10
summary: "A practical guide to integrating Azure OpenAI into Power Automate flows for intelligent document processing."
tags: ["Azure", "Power Automate", "AI"]
draft: false
---

Integrating Azure OpenAI with Power Automate opens up powerful automation scenarios — from summarising documents to extracting structured data from unstructured inputs.

## Why Azure OpenAI + Power Platform?

The combination gives you:

- **Enterprise security** — Azure OpenAI runs within your tenant boundary
- **Low-code integration** — HTTP actions or custom connectors in Power Automate
- **Rapid prototyping** — Build AI-powered flows without a dedicated dev team

## Basic Flow Architecture

1. Trigger on new document (SharePoint, Outlook, etc.)
2. Extract text content from the file
3. Call Azure OpenAI via HTTP action with a structured prompt
4. Parse the JSON response and write to Dataverse or SharePoint

```json
{
  "model": "gpt-4o",
  "messages": [
    {
      "role": "system",
      "content": "Extract invoice fields as JSON."
    },
    {
      "role": "user",
      "content": "{{documentText}}"
    }
  ]
}
```

## Tips for Production

- Store your API key in Azure Key Vault and reference it via an environment variable
- Add retry logic for transient API failures
- Log prompt tokens for cost monitoring
- Test with representative documents before go-live

## Next Steps

Consider wrapping repeated patterns into a custom connector or a reusable child flow to keep your main flows clean and maintainable.
