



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


export default async function ProductByIdPage({
  params
}:{
  params: Promise<{id: number | string}>
}) {
  const {id} = await params;

  return (
    <Dialog
    open
    >
        <DialogTrigger />
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>ProductID: {id}</DialogTitle>
          </DialogHeader>
        </DialogContent>
    </Dialog>
  )
}
