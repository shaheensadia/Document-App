"use server"

import { revalidatePath } from "next/cache";
import { prisma } from "./db"
import { DocumentSchemaType, EntriesSchemaType } from '@/lib/FormValidationSchemas';
import { extractFieldsFromDescription, generateSlug } from "./utils";


type CurrentStatus = {
    success: boolean,
    error: boolean,
    message: string,
}


export const createDocument = async (CurrentStatus: CurrentStatus, data: DocumentSchemaType) => {
    const autoSlug = generateSlug(data?.name);

    const existingDocument = await prisma.document.findUnique({
        where: { slug: autoSlug }
    });

    if (existingDocument) {
        return { success: false, error: true, message: 'Name or slug already exists, try with a different one.' };
    }

   const fieldsName = extractFieldsFromDescription(data?.description)

    try {
        await prisma.document.create({
            data: {
                name: data.name,
                description: data.description,
                slug: autoSlug,
                fields: fieldsName,
            }
        });

        revalidatePath('/documents-table');
        return { success: true, error: false, message: "Document added successfully!" };
    } catch (error) {
        console.log(error);
        return { success: false, error: true, message: 'An error occurred while creating the document.' };
    }
};


export const updateDocument = async (CurrentStatus: CurrentStatus, data: DocumentSchemaType) => {
    const autoSlug = generateSlug(data?.name);

    const currentDocument = await prisma.document.findUnique({
        where: { id: data.id },
    });

    if (!currentDocument) {
        return { success: false, error: true, message: 'Document not found.' };
    }

    if (currentDocument.name !== data.name) {
        const existingDocument = await prisma.document.findUnique({
            where: { slug: autoSlug },
        });

        if (existingDocument && existingDocument.id !== data.id) {
            return { success: false, error: true, message: 'Name or slug already exists, try with a different one.' };
        }
    }

    const fieldsName = extractFieldsFromDescription(data?.description);

    try {
        await prisma.document.update({
            where: { id: data.id },
            data: {
                name: data.name,
                description: data.description,
                fields: fieldsName,
            },
        });

        revalidatePath('/documents-table');
        return { success: true, error: false, message: 'Document updated successfully!' };
    } catch (error) {
        console.log(error);
        return { success: false, error: true, message: 'Document data not added, something went wrong.' };
    }
};

export const deleteDocument = async(CurrentStatus: CurrentStatus, id: number)=> {
    try {
        await prisma.document.delete({
            where: { id },
        })
        return {success: true, error: false, message: "Document deleted successfully!"}

    } catch (error) {
        return {success: false, error: true, message: "Document not deleted"}
    }
}

export const createEntries = async (CurrentStatus: CurrentStatus, data: EntriesSchemaType)=> {
  
    const documentData = await prisma.document.findUnique({
        where: { id: data.documentId },
        select: { description: true }
    });
    
    if (!documentData) {
        throw new Error("Document not found");
    }
    
    const fieldsName = extractFieldsFromDescription(documentData?.description);
    
    let descriptionWithoutHtml = "";
    if (documentData?.description) {
        descriptionWithoutHtml = documentData.description.replace(/<\/?[^>]+(>|$)/g, "");
    }
    
    let updatedDescription = descriptionWithoutHtml;
    fieldsName.forEach((field) => {
        const fieldValue = data.fields[field] || "";
        updatedDescription = updatedDescription.replace(`{{${field}}}`, fieldValue);
    });
    
    try {
        const entries = await prisma.entry.create({
            data: {
                documentId: data.documentId,
                description: updatedDescription,
                fields: data.fields,
            }
        });
        revalidatePath('/entries-table')

        return {success: true, error: false, message: "Entries added successfully!"}

    }catch(error) {
        return {success: false, error: true, message: "Something went wrong."}
    }
    


}


export const deleteEntries = async (id: number)=> {
    try {
        await prisma.entry.delete({
            where: { id }
        })
        revalidatePath("/entries-table")
        return { success: true, error: false };

    }catch (error) {
        console.error("Error deleting entry:", error);
        return { success: false, error: true };
    }
}


