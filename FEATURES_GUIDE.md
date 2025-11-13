# Enterprise-Level BRD Analysis - Features Guide

## 🎯 Overview

The application now includes **enterprise-level analysis** with detailed extraction of:
- Requirements (Functional & Non-Functional)
- Stakeholders
- Risks & Mitigation Strategies
- Compliance Requirements
- Integration Points
- Performance Metrics
- Timeline & Milestones
- Resource Requirements

## 🚀 How to Use the New Features

### Step 1: Configure OpenAI API

You have two options:

#### Option A: Use Real OpenAI API (Recommended for Production)

1. Open your `.env.local` or `.env` file
2. Set `USE_OPENAI_MOCK=false` (or remove the line)
3. Ensure `OPENAI_API_KEY` is set with a valid key
4. Restart your development server

```bash
# In .env.local
USE_OPENAI_MOCK=false
OPENAI_API_KEY=sk-your-actual-key-here
```

#### Option B: Use Mock Mode (For Testing)

1. Keep `USE_OPENAI_MOCK=true` in your `.env.local`
2. You'll see simulated enterprise-level data
3. No API costs, but data is simulated

### Step 2: Upload a BRD Document

1. Go to `/dashboard`
2. Upload a BRD document (PDF, DOCX, or TXT)
3. The system will automatically:
   - Parse the document
   - Perform **enterprise-level analysis** using GenAI
   - Extract all detailed information

### Step 3: View Enterprise-Level Analysis

After upload, you'll see the **Analysis Results** step with **9 tabs**:

1. **Overview** - Summary statistics and key metrics
2. **Requirements** - Detailed functional & non-functional requirements
3. **Stakeholders** - All identified stakeholders with roles
4. **Risks** - Risk assessment with severity and mitigation
5. **Compliance** - Regulatory and compliance requirements
6. **Integrations** - Integration points and APIs
7. **Metrics** - Performance metrics and KPIs
8. **Timeline** - Project phases and milestones
9. **Resources** - Resource requirements and allocations

### Step 4: Answer Generated Questions

1. Go to the **"Review Questions"** step
2. GenAI will have generated targeted questions based on gaps in the analysis
3. Answer all questions to provide missing information

### Step 5: Add Customer Expectations

1. Go to the **"Customer Expectations"** step
2. Add any additional expectations or requirements
3. Click **"Save Expectations"**

### Step 6: Generate Detailed Documents

1. After completing all steps, click **"Generate BRD & TDD"**
2. GenAI will generate:
   - **Detailed BRD** (17 sections) with all enterprise-level information
   - **Detailed TDD** (14 sections) with comprehensive technical design

### Step 7: View Generated Documents

1. You'll be redirected to `/dashboard/results?sessionId=...`
2. View the generated BRD and TDD documents
3. Download as Markdown files

## 📊 What You'll See

### With Real OpenAI API (`USE_OPENAI_MOCK=false`)

- **Real enterprise-level analysis** extracted from your BRD
- **Intelligent question generation** based on actual gaps
- **Comprehensive BRD & TDD** documents with real insights
- **All 9 analysis tabs** populated with actual data

### With Mock Mode (`USE_OPENAI_MOCK=true`)

- **Simulated enterprise-level data** for testing
- **Sample questions** for demonstration
- **Example BRD & TDD** documents
- **All UI features** work, but with mock data

## 🔧 Current Configuration

Based on your `.env` file:
- ✅ OpenAI API Key: **Set**
- ⚠️ Mock Mode: **ENABLED** (`USE_OPENAI_MOCK=true`)
- 📝 Model: `gpt-4o`

## 🎯 To See Real Features

**Change this line in your `.env.local`:**

```bash
# Change from:
USE_OPENAI_MOCK=true

# To:
USE_OPENAI_MOCK=false
```

Then restart your dev server:
```bash
npm run dev
```

## 📝 Workflow Summary

```
1. Upload BRD
   ↓
2. GenAI performs Enterprise-Level Analysis
   ↓
3. View Analysis Results (9 tabs with detailed info)
   ↓
4. Answer GenAI-Generated Questions
   ↓
5. Add Customer Expectations
   ↓
6. Generate Detailed BRD & TDD
   ↓
7. View & Download Documents
```

## 🐛 Troubleshooting

### "I don't see enterprise-level details"

- **Check**: Are you using mock mode? (`USE_OPENAI_MOCK=true`)
- **Solution**: Set `USE_OPENAI_MOCK=false` and restart server

### "OpenAI API quota exceeded"

- Visit: https://platform.openai.com/account/billing
- Add payment method or purchase credits
- Check usage limits

### "Analysis seems basic"

- Ensure you uploaded a comprehensive BRD document
- The more detailed your input BRD, the more detailed the analysis
- Try with a real BRD document (not a simple text file)

## ✅ Features Checklist

- [x] Enterprise-level analysis extraction
- [x] 9-tab detailed analysis view
- [x] GenAI-powered question generation
- [x] Comprehensive BRD generation (17 sections)
- [x] Comprehensive TDD generation (14 sections)
- [x] All data integrated into final documents
- [x] Mock mode for testing
- [x] Real OpenAI API support

## 🎨 UI Features

All UI components use **React Bits** styling:
- Animated backgrounds (Dots pattern on dashboard)
- Animated buttons, inputs, textareas
- Animated cards and text
- Smooth transitions and hover effects

---

**Need Help?** Check the console for error messages or API responses.

