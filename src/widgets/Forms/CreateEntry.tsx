"use client"
import React, { useState } from 'react'
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm } from 'react-hook-form';
import { entriesSchema, EntriesSchemaType } from '@/lib/FormValidationSchemas';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from "next/navigation";
import { jsPDF } from "jspdf";
import { toast } from "react-toastify";
import { Button } from "@/components/ui/button";
import { Check, ChevronsUpDown } from "lucide-react"
import { cn, extractFieldsFromDescription } from "@/lib/utils"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { createEntries } from '@/lib/actions';


const CreateEntryForm = ({ documents }: { documents: any[] }) => {
  
  const [open, setOpen] = useState(false);
  const [valueCommond, setValueCommond] = useState("");

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<EntriesSchemaType>({
    resolver: zodResolver(entriesSchema),
    defaultValues: {
      fields: {}
    }
  })

  const documentEntries = documents.find(item => item.name === valueCommond)?.fields || [];
  const documentDesc = documents.find(item => item.name === valueCommond)?.description || "";

  const handleFieldChange = (fieldName: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(`fields.${fieldName}`, e.target.value, { shouldValidate: true });
  };

  const entriesFieldsInputs =  documentEntries.length > 0 ? (
      documentEntries.map((field: any) => {
        return (
          <div key={field}>
          <Label htmlFor={field} className="capitalize">{field}</Label>
          <Input
              id={field}
              {...register(`fields.${field}`, { required: true })} 
              onChange={handleFieldChange(field)} 
              name={field}
          />
      </div>
        )
      })
    ): (
      <p className="flex items-center">No matching fields found.</p>
    )
    const router = useRouter();
    const onSubmit = async (data: EntriesSchemaType) => {
      try {

        const response =  await createEntries({success: false, error: false, message: ''}, data);
        if(response.success) {
          if (!documents) {
            throw new Error("Document not found");
        }
        
        const fieldsName = extractFieldsFromDescription(documentDesc);
        
        let descriptionWithoutHtml = "";
        if (documentDesc) {
            descriptionWithoutHtml = documentDesc.replace(/<\/?[^>]+(>|$)/g, "");
        }
        
        let updatedDescription = descriptionWithoutHtml;
        fieldsName.forEach((field) => {
            const fieldValue = data.fields[field] || "";
            updatedDescription = updatedDescription.replace(`{{${field}}}`, fieldValue);
        });
        const doc = new jsPDF();
  
        doc.text(`${updatedDescription}`, 10, 10);
      
        doc.save(`${valueCommond}.pdf`);
          router.push('/entries-table')
          toast.success(response.message)
        }else {
          toast.error(response.message)
        }

      }catch(error) {
        toast.error("An error occurred while submitting the form.");
      }
    }
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 pt-4 pb-16 relative">
      <div className="relative">
        <Label htmlFor="document" className="text-right">
          Select Document
        </Label>
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              role="combobox"
              aria-expanded={open}
              className="w-full justify-between"
            >
              {valueCommond
                ? documents.find((documentItem) => documentItem.name === valueCommond)?.name
                : "Select document name..."}
              <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-96 p-0">
            <Command>
              <CommandInput placeholder="Search document name..." />
              <CommandList>
                <CommandEmpty>No document found.</CommandEmpty>
                <CommandGroup>
                  {documents.map((documentItem) => (
                    <CommandItem
                      key={documentItem.id}
                      value={documentItem.name}
                      onSelect={(currentValue) => {
                        setValueCommond(currentValue === valueCommond ? "" : currentValue);
                        setOpen(false);
                        setValue("documentId", documentItem.id);
                      }}
                    >
                      <Check
                        className={cn(
                          "mr-2 h-4 w-4",
                          valueCommond === documentItem.name ? "opacity-100" : "opacity-0"
                        )}
                      />
                      {documentItem.name}
                    </CommandItem>
                  ))}
                </CommandGroup>
              </CommandList>
            </Command>
          </PopoverContent>
        </Popover>
      </div>
      <div className="grid md:grid-cols-2 grid-cols-1 gap-4">
        {/* <div>
          <Label htmlFor="name" className="text-right">
           Document Name
          </Label>
          <Input
            id="name"
            defaultValue={valueCommond}
            disabled
            className="col-span-3"
          />
        </div> */}
  
          {entriesFieldsInputs}
      </div>
      <Button type="submit" variant="secondary">
          Submit
      </Button>
    </form>
  )
}

export default CreateEntryForm