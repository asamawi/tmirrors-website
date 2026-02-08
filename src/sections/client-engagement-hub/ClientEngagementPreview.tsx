import { useState } from 'react'
import data from '@/../product/sections/client-engagement-hub/data.json'
import { ContactChannels, ContactForm, LocationMap } from './components'
import type { InquiryFormState, ProjectType } from '../../product/sections/client-engagement-hub/types'

// Coerce types
const projectTypes = data.projectTypes as ProjectType[]

export default function ClientEngagementPreview() {
    const [isSubmitting, setIsSubmitting] = useState(false)

    const handleSubmit = async (formData: InquiryFormState) => {
        setIsSubmitting(true)
        console.log('Submitting form:', formData)

        // Simulate generic API delay
        await new Promise(resolve => setTimeout(resolve, 1500))

        setIsSubmitting(false)
        alert('Thank you! Your inquiry has been received.')
    }

    return (
        <div className="bg-white">
            {/* Header content could go here, or handled by the ContactForm internally */}

            <div className="mx-auto max-w-7xl px-6 lg:px-8 py-12 lg:py-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-16">
                    {/* Left Column: Channels */}
                    <div>
                        <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-10 font-heading">
                            Contact Information
                        </h2>
                        <ContactChannels channels={data.channels} />
                    </div>

                    {/* Right Column: Form */}
                    <div className="bg-white shadow-xl rounded-2xl ring-1 ring-slate-900/5">
                        <ContactForm
                            projectTypes={projectTypes}
                            onSubmit={handleSubmit}
                            isSubmitting={isSubmitting}
                        />
                    </div>
                </div>
            </div>

            {/* Full width map */}
            <LocationMap />
        </div>
    )
}
