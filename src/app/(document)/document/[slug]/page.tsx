import React from 'react';
import GeneralLayout from '@/widgets/GeneralLayout';
import { prisma } from '@/lib/db';
import EditDocumentForm from '@/widgets/Forms/EditDocument';


interface DocumentPageProps {
  params: { slug: string };
}

const DocumentEdit = async ({ params }: DocumentPageProps) => {
  const { slug } = params;

  const documentData = await prisma.document.findUnique({
    where: { slug },
      select: {
        id: true,
        name: true,
        slug: true,
        description: true,
      },
    });


  return (
    <GeneralLayout>
      <h2>Update Document</h2>
      <EditDocumentForm documentData={documentData} />
    </GeneralLayout>
  );
};

export default DocumentEdit;
