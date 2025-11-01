"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { documentSchema, DocumentSchemaType } from "@/lib/FormValidationSchemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { WysiwygEditor } from "../Editor/editor";
import { updateDocument } from "@/lib/actions";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

const EditDocumentForm = ({documentData}:  {documentData: DocumentSchemaType}) => {

    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors },
    } = useForm<DocumentSchemaType>({
        resolver: zodResolver(documentSchema),
        defaultValues: {
          id: documentData?.id,
          name: documentData?.name,
          description: documentData?.description,
        }
    });

    const router = useRouter();

    const onSubmit = async (data: DocumentSchemaType) => {

     await updateDocument({success: false, error: false, message: ''}, data);
        try {
            const response = await updateDocument({success: false, error: false, message: ''}, data);
            if (response.success) {
                toast.success(response.message);
                router.push('/documents-table');
            } else {
                toast.error(response.message);
            }
        } catch (error) {
            toast.error("An error occurred while submitting the form.");
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 pt-4 pb-16 relative">
            <Input
            type="hidden"
            {...register('id')}
            className="hidden"
            />
            <div className="grid md:grid-cols-2 grid-cols-1 gap-4">
                <div>
                    <Label htmlFor="name" className="text-right">
                        Name
                    </Label>
                    <Input
                        id="name"
                        {...register('name')}
                        className="col-span-3"
                    />
                    {errors.name && <p className="text-red-500">{errors.name.message}</p>}
                </div>
            </div>
            <div className="items-center gap-4">
                <Label htmlFor="description" className="text-right">
                    Editor
                </Label>
                <WysiwygEditor
                    field={{ onChange: (content: string) => setValue("description", content) }}
                    initialContent={documentData?.description || "<p>This is the initial content of the editor</p>"}
                />
                {errors.description && <p className="text-red-500">{errors.description.message}</p>}
            </div>
            <Button type="submit" variant="secondary">
                Submit
            </Button>
        </form>
    );
};

export default EditDocumentForm;
