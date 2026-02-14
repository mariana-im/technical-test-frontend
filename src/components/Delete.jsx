import { useState, useEffect } from "react"

const Delete = ({ onClose, onDelete, ticket }) => {
    const API_URL = import.meta.env.VITE_API_URL;

    const handleDelete = async () => {
        try {
            const res = await fetch(`${API_URL}/api/tickets/${ticket.id}`, {
                method: "DELETE",
            });

            const data = await res.json();

            console.log("Deleted", data);

            onDelete();
            onClose();
        }
        catch (err) {
            console.log(err)
        }
    }





    return (
        <>
            <div className="fixed inset-0">
                <div className="bg-black/25 shadow-lg flex items-center justify-center w-screen h-screen">
                    <div className="bg-white w-[35%] py-8 rounded-[1rem] flex flex-col items-center justify-center">
                        <div className="w-[85%] flex flex-col gap-4 text-[1.2rem]">
                            <div className="text-[2rem] font-bold">Delete Ticket</div>
                            <div className="flex flex-col gap-6">
                                <div>Are you sure you want to delete ticket {ticket.id}?</div>
                                <div className="flex gap-5 justify-end">
                                    <div className="cursor-pointer border border-3 border-[#0066FF] text-[#0066FF] p-1 px-10 text-[1rem] rounded-[2rem] transition duration-300 ease-in-out hover:scale-105" onClick={onClose}>Cancel</div>
                                    <div className="cursor-pointer border border-3 border-[#0066FF] bg-[#0066FF]  p-1 px-10 text-[1rem] rounded-[2rem] transition duration-300 ease-in-out hover:scale-105 text-white" onClick={handleDelete}>Delete</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Delete;