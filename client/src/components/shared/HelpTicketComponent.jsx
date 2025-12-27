import React, { useState } from 'react';


// HelpTicket type removed for JS compatibility

const initialTickets = [];


const categories = [
    'Technical Issue',
    'Account/Billing',
    'Event Information',
    'Feedback',
    'Other',
];

const HelpTicketComponent = () => {
    const [tickets, setTickets] = useState(initialTickets);
    const [subject, setSubject] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('medium');
    const [category, setCategory] = useState(categories[0]);
    const [attachment, setAttachment] = useState(null);
    const [showDetail, setShowDetail] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!subject || !description) return;
        const newTicket = {
            id: Date.now(),
            subject,
            description,
            status: 'open',
            priority,
            category,
            attachment,
            createdAt: new Date().toLocaleString(),
        };
        setTickets([newTicket, ...tickets]);
        setSubject('');
        setDescription('');
        setPriority('medium');
        setCategory(categories[0]);
        setAttachment(null);
    };

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setAttachment(e.target.files[0]);
        } else {
            setAttachment(null);
        }
    };

    return (
        <div className="p-6 max-w-2xl mx-auto bg-white rounded-xl shadow-lg border border-gray-100">
            <h2 className="text-3xl font-bold mb-6 text-orange-600 font-poppins">Help Tickets</h2>
            <form onSubmit={handleSubmit} className="mb-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="col-span-1 md:col-span-2">
                    <input
                        className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-orange-400 font-poppins"
                        type="text"
                        placeholder="Subject"
                        value={subject}
                        onChange={e => setSubject(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label className="block mb-1 text-sm font-medium text-gray-700">Category</label>
                    <select
                        className="w-full border border-gray-300 rounded-lg p-2 font-poppins"
                        value={category}
                        onChange={e => setCategory(e.target.value)}
                    >
                        {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                    </select>
                </div>
                <div>
                    <label className="block mb-1 text-sm font-medium text-gray-700">Priority</label>
                    <select
                        className="w-full border border-gray-300 rounded-lg p-2 font-poppins"
                        value={priority}
                        onChange={e => setPriority(e.target.value)}
                    >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                    </select>
                </div>
                <div className="col-span-1 md:col-span-2">
                    <textarea
                        className="w-full border border-gray-300 rounded-lg p-3 font-poppins min-h-[80px]"
                        placeholder="Describe your issue..."
                        value={description}
                        onChange={e => setDescription(e.target.value)}
                        required
                    />
                </div>
                <div className="col-span-1 md:col-span-2">
                    <label className="block mb-1 text-sm font-medium text-gray-700">Attachment (optional)</label>
                    <input
                        type="file"
                        className="w-full border border-gray-300 rounded-lg p-2 font-poppins"
                        onChange={handleFileChange}
                    />
                </div>
                <div className="col-span-1 md:col-span-2 flex justify-end">
                    <button
                        className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg font-semibold font-poppins shadow"
                        type="submit"
                    >
                        Submit Ticket
                    </button>
                </div>
            </form>
            <div>
                <h3 className="text-xl font-semibold mb-3 font-poppins text-gray-800">Your Tickets</h3>
                {tickets.length === 0 ? (
                    <p className="text-gray-500">No tickets yet.</p>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="min-w-full border rounded-lg overflow-hidden font-poppins">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-4 py-2 text-left">Subject</th>
                                    <th className="px-4 py-2 text-left">Category</th>
                                    <th className="px-4 py-2 text-left">Priority</th>
                                    <th className="px-4 py-2 text-left">Status</th>
                                    <th className="px-4 py-2 text-left">Created</th>
                                    <th className="px-4 py-2"></th>
                                </tr>
                            </thead>
                            <tbody>
                                {tickets.map(ticket => (
                                    <tr key={ticket.id} className="border-b hover:bg-orange-50 transition">
                                        <td className="px-4 py-2 font-semibold text-orange-700 cursor-pointer" onClick={() => setShowDetail(ticket)}>{ticket.subject}</td>
                                        <td className="px-4 py-2">{ticket.category}</td>
                                        <td className="px-4 py-2">
                                            <span className={`px-2 py-1 rounded text-xs font-bold ${ticket.priority === 'high' ? 'bg-red-100 text-red-700' : ticket.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}`}>{ticket.priority.charAt(0).toUpperCase() + ticket.priority.slice(1)}</span>
                                        </td>
                                        <td className="px-4 py-2">
                                            <span className={`px-2 py-1 rounded text-xs font-bold ${ticket.status === 'open' ? 'bg-green-200 text-green-800' : 'bg-gray-200 text-gray-600'}`}>{ticket.status}</span>
                                        </td>
                                        <td className="px-4 py-2 text-xs text-gray-500">{ticket.createdAt}</td>
                                        <td className="px-4 py-2">
                                            <button className="text-blue-600 hover:underline text-xs" onClick={() => setShowDetail(ticket)}>View</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Ticket Detail Modal */}
            {showDetail && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
                    <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-lg relative border border-orange-100">
                        <button className="absolute top-2 right-2 text-gray-400 hover:text-orange-500 text-xl" onClick={() => setShowDetail(null)}>&times;</button>
                        <h4 className="text-2xl font-bold mb-2 text-orange-600">{showDetail.subject}</h4>
                        <div className="mb-2 text-sm text-gray-500">{showDetail.createdAt}</div>
                        <div className="mb-2"><span className="font-semibold">Category:</span> {showDetail.category}</div>
                        <div className="mb-2"><span className="font-semibold">Priority:</span> <span className={`px-2 py-1 rounded text-xs font-bold ${showDetail.priority === 'high' ? 'bg-red-100 text-red-700' : showDetail.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}`}>{showDetail.priority.charAt(0).toUpperCase() + showDetail.priority.slice(1)}</span></div>
                        <div className="mb-2"><span className="font-semibold">Status:</span> <span className={`px-2 py-1 rounded text-xs font-bold ${showDetail.status === 'open' ? 'bg-green-200 text-green-800' : 'bg-gray-200 text-gray-600'}`}>{showDetail.status}</span></div>
                        <div className="mb-4"><span className="font-semibold">Description:</span> <div className="mt-1 whitespace-pre-line">{showDetail.description}</div></div>
                        {showDetail.attachment && (
                            <div className="mb-2">
                                <span className="font-semibold">Attachment:</span> <span className="text-xs text-gray-600">{showDetail.attachment.name}</span>
                            </div>
                        )}
                        <div className="flex justify-end mt-4">
                            <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-semibold font-poppins" onClick={() => setShowDetail(null)}>Close</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default HelpTicketComponent;
