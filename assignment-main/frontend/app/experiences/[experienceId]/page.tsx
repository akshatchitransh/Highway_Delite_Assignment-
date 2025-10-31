import React from 'react'
import ExperienceDetails from '@/components/ExperienceDetails'

interface PageProps {
    params: Promise<{
        experienceId: string;
    }>
}

const page = async ({params}: PageProps) => {
    const {experienceId} = await params;
    return (
        <>
            <div className='min-h-screen bg-white w-full'>
                <ExperienceDetails id={experienceId}/>
            </div>
        </>
    )
}

export default page