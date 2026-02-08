import { useState } from 'react'
import data from '@/../product/sections/client-engagement-hub/data.json'
import { ContactChannels, ContactForm, LocationMap } from '@/../src/sections/client-engagement-hub/components'
import type { InquiryFormState, ProjectType } from '@/../product/sections/client-engagement-hub/types'

const projectTypes = data.projectTypes as ProjectType[]

export function ContactPage() {
    const [isSubmitting, setIsSubmitting] = useState(false)

    const handleSubmit = async (formData: InquiryFormState) => {
        setIsSubmitting(true)
        // Simulate API call
        console.log('Sending inquiry:', formData)
        await new Promise(resolve => setTimeout(resolve, 1500))
        setIsSubmitting(false)
        alert('Thank you! Your message has been sent.')
    }

    return (
        <div className="bg-white">
            <div className="pt-20 pb-10 text-center bg-slate-50 border-b border-slate-200">
                <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl font-heading">Contact Us</h1>
            </div>

            <div className="mx-auto max-w-7xl px-6 lg:px-8 py-12 lg:py-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-16">
                    <div>
                        <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-10 font-heading">
                            Get in Touch
                        </h2>
                        <ContactChannels channels={data.channels} />
                    </div>

                    <div className="bg-white shadow-xl rounded-2xl ring-1 ring-slate-900/5 h-fit">
                        <ContactForm
                            projectTypes={projectTypes}
                            onSubmit={handleSubmit}
                            isSubmitting={isSubmitting}
                        />
                    </div>
                </div>
            </div>

            <LocationMap />
        </div>
    )
}
