import React from 'react'
import GeneralLayout from '@/widgets/GeneralLayout'
import CreateDocumentForm from '@/widgets/Forms/CreateDocument'

const CreateDocument = () => {
  return (
   <GeneralLayout>
    <h2>Create Document</h2>
    <CreateDocumentForm />
    </GeneralLayout>
  )
}

export default CreateDocument