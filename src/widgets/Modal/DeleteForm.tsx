"use client"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Trash2 } from "lucide-react"
import { deleteDocument, deleteEntries } from "@/lib/actions"
import { toast } from "react-toastify"
import { useRouter } from "next/navigation"

export default function DeleteForm({ item, type }: { item: number; type: string }) {
  const router = useRouter();

  const deleteActions: Record<string, (id: number) => Promise<{ success: boolean }>> = {
    document: deleteDocument,
    entry: deleteEntries,
  };

  const deleteAction = deleteActions[type];

  const handleDelete = async (dataId: number) => {
    if (!deleteAction) {
      toast.error(`Unknown type: ${type}`);
      return;
    }

    try {
      const data = await deleteAction(dataId);

      if (data.success) {
        toast.success(`${type} deleted!`);
        router.refresh();
      } else {
        toast.error(`Error deleting ${type}`);
      }
    } catch (error) {
      console.error("Error deleting:", error);
      toast.error("An error occurred while deleting.");
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Trash2
          className="hover:bg-slate-200 p-2 cursor-pointer rounded-md transition-all duration-300 ease-in-out"
          size={36}
        />
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogTitle>Delete</DialogTitle>
        <DialogHeader>
          <DialogDescription>
            Do you want to delete that data?
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="flex justify-end">
          <DialogClose asChild>
            <Button type="button" variant="secondary">
              Cancel
            </Button>
          </DialogClose>
          <DialogClose asChild>
            <Button onClick={() => handleDelete(item)} type="button" variant="outline">
              Delete
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
