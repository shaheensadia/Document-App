"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { entriesSchema, EntriesSchemaType } from "@/lib/FormValidationSchemas";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

const EditEntryForm = ({
  documents,
  entriesData,
}: {
  documents: { id: number; name: string; description: string }[];
  entriesData: {
    id: number;
    name: string;
    documentId: number;
    slug: string;
    description: string;
  };
}) => {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<EntriesSchemaType>({
    resolver: zodResolver(entriesSchema),
    defaultValues: {
      entryName: entriesData.name,
      slug: entriesData.slug,
      documentId: entriesData.documentId,
    },
  });

  const [open, setOpen] = useState(false);
  const [valueCommond, setValueCommond] = useState(
    documents.find((doc) => doc.id === entriesData.documentId)?.name || ""
  );

  const documentDes = documents.find((item) => item.name === valueCommond)?.description;

  const fieldsType = ["name", "email", "url"];
  const [matchingFields, setMatchingFields] = useState([]);

  useEffect(() => {
    if (documentDes) {
      const matches = documentDes?.match(/\{\{(.*?)\}\}/g);
      if (matches) {
        const cleanMatches = matches?.map((match) => match.slice(2, -2).trim());
        const filterFields = cleanMatches.filter((field) => fieldsType.includes(field));
        setMatchingFields(filterFields);
      } else {
        setMatchingFields([]);
      }
    }
  }, [documentDes, setMatchingFields]);

  const entriesFieldsInputs = matchingFields?.length > 0 ? (
    matchingFields?.map((field) => {
      let inputType = "text";
      switch (field) {
        case "email":
          inputType = "email";
          break;
        case "url":
          inputType = "url";
          break;
        default:
          break;
      }
      return (
        <div key={field}>
          <Label htmlFor={field} className="capitalize">
            {field}
          </Label>
          <Input type={inputType} id={field} {...register(field)} name={field} />
        </div>
      );
    })
  ) : (
    <p className="flex items-center">No matching fields found.</p>
  );

  const [isSlugManuallyEdited, setIsSlugManuallyEdited] = useState(false);

  const watchName = watch("entryName", "");
  const watchSlug = watch("slug", "");

  useEffect(() => {
    if (!isSlugManuallyEdited && watchName) {
      const autoSlug = watchName
        .toLowerCase()
        .replace(/ /g, "-")
        .replace(/[^a-z0-9-]/g, "");
      setValue("slug", autoSlug);
    }
  }, [watchName, isSlugManuallyEdited, setValue]);

  useEffect(() => {
    if (watchName === "" && watchSlug === "") {
      setIsSlugManuallyEdited(false);
    }
  }, [watchName, watchSlug]);

  const handleSlugChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIsSlugManuallyEdited(true);
    const formattedSlug = e.target.value
      .toLowerCase()
      .replace(/ /g, "-")
      .replace(/[^a-z0-9-]/g, "");
    setValue("slug", formattedSlug);
  };

  const router = useRouter();

  const onSubmit = async (data: EntriesSchemaType) => {
    console.log(data);
    // You can handle your submit logic here
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4 pt-4 pb-16 relative">
      <div className="grid md:grid-cols-2 grid-cols-1 gap-4">
        <div>
          <Label htmlFor="entryName" className="text-right">
            Name
          </Label>
          <Input
            id="entryName"
            {...register("entryName")}
            className="col-span-3"
          />
          {errors.entryName && <p className="text-red-500">{errors.entryName.message}</p>}
        </div>
        <div>
          <Label htmlFor="slug" className="text-right">
            Slug
          </Label>
          <Input
            id="slug"
            value={watchSlug}
            onChange={handleSlugChange}
            className="col-span-3"
          />
          {errors.slug && <p className="text-red-500">{errors.slug.message}</p>}
        </div>
        <div className="">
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
                        value={documentItem.id}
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
        {entriesFieldsInputs}
      </div>
      <Button type="submit" variant="secondary">
        Submit
      </Button>
    </form>
  );
};

export default EditEntryForm;
