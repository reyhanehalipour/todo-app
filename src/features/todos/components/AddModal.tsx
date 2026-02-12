import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  
} from "@/src/shared/components/ui/dialog";
import Link from "next/link";

interface AddModalProps {
  open: boolean;
  openchange: (open: boolean) => void;
}

export default function AddModal({ open, openchange }: AddModalProps) {
  return (
    <Dialog open={open} onOpenChange={openchange}>
      <DialogContent className=" flex items-center  flex-col justify-between">
        <DialogHeader>
            <DialogTitle>Login required</DialogTitle>
          <DialogDescription className=" font-bold my-5">
            To add Todo, you must first log in to your account.
          </DialogDescription>
        </DialogHeader>

        <Link
          href="/login"
          className="text-blue-500  mt-4 block text-center"
        >
          login
        </Link>
      </DialogContent>
    </Dialog>
  );
}
