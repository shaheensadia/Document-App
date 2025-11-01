import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import WysiwygComponent from "../Editor"
import { Trash2, Pencil, PlusCircle } from "lucide-react"
type ActionType = "create" | "edit" | "delete"

interface DialogDemoProps {
  type: ActionType
  data?: {
    id: string
    name: string
    description: string
  }
}

export function DialogDemo({ type, data }: DialogDemoProps) {
  let actionButton

  switch (type) {
    case "create":
      actionButton = (
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Item
        </Button>
      )
      break

    case "edit":
      actionButton = (
        <Pencil
          className="hover:bg-slate-200 p-2 cursor-pointer rounded-md transition-all duration-300 ease-in-out"
          size={36}
        />
      )
      break

    case "delete":
      actionButton = (
        <Trash2
          className="hover:bg-slate-200 p-2 cursor-pointer rounded-md transition-all duration-300 ease-in-out"
          size={36}
        />
      )
      break

    default:
      actionButton = null
      break
  }

  return (
    <Dialog>
      <DialogTrigger asChild>{actionButton}</DialogTrigger>
      <DialogContent className="min-h-96 h-screen overflow-y-auto my-3">
        <DialogHeader>
          <DialogTitle>{type} Profile</DialogTitle>
          <DialogDescription>
            Make changes to your profile here. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-4 py-4">
          <div className="items-center gap-4">
            <Label htmlFor="name" className="text-right">
              Name
            </Label>
            <Input
              id="name"
              defaultValue={data?.name || ""}
              className="col-span-3"
            />
          </div>
          <div className=" items-center gap-4">
            <Label htmlFor="description" className="text-right">
              Editor
            </Label>
            <WysiwygComponent data={data?.description} />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit">Save changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
