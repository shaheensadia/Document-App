import { z } from "zod";


export const documentSchema = z.object({
    id: z.coerce.number().optional(),
    name: z.string().min(1, {message: "Document name is required!"}),
    description:  z.string().min(1, {message: "Document description is required!"}),
})

export type DocumentSchemaType = z.infer<typeof documentSchema>;

export const entriesSchema = z.object({
    id: z.coerce.number().optional(),
    documentId: z.coerce.number().optional(),
    description:  z.string().optional(),
    fields: z.record(z.string(), z.string().optional()),
})

export type EntriesSchemaType = z.infer<typeof entriesSchema>;


