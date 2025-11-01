import React from 'react'
import GeneralLayout from '@/widgets/GeneralLayout'
import { prisma } from '@/lib/db'
import CreateEntryForm from '@/widgets/Forms/CreateEntry'

const EntriesCreate = async() => {
  const documentsName = await prisma.document.findMany({
    select:{   
      id: true,
      name: true,
      fields: true,
      description: true,
    }
  })
  return (
    <GeneralLayout>
      <h2>Create Entries</h2>
      <CreateEntryForm documents={documentsName} />
    </GeneralLayout>
  )
}

export default EntriesCreate