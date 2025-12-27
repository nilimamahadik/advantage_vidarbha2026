import * as React from "react";
import { Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription, DialogClose } from "./dialog";

export const ExtensivePopup = ({ open, onOpenChange, title, description, children, footer }) => (
    <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent>
            <DialogTitle>{title}</DialogTitle>
            {description && <DialogDescription>{description}</DialogDescription>}
            <div className="py-4">{children}</div>
            {footer && <div className="pt-4 border-t">{footer}</div>}
            <DialogClose asChild>
                <button className="absolute top-2 right-2 text-gray-500 hover:text-gray-900">×</button>
            </DialogClose>
        </DialogContent>
    </Dialog>
);
