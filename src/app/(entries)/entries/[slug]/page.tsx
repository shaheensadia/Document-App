import React from 'react';
import GeneralLayout from '@/widgets/GeneralLayout';
import { prisma } from '@/lib/db';
import EditEntryForm from '@/widgets/Forms/EditEntry';


interface EntryPageProps {
  params: { slug: string };
}

const EntriesEdit = async ({ params }: EntryPageProps) => {
  const { slug } = params;

  const entriesData = await prisma.entry.findUnique({
    where: { slug },
      select: {
        id: true,
        documentId: true,
        name: true,
        slug: true,
        description: true,
      },
    });

    const documentsName = await prisma.document.findMany({
      select:{
        id: true, 
        name: true,
        description: true,
      }
    })


  return (
    <GeneralLayout>
      <h2>Update Entries</h2>
      <EditEntryForm entriesData={entriesData} documents={documentsName}  />
    </GeneralLayout>
  );
};

export default EntriesEdit;
