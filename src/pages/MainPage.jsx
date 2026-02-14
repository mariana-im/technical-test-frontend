import Create from "../components/Create"
import Modify from "../components/Modify"
import Delete from "../components/Delete"
import user from "../assets/user.svg"
import logo from "../assets/logo.svg"
import edit from "../assets/edit.svg"
import trash from "../assets/trash.svg"
import back from "../assets/back.svg"
import next from "../assets/next.svg"
import { useState, useEffect } from "react"

const MainPage = () => {
    const API_URL = import.meta.env.VITE_API_URL;
    const [tickets, setTickets] = useState([]);
    const [page, setPage] = useState(1);
    const [showCreate, setShowCreate] = useState(false);
    const [showModify, setShowModify] = useState(false);
    const [showDelete, setShowDelete] = useState(false);
    const [selectedTicket, setSelectedTicket] = useState(null);
    const [lastPage, setLastPage] = useState(1);

    const fetchTickets = async () => {
        try {
            const res = await fetch(`${API_URL}/api/tickets?page=${page}`);


            const data = await res.json();

            setTickets(data.data.items);
            setLastPage(data.data.meta.last_page)
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchTickets();
    }, [page]);

    return (
        <>
            <div className="w-screen h-screen overflow-hidden">
                <div className="w-full h-[10%] p-4 shadow-md items-center flex justify-between">
                    <div className="flex h-full items-center">
                        <div><img className="w-9 mr-2" src={logo} /></div>
                        <div className="text-[1.6rem] text-[#0066FF] font-medium">Ticket Management Desk</div>
                    </div>
                    <div className="flex">
                        <div className="mr-4 text-[1.2rem]">Admin</div>
                        <div><img className="w-7" src={user} /></div>
                    </div>
                </div>
                <div className="w-full h-[90%] px-14 flex flex-col justify-center items-center">
                    <div className="flex flex-row justify-between w-full mb-8 items-center text-[2rem]">
                        <div className="font-bold">Tickets</div>
                        <div className="cursor-pointer border border-3 border-[#0066FF] p-[.3rem] px-6 text-[1rem] rounded-[2rem] text-[#0066FF] transition duration-300 ease-in-out hover:bg-[#0066FF] hover:scale-105 hover:text-white" onClick={() => setShowCreate(true)}>Create Ticket</div>
                    </div>
                    <div className="pb-6 px-14 w-screen"><table className="rounded-[1rem] flex-1 w-[100%]"><tbody>
                        <tr className="border border-1">
                            <td className="border border-1 border-gray-400 p-3 text-[1.2rem] font-medium text-center">ID</td>
                            <td className="border border-1 border-gray-400 text-[1.2rem] font-medium text-center">Subject</td>
                            <td className="border border-1 border-gray-400 text-[1.2rem] font-medium text-center">Priority</td>
                            <td className="border border-1 border-gray-400 text-[1.2rem] font-medium text-center">Status</td>
                            <td className="border border-1 border-gray-400 text-[1.2rem] font-medium text-center">Creation Date</td>
                            <td className="border border-1 border-gray-400 text-[1.2rem] font-medium text-center">Last Modified</td>
                            <td className="border border-1 border-gray-400 text-[1.2rem] font-medium text-center"></td>
                        </tr>
                        {tickets.map((ticket) => (
                            <tr>
                                <td className="border border-1 border-gray-400 py-1 text-[1.2rem] text-center">{ticket.id}</td>
                                <td className="border border-1 border-gray-400 text-[1.2rem] text-center">{ticket.subject}</td>
                                <td className="border border-1 border-gray-400 text-[1.2rem] text-center">{ticket.priority}</td>
                                <td className="border border-1 border-gray-400 text-[1.2rem] text-center">{ticket.status}</td>
                                <td className="border border-1 border-gray-400 text-[1.2rem] text-center">{ticket.created_at}</td>
                                <td className="border border-1 border-gray-400 text-[1.2rem] text-center">{ticket.updated_at}</td>
                                <td className="border border-1 border-gray-400 text-[1.2rem] text-center">
                                    <div className="flex justify-evenly">
                                        <div><img className="w-10 cursor-pointer transition duration-300 ease-in-out hover:scale-105" src={edit} onClick={() => { setShowModify(true); setSelectedTicket(ticket); }} /></div>
                                        <div><img className="w-10 transition duration-300 ease-in-out hover:scale-110 cursor-pointer" src={trash} onClick={() => { setShowDelete(true); setSelectedTicket(ticket); }} /></div>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>



                    </table></div>
                    <div><div className="flex gap-3 items-center">
                        <div>
                            <img className={`w-4 ${page === 1 ? "opacity-10 pointer-events-none" : "cursor-pointer transition duration-300 ease-in-out hover:scale-105"}`} src={back}
                                onClick={() => {
                                    if (page > 1) {
                                        setPage(page - 1);
                                    }
                                }} />
                        </div>
                        <div>{page}</div>
                        <div>
                            <img className={`w-4 ${page === lastPage ? "opacity-10 pointer-events-none" : "transition duration-300 ease-in-out hover:scale-105 cursor-pointer"}`} src={next}
                                onClick={() => {
                                    if (page < lastPage) {
                                        setPage(page + 1);
                                    }
                                }} />
                        </div>
                    </div>

                    </div>
                </div>


            </div>
            {showCreate && (<Create onClose={() => setShowCreate(false)} onCreated={fetchTickets} />)}
            {showModify && (<Modify ticket={selectedTicket} onClose={() => setShowModify(false)} onModify={fetchTickets} />)}
            {showDelete && (<Delete ticket={selectedTicket} onClose={() => setShowDelete(false)} onDelete={fetchTickets} />)}
        </>
    )
}

export default MainPage;