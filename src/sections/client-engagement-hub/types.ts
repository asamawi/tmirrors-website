// =============================================================================
// Data Types
// =============================================================================

export interface ContactChannel {
    id: string
    label: string
    value: string
    icon: string
    action: string
}

export type ProjectType =
    | 'Cinema Complex'
    | 'Business Center'
    | 'Residential Villa'
    | 'Restaurant Chain'
    | 'Hospital / Medical'
    | 'Maintenance Contract'
    | 'Other'

export interface InquiryFormState {
    name: string
    companyName: string
    email: string
    phone: string
    projectType: ProjectType
    message: string
}

// =============================================================================
// Component Props
// =============================================================================

export interface ContactFormProps {
    projectTypes: ProjectType[]
    onSubmit: (data: InquiryFormState) => Promise<void>
    isSubmitting?: boolean
}

export interface ContactChannelsProps {
    channels: ContactChannel[]
}
