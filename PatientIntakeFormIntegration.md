# Patient Intake Form Integration

## Overview

Successfully integrated a comprehensive patient intake form tool into the Hue Medical AI agent's capabilities. This tool allows the agent to collect, store, and retrieve detailed patient information based on the University of Florida & Shands Adult Psychiatry Outpatient Clinic intake form.

## Key Features

### 1. Comprehensive Data Collection

The intake form tool captures extensive patient information across multiple categories:

- **Basic Information**: Name, age, contact details, address
- **Chief Complaint**: Primary issues and current stressors
- **Symptom Assessment**: 40+ symptoms across mood, anxiety, psychotic, and cognitive domains
- **Psychiatric History**: Previous diagnoses, providers, hospitalizations, and medications
- **Medical History**: Current conditions, medications, allergies, and physical symptoms
- **Substance Use History**: Detailed tracking of substance use patterns
- **Family History**: Genetic and familial health conditions
- **Social History**: Living situation, education, employment, relationships, and trauma history
- **Safety Assessment**: Risk evaluation for self-harm and violence

### 2. Memory Integration

The tool integrates seamlessly with the existing Mem0 memory system:

- Stores complete intake forms with unique IDs
- Extracts and stores key medical information separately for quick retrieval
- Flags safety concerns for immediate attention
- Maintains HIPAA-compliant data isolation per patient

## Tool Functions

### `collectPatientIntake`

Collects and stores patient intake form data.

**Parameters:**

- `intakeData`: Partial or complete patient intake form data
- `userId`: Patient identifier (default: 'default_user')

**Returns:**

- `intakeId`: Unique identifier for the submitted form
- `summary`: Human-readable summary of key information

**Example Usage:**

```typescript
const result = await collectPatientIntake({
  name: "John Doe",
  age: 35,
  chiefComplaint: "Anxiety and sleep problems",
  symptoms: {
    anxiety: true,
    sleepProblems: true,
    panicAttacks: false
  },
  medicalHistory: {
    medicalConditions: ["Hypertension", "Type 2 Diabetes"],
    currentMedications: [
      {
        name: "Metformin",
        dosage: "500mg",
        frequency: "Twice daily",
        condition: "Diabetes",
        prescriber: "Dr. Smith"
      }
    ]
  },
  safetyAssessment: {
    currentSuicidalThoughts: false,
    currentHomicidalThoughts: false
  }
}, "patient_123");
```

### `retrievePatientIntake`

Retrieves a previously submitted intake form.

**Parameters:**

- `intakeId`: The intake form ID to retrieve
- `userId`: Patient identifier

**Returns:**

- Complete `PatientIntakeForm` object or null if not found

## Data Structure

### PatientIntakeForm Interface

The complete TypeScript interface includes:

```typescript
interface PatientIntakeForm {
  // Basic Information
  date: string
  name: string
  age: number
  address: string
  homePhone?: string
  workPhone?: string
  cellPhone?: string
  
  // Chief Complaint
  chiefComplaint: string
  currentStressors?: string
  
  // Symptoms (40+ boolean/enum fields)
  symptoms: {
    depression?: boolean
    lossOfInterest?: boolean
    // ... (extensive symptom checklist)
  }
  
  // Psychiatric History
  psychiatricHistory: {
    diagnoses?: string[]
    providers?: Array<{...}>
    hospitalizations?: Array<{...}>
    medications?: Array<{...}>
  }
  
  // Medical History
  medicalHistory: {
    primaryCareDoctor?: string
    medicalConditions?: string[]
    currentMedications?: Array<{...}>
    // ...
  }
  
  // Additional sections for substance use, family history, 
  // social history, and safety assessment
}
```

## Safety Features

### Automatic Safety Flagging

The system automatically identifies and flags critical safety concerns:

- Current suicidal ideation
- Current homicidal ideation  
- Past suicide attempts
- History of violence

When safety concerns are detected, they are:

1. Stored with URGENT priority flag
2. Included prominently in the intake summary
3. Made immediately accessible for clinical review

### Data Privacy

- All patient data is stored with user-specific isolation
- Each intake form receives a unique, non-guessable ID
- Data can be retrieved only with proper user context

## Integration with Existing Tools

The intake form tool works seamlessly with other medical tools:

1. **With Appointment Scheduling**: Intake forms can be linked to appointments
2. **With Patient Information Storage**: Key data is extracted and stored for quick access
3. **With Memory Retrieval**: Historical intake data can be searched and retrieved

## Clinical Workflow

### Typical Usage Flow

1. **Initial Contact**: Agent collects basic patient information
2. **Symptom Screening**: Agent asks about current symptoms and concerns
3. **History Taking**: Agent gathers medical and psychiatric history
4. **Risk Assessment**: Agent evaluates safety concerns
5. **Data Storage**: Complete form is stored with unique ID
6. **Summary Generation**: Key points are summarized for clinical review
7. **Follow-up**: Intake data informs appointment scheduling and treatment planning

## Benefits

1. **Comprehensive Data Collection**: Captures all relevant clinical information
2. **Structured Format**: Ensures consistency across patient intakes
3. **Efficient Retrieval**: Quick access to historical intake data
4. **Safety Prioritization**: Automatic flagging of urgent concerns
5. **Integration Ready**: Works with existing appointment and memory systems
6. **HIPAA Compliant**: Maintains proper data isolation and security

## Future Enhancements

Potential improvements for future iterations:

- PDF generation of completed intake forms
- Integration with EHR systems
- Multi-language support
- Adaptive questioning based on responses
- Clinical decision support based on intake data
- Automated risk scoring algorithms

## Technical Implementation

The implementation includes:

- TypeScript interfaces for type safety
- Async/await pattern for data operations
- Error handling with detailed status responses
- Memory persistence through Mem0 integration
- Modular design for easy extension

## Conclusion

The patient intake form tool significantly enhances the Hue Medical AI agent's ability to collect and manage comprehensive patient information. It provides a structured, efficient, and safe method for gathering critical clinical data while maintaining compliance with healthcare data standards.
