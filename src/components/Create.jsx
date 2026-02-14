import { useState, useEffect } from "react"
import more from "../assets/more.svg"

const Create = ({ onClose, onCreated }) => {
    const API_URL = import.meta.env.VITE_API_URL;
    const [priorities, setPriorities] = useState([]);
    const [statuses, setStatuses] = useState([]);
    const [priority, setPriority] = useState("");
    const [status, setStatus] = useState("");
    const [subject, setSubject] = useState("");
    const [priorityOpen, setPriorityOpen] = useState(false);
    const [statusOpen, setStatusOpen] = useState(false);
    const newTicket = {
        subject: subject,
        priority: priority.value,
        status: status.value
    };

    const handleCreate = async () => {
        try {
            const res = await fetch(`${API_URL}/api/tickets`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(newTicket)
            });

            const data = await res.json();

            console.log("Created", data);

            onCreated();
            onClose();
        }
        catch (err) {
            console.log(err)
        }
    }

    const fetchPriorities = async () => {
        try {
            const res = await fetch(`${API_URL}/api/priorities`);


            const data = await res.json();

            setPriorities(data.data);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchPriorities();
    }, []);

    const fetchStatuses = async () => {
        try {
            const res = await fetch(`${API_URL}/api/statuses`);


            const data = await res.json();

            setStatuses(data.data);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchStatuses();
    }, []);

    useEffect(() => {
        const handleClickOutside = () => {
            setPriorityOpen(false);
            setStatusOpen(false);
        };

        document.addEventListener("click", handleClickOutside)

        return () => {
            document.removeEventListener("click", handleClickOutside);
        };
    }, []);

    const isFormValid = subject.trim() !== "" && priority && status;



    return (
        <>
            <div className="fixed inset-0">
                <div className="bg-black/25 shadow-lg flex items-center justify-center w-screen h-screen">
                    <div className="bg-white w-[40%] py-8 rounded-[1rem] flex flex-col items-center justify-center">
                        <div className="w-[80%] flex flex-col gap-4 text-[1.2rem]">
                            <div className="text-[2rem] font-bold">New Ticket</div>
                            <div className="gap-[2rem] flex flex-col">
                                <div className="flex flex-col gap-[1rem]">

                                
                                <div>
                                    <div>Subject</div>
                                    <div>
                                        <input className="w-full border boder-1 p-1 px-2 rounded-[.7rem] border-gray-300" type="text" placeholder="Enter Subject" value={subject}
                                            onChange={(e) => setSubject(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div className="flex w-full gap-4">
                                    <div className="flex flex-1 flex-col">
                                        <div>Priority</div>
                                        <div className="relative px-2 justify-between border border-1 p-1 rounded-[.7rem] border-gray-300 flex items-center gap-3 cursor-pointer"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setPriorityOpen(!priorityOpen);
                                                setStatusOpen(false)
                                            }}
                                        >

                                            <div className={priority ? "text-black" : "text-gray-400"}>{priority.label || "Select priority"}</div>
                                            <div><img src={more} /></div>

                                            {
                                                priorityOpen && (
                                                    <div
                                                        onClick={(e) => e.stopPropagation()}
                                                        className="flex w-full border-gray-300 mt-1 rounded-[.7rem] flex-col left-0 top-full absolute cursor-pointer bg-white border border-1"
                                                    >
                                                        {priorities.map((p) => (
                                                            <div
                                                                key={p.value}
                                                                onClick={() => {
                                                                    setPriority(p);
                                                                    setPriorityOpen(false);
                                                                }}
                                                                className="last:border-b-0 border-b border-b-1 border-gray-300 px-2"
                                                            >
                                                                {p.label}
                                                            </div>
                                                        ))

                                                        }

                                                    </div>
                                                )
                                            }
                                        </div>
                                    </div>
                                    <div className="flex-1">
                                        <div>Status</div>
                                        <div className="relative flex px-2 justify-between items-center p-1 gap-3 rounded-[.8rem] border-gray-300 border border-1 cursor-pointer"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                setStatusOpen(!statusOpen);
                                                setPriorityOpen(false)
                                            }}
                                        >

                                            <div className={status ? "text-black" : "text-gray-400"}>{status.label || "Select status"}</div>
                                            <div><img src={more} /></div>

                                            {
                                                statusOpen && (
                                                    <div
                                                        onClick={(e) => e.stopPropagation()}
                                                        className="flex w-full border-gray-300 mt-1 rounded-[.7rem] flex-col left-0 top-full absolute cursor-pointer bg-white border border-1"
                                                    >
                                                        {statuses.map((s) => (
                                                            <div
                                                                key={s.value}
                                                                onClick={() => {
                                                                    setStatus(s);
                                                                    setStatusOpen(false);
                                                                }}
                                                                className="last:border-b-0 last:rounded-b-[.7rem] border-b border-b-1 border-gray-300 first:rounded-t-[.7rem] bg-white z-[30] px-2"
                                                            >
                                                                {s.label}
                                                            </div>
                                                        ))

                                                        }

                                                    </div>
                                                )
                                            }
                                        </div>
                                    </div>
                                </div>
                                </div>
                                <div className="flex gap-5 justify-end">
                                    <div className="cursor-pointer border text-[#0066FF] border-3 border-[#0066FF] p-1 px-10 text-[1rem] rounded-[2rem] transition duration-300 ease-in-out hover:scale-105" onClick={onClose}>Cancel</div>
                                    <div className={`border border-3 border-[#0066FF] text-white bg-[#0066FF] p-1 px-10 text-[1rem] rounded-[2rem] ${
        isFormValid ? "cursor-pointer transition duration-300 ease-in-out hover:scale-105" : "opacity-50 cursor-not-allowed "
    }`} onClick={isFormValid? handleCreate : undefined}>Create</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Create;